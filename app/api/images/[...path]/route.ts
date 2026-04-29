import { readFile } from "node:fs/promises";
import path from "node:path";

const MIME_BY_EXTENSION: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const decodedSegments = resolvedParams.path.map((segment) => decodeURIComponent(segment));
    const baseDirectory = path.join(process.cwd(), "data", "images");
    const targetFile = path.join(baseDirectory, ...decodedSegments);

    if (!targetFile.startsWith(baseDirectory)) {
      return new Response("Invalid image path", { status: 400 });
    }

    const imageBuffer = await readFile(targetFile);
    const extension = path.extname(targetFile).toLowerCase();
    const contentType = MIME_BY_EXTENSION[extension] ?? "application/octet-stream";

    return new Response(new Uint8Array(imageBuffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Image not found", { status: 404 });
  }
}
