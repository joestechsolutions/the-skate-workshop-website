import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/waitlist-store";
import { dropReason, flagLabel, reviewFlags } from "@/lib/bot-check";
import { BadJsonError, BodyTooLargeError, FIELD_LIMITS as MAX, readJsonBody } from "@/lib/form-limits";

// Contact form submissions land in Supabase (public.contact_submissions in The
// Skate Workshop's own project). This used to email via nodemailer/SMTP over raw
// TCP, which cannot run under the edge runtime that Cloudflare Pages requires —
// the storage is now the record, and email notifications can return later through
// an HTTP mail API without breaking the edge invariant.

// Validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(MAX.name),
  email: z.string().max(MAX.email).email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters").max(MAX.subject),
  inquiryType: z.enum([
    "general",
    "coaching",
    "team",
    "support",
    "press",
    "partnership",
  ]),
  message: z.string().min(10, "Message must be at least 10 characters").max(MAX.message),
});

const received = () =>
  NextResponse.json(
    {
      success: true,
      message: "Message received! We'll get back to you soon.",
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
      console.warn(`[bot-check] /api/contact: dropped a post (${drop})`);
      return received();
    }

    // Validate the request body
    const validatedData = contactSchema.parse(body);

    // A name that looks like random letters is stored and flagged, never dropped.
    // The table has no flag column, so the flag leads the subject, where it is read.
    const flags = reviewFlags(body, validatedData.name);
    if (flags.length) console.warn(`[bot-check] /api/contact: stored a message, ${flagLabel(flags)}`);
    const subject = flags.length
      ? `[${flagLabel(flags)}] ${validatedData.subject}`
      : validatedData.subject;

    const { error } = await getSupabaseAdmin()
      .from("contact_submissions")
      .insert({
        name: validatedData.name,
        email: validatedData.email,
        subject,
        inquiry_type: validatedData.inquiryType,
        message: validatedData.message,
      });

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

    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        message: "Failed to send message. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Runs on the Node.js runtime inside the Cloudflare Worker (OpenNext adapter,
// nodejs_compat). OpenNext does not support `runtime = "edge"`, so none is declared.
