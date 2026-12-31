export const MARKETPLACE_CATEGORIES = [
  "fashion",
  "clothing",
  "workwear",
  "safety",
  "footwear",
  "linen",
  "services",
] as const;

export const LEGACY_LISTING_CATEGORIES = [
  "cars",
  "homes",
  "electronics",
  "perfumes",
] as const;

export const LISTING_CATEGORIES = [
  ...MARKETPLACE_CATEGORIES,
  ...LEGACY_LISTING_CATEGORIES,
] as const;

export type MarketplaceCategory = (typeof MARKETPLACE_CATEGORIES)[number];
export type ListingCategory = (typeof LISTING_CATEGORIES)[number];
