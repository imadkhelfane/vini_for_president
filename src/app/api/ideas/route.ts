import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { validateIdeaSubmission } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  appendIdeaToSheet,
  SheetsConfigurationError,
} from "@/lib/google-sheets";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function generateSubmissionId(): string {
  const year = new Date().getFullYear();
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `CFM-${year}-${suffix}`;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(clientIp);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many submissions from your network. Please try again in ${rate.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rate.retryAfterSeconds),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Honeypot spam protection: bots often populate hidden "website" fields
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as Record<string, unknown>).website === "string" &&
      ((body as Record<string, unknown>).website as string).trim().length > 0
    ) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    const validation = validateIdeaSubmission(body);
    if (!validation.valid || !validation.sanitized) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fix the highlighted fields before submitting.",
          fieldErrors: validation.errors,
        },
        { status: 400 }
      );
    }

    const submissionId = generateSubmissionId();
    const submissionDate = new Date().toISOString();

    await appendIdeaToSheet({
      submissionId,
      submissionDate,
      title: validation.sanitized.title,
      description: validation.sanitized.description,
      category: validation.sanitized.category,
      name: validation.sanitized.name,
      email: validation.sanitized.email,
    });

    return NextResponse.json(
      {
        ok: true,
        submissionId,
        submissionDate,
        message: "YOUR IDEA HAS BEEN DELIVERED TO THE PRESIDENTIAL OFFICE.",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SheetsConfigurationError) {
      return NextResponse.json(
        {
          ok: false,
          code: "SHEETS_NOT_CONFIGURED",
          error: error.message,
        },
        { status: 503 }
      );
    }

    console.error("Failed to store CFM idea in Google Sheets:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver your idea to the Presidential Office right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
