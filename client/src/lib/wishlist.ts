export type WishlistSort = "newest" | "oldest" | "price-low" | "price-high";

export type WishlistListItem = {
  listing: {
    id: number;
    priceCents: number | null;
    createdAt: Date | string | number;
  };
};

function timestamp(value: Date | string | number) {
  const result = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isFinite(result) ? result : 0;
}

function priceForSort(priceCents: number | null) {
  return priceCents ?? Number.POSITIVE_INFINITY;
}

export function sortAndFilterWishlistItems<T extends WishlistListItem>(
  items: readonly T[],
  options: { sort: WishlistSort; maxPriceCents: number | null },
) {
  const filtered = options.maxPriceCents === null
    ? [...items]
    : items.filter(({ listing }) => listing.priceCents !== null && listing.priceCents <= options.maxPriceCents!);

  return filtered.sort((first, second) => {
    if (options.sort === "newest") return timestamp(second.listing.createdAt) - timestamp(first.listing.createdAt);
    if (options.sort === "oldest") return timestamp(first.listing.createdAt) - timestamp(second.listing.createdAt);
    const priceDifference = options.sort === "price-low"
      ? priceForSort(first.listing.priceCents) - priceForSort(second.listing.priceCents)
      : priceForSort(second.listing.priceCents) - priceForSort(first.listing.priceCents);
    return priceDifference || timestamp(second.listing.createdAt) - timestamp(first.listing.createdAt);
  });
}
