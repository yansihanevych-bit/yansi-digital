"use client";

import { upload } from "@vercel/blob/client";

// Matches the limit already advertised in the UI (site.ts's
// form_files_sub: "Up to 5 MB each.") — checked client-side too so a
// too-large file fails fast instead of only after Vercel Blob's own
// server-side maximumSizeInBytes rejects it (see src/app/api/upload).
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export class LeadFileTooLargeError extends Error {
  constructor(public fileName: string) {
    super(`${fileName} is larger than 5 MB`);
    this.name = "LeadFileTooLargeError";
  }
}

/**
 * Uploads each file directly from the browser to Vercel Blob storage
 * (the "client upload" pattern — file bytes never pass through our own
 * server function, only a short-lived token does, via /api/upload) and
 * returns their public URLs in the same order as `files`.
 *
 * Throws LeadFileTooLargeError synchronously (before any network call)
 * if a file is already over the limit; a real upload/network failure
 * throws whatever @vercel/blob's `upload()` throws — callers should
 * treat any thrown error the same way (show the existing form error
 * state), since either way the lead submission shouldn't proceed with a
 * silently-dropped attachment.
 */
export async function uploadLeadFiles(files: File[]): Promise<string[]> {
  const urls: string[] = [];
  for (const file of files) {
    if (file.size > MAX_FILE_BYTES) throw new LeadFileTooLargeError(file.name);
    const blob = await upload(file.name, file, {
      access: "public",
      handleUploadUrl: "/api/upload",
    });
    urls.push(blob.url);
  }
  return urls;
}
