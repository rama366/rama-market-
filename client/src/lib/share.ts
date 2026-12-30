export function listingShareUrl(listingId: number, origin: string) {
  const base = origin.endsWith("/") ? origin : `${origin}/`;
  return new URL(`listings/${listingId}`, base).toString();
}

export function listingSharePayload(title: string, url: string) {
  return {
    title,
    text: `${title} on Crafted Men`,
    url,
  };
}
