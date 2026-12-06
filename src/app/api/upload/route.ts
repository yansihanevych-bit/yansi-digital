import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

/**
 * Issues short-lived client-upload tokens for Vercel Blob (see
 * src/lib/uploadLeadFiles.ts) so a visitor's file attachment goes
 * straight from their browser to Blob storage — never through this
 * server function's own request body, which is what keeps a 5 MB
 * attachment from ever hitting a serverless function's payload limits.
 *
 * This route never receives the file itself, only requests to authorize
 * one, so it's guarded the same way as /api/contact (same-origin,
 * rate-limited) even though the actual abuse surface is smaller (it can
 * only mint upload tokens, not read/write arbitrary data).
 */

const ALLOWED_ORIGINS = new Set(
  [
    "https://yan-si.io",
    "https://www.yan-si.io",
    process.env.NODE_ENV !== "production" ? "http://localhost:3000" : null,
  ].filter((v): v is string => Boolean(v)),
);

function isTrustedRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (origin) return ALLOWED_ORIGINS.has(origin);
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return ALLOWED_ORIGINS.has(new URL(referer).origin);
    } catch {
      return false;
    }
  }
  return false;
}

export async function POST(request: Request): Promise<NextResponse> {
  if (!isTrustedRequest(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = clientIp(request);
  const rl = checkRateLimit(`upload:${ip}`, { limit: 20, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(Math.ceil(rl.retryAfterMs / 1000)) } },
    );
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        // Broad but bounded — matches the "ZIP, PDF, PAGES, DOC, etc."
        // copy already shown in the contact form's file-upload UI
        // (site.ts's form_files_sub); this is a lead attachment inbox,
        // not a general file host, so anything not explicitly useful for
        // that is left out (no executables, no HTML).
        allowedContentTypes: [
          "application/pdf",
          "application/zip",
          "application/x-zip-compressed",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "application/vnd.ms-excel",
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "application/vnd.ms-powerpoint",
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "application/vnd.apple.pages",
          "text/plain",
          "text/csv",
          "image/png",
          "image/jpeg",
          "image/webp",
        ],
        maximumSizeInBytes: 5 * 1024 * 1024, // matches uploadLeadFiles.ts's client-side check
        addRandomSuffix: true,
      }),
      onUploadCompleted: async () => {
        // No DB write here on purpose: the lead row (which references
        // this file's URL) is created by POST /api/contact right after
        // the client's upload finishes, not by this webhook.
      },
    });
    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload authorization failed" },
      { status: 400 },
    );
  }
}
