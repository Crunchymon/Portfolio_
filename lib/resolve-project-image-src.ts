export function resolveProjectImageSrc(image: string): string {
  const normalized = image.replace(/^\/+/, "");

  if (!normalized.startsWith("data/images/")) {
    return image;
  }

  const relativePath = normalized.slice("data/images/".length);
  const encodedPath = relativePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `/api/images/${encodedPath}`;
}
