import { WishlistButton } from "@/components/WishlistButton";
import { formatPrice } from "@/lib/marketplace";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import type { inferRouterOutputs } from "@trpc/server";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  Shirt,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import type { AppRouter } from "../../../server/routers";
import "./ClothingRail.css";

type RouterOutputs = inferRouterOutputs<AppRouter>;
type ClothingItem = RouterOutputs["marketplace"]["listings"][number];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const colors = [
  { name: "Black", value: "#282724" },
  { name: "Cream", value: "#e9e1d2" },
  { name: "Olive", value: "#66724f" },
  { name: "Blue", value: "#617f9c" },
  { name: "Rust", value: "#b85a3f" },
];

function HangerMark() {
  return (
    <svg
      aria-hidden="true"
      className="clothes-hanger-mark"
      viewBox="0 0 32 25"
      fill="none"
    >
      <path
        d="M16 5.5a2.5 2.5 0 1 0-2.5-2.5M16 5.5v3l12 9a1.8 1.8 0 0 1-1.1 3.2H5.1A1.8 1.8 0 0 1 4 17.5l12-9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ClothingRail({ items }: { items: ClothingItem[] }) {
  const [, setLocation] = useLocation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const activeItem = activeIndex === null ? null : (items[activeIndex] ?? null);
  const detail = trpc.marketplace.listing.useQuery(
    { id: activeItem?.listing.id ?? 0 },
    { enabled: activeItem !== null },
  );
  const closeItem = useCallback(() => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const photos = [
    ...new Set([
      ...(detail.data?.images.map((image) => image.imageUrl) ?? []),
      ...(activeItem?.listing.imageUrl ? [activeItem.listing.imageUrl] : []),
    ]),
  ];
  const activePhoto = photos[photoIndex];
  const photoCount = photos.length;

  useEffect(() => {
    if (!activeItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeItem();
      if (event.key === "ArrowLeft" && photoCount > 1) {
        setPhotoIndex((index) => (index === 0 ? photoCount - 1 : index - 1));
      }
      if (event.key === "ArrowRight" && photoCount > 1) {
        setPhotoIndex((index) => (index === photoCount - 1 ? 0 : index + 1));
      }
      if (event.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLButtonElement>(
          ".clothes-detail button:not(:disabled)",
        );
        const first = focusable.item(0);
        const last = focusable.item(focusable.length - 1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem, closeItem, photoCount]);

  const openItem = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setActiveIndex(index);
    setSelectedSize(null);
    setSelectedColor(null);
    setPhotoIndex(0);
  };

  const showAdjacentItem = (direction: -1 | 1) => {
    if (activeIndex === null || items.length < 2) return;
    setActiveIndex((activeIndex + direction + items.length) % items.length);
    setSelectedSize(null);
    setSelectedColor(null);
    setPhotoIndex(0);
  };

  const continueToListing = () => {
    if (!activeItem || !selectedSize || !selectedColor) return;
    const preferences = new URLSearchParams({
      size: selectedSize,
      color: selectedColor,
    });
    setLocation(`/listings/${activeItem.listing.id}?${preferences.toString()}`);
  };

  return (
    <>
      <section className="clothes-rail" aria-labelledby="clothes-rail-title">
        <div className="clothes-rail-heading">
          <div>
            <p className="clothes-rail-kicker">
              <Sparkles aria-hidden="true" size={14} /> Uniforms &amp; workwear
            </p>
            <h2 id="clothes-rail-title">Choose a piece that works for the job.</h2>
            <p className="clothes-rail-description">
              Browse uniforms and workwear from Crafted Men sellers. Choose the
              size and color you prefer; the seller will confirm availability.
            </p>
          </div>
          <span className="clothes-piece-count">
            {items.length} {items.length === 1 ? "piece" : "pieces"}
          </span>
        </div>

        <div className="clothes-rail-scene">
          <div className="clothes-rail-bar" aria-hidden="true">
            <span className="clothes-rail-bracket clothes-rail-bracket-left" />
            <span className="clothes-rail-bracket clothes-rail-bracket-right" />
          </div>
          <div className="clothes-rail-items">
            {items.map(({ listing, seller }, index) => (
              <button
                className="clothes-rail-item"
                key={listing.id}
                onClick={(event) => openItem(index, event)}
                aria-label={`View ${listing.title}, ${formatPrice(listing.priceCents, listing.currency)}`}
              >
                <span className="clothes-item-hanger">
                  <HangerMark />
                </span>
                <span className="clothes-item-photo">
                  {listing.imageUrl ? (
                    <img src={listing.imageUrl} alt="" loading="lazy" />
                  ) : (
                    <span className="clothes-item-placeholder">
                      <Shirt aria-hidden="true" size={36} strokeWidth={1.2} />
                    </span>
                  )}
                </span>
                <span className="clothes-item-name">{listing.title}</span>
                <span className="clothes-item-price">
                  {formatPrice(listing.priceCents, listing.currency)}
                </span>
                <span className="clothes-item-seller">
                  {seller.businessName || seller.displayName}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="clothes-rail-hint">
          Choose a piece to see seller photos, details, and available options.
        </p>
      </section>

      {activeItem && (
        <div
          className="clothes-detail-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeItem();
          }}
        >
          <section
            aria-labelledby="clothes-detail-title"
            aria-modal="true"
            aria-describedby="clothes-confirmation-note"
            className="clothes-detail"
            role="dialog"
          >
            <button
              aria-label="Close uniform details"
              autoFocus
              className="clothes-detail-close"
              onClick={closeItem}
              type="button"
            >
              <X size={19} />
            </button>

            <div className="clothes-detail-info">
              <div className="clothes-product-label">
                <span>
                  NO. {String(activeIndex! + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <strong>
                  {formatPrice(
                    activeItem.listing.priceCents,
                    activeItem.listing.currency,
                  )}
                </strong>
              </div>

              <h2 id="clothes-detail-title">{activeItem.listing.title}</h2>
              <p className="clothes-product-description">
                {activeItem.listing.description}
              </p>

              <div className="clothes-product-meta">
                <span>
                  <Store aria-hidden="true" size={14} />
                  {activeItem.seller.businessName ||
                    activeItem.seller.displayName}
                </span>
                {activeItem.listing.location && (
                  <span>
                    <MapPin aria-hidden="true" size={14} />
                    {activeItem.listing.location}
                  </span>
                )}
              </div>

              <WishlistButton listingId={activeItem.listing.id} />

              <div className="clothes-option">
                <div className="clothes-option-heading">
                  <span>Choose your preferred size</span>
                  <span>Seller confirms availability</span>
                </div>
                <div
                  aria-label="Preferred size"
                  className="clothes-size-list"
                  role="group"
                >
                  {sizes.map((size) => (
                    <button
                      aria-pressed={selectedSize === size}
                      className={
                        selectedSize === size
                          ? "clothes-size clothes-size-selected"
                          : "clothes-size"
                      }
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      type="button"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="clothes-option">
                <div className="clothes-option-heading">
                  <span>Choose a color preference</span>
                  <span>Seller confirms available colors</span>
                </div>
                <div
                  aria-label="Preferred color"
                  className="clothes-color-list"
                  role="group"
                >
                  {colors.map((color) => (
                    <button
                      aria-label={color.name}
                      aria-pressed={selectedColor === color.name}
                      className={
                        selectedColor === color.name
                          ? "clothes-color clothes-color-selected"
                          : "clothes-color"
                      }
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      type="button"
                    >
                      <span
                        className="clothes-color-swatch"
                        style={{ backgroundColor: color.value }}
                      />
                    </button>
                  ))}
                  {selectedColor && (
                    <span className="clothes-color-name">{selectedColor}</span>
                  )}
                </div>
              </div>

              <p
                className="clothes-confirmation-note"
                id="clothes-confirmation-note"
              >
                Your selections are preferences, not a stock reservation. The
                seller will confirm the size and color when you enquire.
              </p>

              <button
                className="clothes-ask-seller"
                disabled={!selectedSize || !selectedColor}
                onClick={continueToListing}
                type="button"
              >
                <span>
                  {selectedSize && selectedColor
                    ? "Ask seller about this piece"
                    : "Choose a size and color"}
                </span>
                <ArrowRight aria-hidden="true" size={18} />
              </button>

              {items.length > 1 && (
                <div className="clothes-pager">
                  <button
                    aria-label="Previous uniform or workwear piece"
                    onClick={() => showAdjacentItem(-1)}
                    type="button"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span>
                    {String(activeIndex! + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                  <button
                    aria-label="Next uniform or workwear piece"
                    onClick={() => showAdjacentItem(1)}
                    type="button"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>

            <div className="clothes-detail-stage">
              <span className="clothes-detail-stage-number" aria-hidden="true">
                {String(activeIndex! + 1).padStart(2, "0")}
              </span>
              <div className="clothes-detail-photo">
                {activePhoto ? (
                  <img src={activePhoto} alt={activeItem.listing.title} />
                ) : detail.isError ? (
                  <div className="clothes-photo-state">
                    <Shirt aria-hidden="true" size={40} strokeWidth={1.2} />
                    <p>We couldn&apos;t load this seller&apos;s photos.</p>
                    <button onClick={() => detail.refetch()} type="button">
                      Try again
                    </button>
                  </div>
                ) : detail.isLoading ? (
                  <div className="clothes-photo-state" role="status">
                    <Loader2 aria-hidden="true" className="clothes-spinner" size={27} />
                    <p>Loading seller photos…</p>
                  </div>
                ) : (
                  <div className="clothes-photo-state">
                    <Shirt aria-hidden="true" size={40} strokeWidth={1.2} />
                    <p>No photos have been added for this piece yet.</p>
                  </div>
                )}

                {photoCount > 1 && (
                  <div className="clothes-photo-controls">
                    <button
                      aria-label="Previous seller photo"
                      onClick={() =>
                        setPhotoIndex((index) =>
                          index === 0 ? photoCount - 1 : index - 1,
                        )
                      }
                      type="button"
                    >
                      <ChevronLeft size={19} />
                    </button>
                    <span>
                      Photo {photoIndex + 1} of {photoCount}
                    </span>
                    <button
                      aria-label="Next seller photo"
                      onClick={() =>
                        setPhotoIndex((index) =>
                          index === photoCount - 1 ? 0 : index + 1,
                        )
                      }
                      type="button"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>
                )}
              </div>
              {detail.isError && activePhoto && (
                <p className="clothes-photo-error" role="alert">
                  More seller photos could not be loaded.
                  <button onClick={() => detail.refetch()} type="button">
                    Try again
                  </button>
                </p>
              )}
              <p className="clothes-photo-caption">
                <Check aria-hidden="true" size={14} />
                Seller photos · views are not specified
              </p>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
