import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/waitlist-store";
import { dropReason, flagLabel, reviewFlags } from "@/lib/bot-check";
import { BadJsonError, BodyTooLargeError, FIELD_LIMITS as MAX, readJsonBody } from "@/lib/form-limits";

// Coach applications land in Supabase (public.coach_applications in The Skate
// Workshop's own project). This used to email via nodemailer/SMTP over raw TCP,
// which cannot run under the edge runtime that Cloudflare Pages requires — the
// storage is now the record; email notifications can return later through an
// HTTP mail API without breaking the edge invariant.

// Validation schema for coach application
const coachApplicationSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(MAX.name),
  email: z.string().max(MAX.email).email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits").max(MAX.phone),
  yearsExperience: z.string().min(1, "Years of experience is required").max(MAX.yearsExperience),
  message: z
    .string()
    .min(10, "Please tell us why you want to join (at least 10 characters)")
    .max(MAX.message),
});

const received = () =>
  NextResponse.json(
    {
      success: true,
      message: "Application received! We'll be in touch soon.",
    },
    { status: 200 }
  );

export async function POST(request: NextRequest) {
  try {
    // Size cap first (src/lib/form-limits.ts): an oversize body is refused unread.
    const body = await readJsonBody(request);

    // Invisible bot check (src/lib/bot-check.ts). A caught bot gets the normal
    // success response, and nothing is stored.
    const drop = dropReason(body);
    if (drop) {
      console.warn(`[bot-check] /api/coach-application: dropped a post (${drop})`);
      return received();
    }

    // Validate the request body
    const validatedData = coachApplicationSchema.parse(body);

    // A name that looks like random letters is stored and flagged, never dropped.
    const flags = reviewFlags(body, validatedData.fullName);
    if (flags.length) {
      console.warn(`[bot-check] /api/coach-application: stored an application, ${flagLabel(flags)}`);
    }

    const { error } = await getSupabaseAdmin()
      .from("coach_applications")
      .insert({ payload: flags.length ? { ...validatedData, flagged: flags } : validatedData });

    if (error) throw new Error(error.message);

    return received();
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

    console.error("Coach application API error:", error);

    return NextResponse.json(
      {
        message: "Failed to submit application. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Runs on the Node.js runtime inside the Cloudflare Worker (OpenNext adapter,
// nodejs_compat). OpenNext does not support `runtime = "edge"`, so none is declared.
