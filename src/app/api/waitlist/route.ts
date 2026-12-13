import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isEmailInWaitlist, addToWaitlist } from "@/lib/waitlist-store";
import { dropReason, flagLabel, reviewFlags } from "@/lib/bot-check";
import { BadJsonError, BodyTooLargeError, FIELD_LIMITS as MAX, readJsonBody } from "@/lib/form-limits";

// Waitlist signups land in Supabase (public.waitlist in The Skate Workshop's own
// project). This used to write a JSON file under process.cwd() (which silently
// failed in serverless) and email via nodemailer/SMTP over raw TCP (which cannot
// run under the edge runtime that Cloudflare Pages requires). The emails are gone
// from the request path; the database row is now the record, and Joe reviews the
// waitlist in the Supabase dashboard. If email notifications come back, they go
// through an HTTP mail API — not raw TCP SMTP — so the route stays edge-safe.

// Validation schema
const waitlistSchema = z.object({
  email: z.string().max(MAX.email).email("Invalid email address"),
  name: z.string().max(MAX.name).optional(),
});

const joined = (email: string) =>
  NextResponse.json(
    {
      success: true,
      message: "Successfully joined the waitlist!",
      email,
    },
    { status: 200 }
  );

export async function POST(request: NextRequest) {
  try {
    // Size cap first (src/lib/form-limits.ts): an oversize body is refused unread.
    const body = await readJsonBody(request);

    // Invisible bot check (src/lib/bot-check.ts). A caught bot gets the normal
    // success response, and nothing is looked up or stored.
    const drop = dropReason(body);
    if (drop) {
      console.warn(`[bot-check] /api/waitlist: dropped a post (${drop})`);
      const sent = (body as { email?: unknown }).email;
      return joined(typeof sent === "string" ? sent.trim().toLowerCase() : "");
    }

    const validatedData = waitlistSchema.parse(body);
    const email = validatedData.email.trim().toLowerCase();

    const alreadyOnList = await isEmailInWaitlist(email);
    if (alreadyOnList) {
      return NextResponse.json(
        { message: "You're already on the waitlist! We'll notify you when we launch." },
        { status: 400 }
      );
    }

    // A name that looks like random letters is stored and flagged, never dropped.
    const flags = reviewFlags(body, validatedData.name);
    if (flags.length) console.warn(`[bot-check] /api/waitlist: stored a signup, ${flagLabel(flags)}`);

    await addToWaitlist(email, validatedData.name, flags);

    return joined(email);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return NextResponse.json({ message: "Request too large" }, { status: 413 });
    }
    if (error instanceof BadJsonError) {
      return NextResponse.json({ message: "Invalid data provided" }, { status: 400 });
    }
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Invalid data provided", errors: error.issues },
        { status: 400 }
      );
    }

    console.error("Waitlist API error:", error);

    return NextResponse.json(
      {
        message: "Failed to join waitlist. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Runs on the Node.js runtime inside the Cloudflare Worker (OpenNext adapter,
// nodejs_compat). OpenNext does not support `runtime = "edge"`, so none is declared.
