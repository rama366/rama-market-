import { Footprints, Gem, HardHat, Layers, Shirt, ShieldCheck, Wrench } from "lucide-react";
import { LEGACY_LISTING_CATEGORIES, LISTING_CATEGORIES, MARKETPLACE_CATEGORIES, type ListingCategory, type MarketplaceCategory } from "../../../shared/marketplace";

export { LEGACY_LISTING_CATEGORIES, LISTING_CATEGORIES, MARKETPLACE_CATEGORIES };
export type { ListingCategory, MarketplaceCategory };

export const categoryPresentation: Record<ListingCategory, { label: string; icon: typeof Shirt; tone: string }> = {
  fashion: { label: "Fashion", icon: Gem, tone: "bg-[#f0e3db]" },
  clothing: { label: "Uniforms", icon: Shirt, tone: "bg-[#eee8dd]" },
  workwear: { label: "Workwear", icon: HardHat, tone: "bg-[#dce8e1]" },
  safety: { label: "Safety & PPE", icon: ShieldCheck, tone: "bg-[#e8e4ef]" },
  footwear: { label: "Work footwear", icon: Footprints, tone: "bg-[#e1e9ed]" },
  linen: { label: "Linen & facility", icon: Layers, tone: "bg-[#e9e0d0]" },
  services: { label: "Services & care", icon: Wrench, tone: "bg-[#f0e3db]" },
  cars: { label: "Cars", icon: HardHat, tone: "bg-[#dce8e1]" },
  homes: { label: "Homes", icon: Layers, tone: "bg-[#e8e4ef]" },
  electronics: { label: "Electronics", icon: ShieldCheck, tone: "bg-[#e1e9ed]" },
  perfumes: { label: "Perfumes", icon: Layers, tone: "bg-[#e9e0d0]" },
};

export function formatCategory(value: string) {
  return LISTING_CATEGORIES.includes(value as ListingCategory)
    ? categoryPresentation[value as ListingCategory].label
    : value;
}

export function formatPrice(priceCents: number | null, currency: string) {
  if (!priceCents) return "Price on request";
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(priceCents / 100);
}
