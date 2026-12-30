import { trpc } from "@/lib/trpc";
import { formatPrice } from "@/lib/marketplace";
import { ArrowRight, FlaskConical, MapPin, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import "./PerfumeShowcase.css";

function PerfumeBottle() {
  return (
    <svg className="perfume-bottle-art" viewBox="0 0 280 470" role="img" aria-label="Amber fragrance in a faceted glass bottle">
      <defs>
        <linearGradient id="bottle-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#f5ddbd" stopOpacity=".8" />
          <stop offset=".12" stopColor="#fff8e8" stopOpacity=".22" />
          <stop offset=".26" stopColor="#d9aa77" stopOpacity=".2" />
          <stop offset=".52" stopColor="#f8e7ca" stopOpacity=".08" />
          <stop offset=".83" stopColor="#fff1d5" stopOpacity=".34" />
          <stop offset="1" stopColor="#d5a56b" stopOpacity=".76" />
        </linearGradient>
        <linearGradient id="bottle-amber" x1=".15" x2=".85" y1="0" y2="1">
          <stop offset="0" stopColor="#f5bd65" stopOpacity=".2" />
          <stop offset=".35" stopColor="#bd551b" stopOpacity=".83" />
          <stop offset=".78" stopColor="#77220e" stopOpacity=".96" />
          <stop offset="1" stopColor="#39110d" />
        </linearGradient>
        <linearGradient id="bottle-cap" x1="0" x2="1">
          <stop offset="0" stopColor="#130d0c" />
          <stop offset=".22" stopColor="#44312a" />
          <stop offset=".43" stopColor="#17100e" />
          <stop offset=".82" stopColor="#090909" />
          <stop offset="1" stopColor="#5a4030" />
        </linearGradient>
        <linearGradient id="bottle-label" x1="0" x2="1">
          <stop offset="0" stopColor="#d2bb8b" />
          <stop offset=".45" stopColor="#f3e5c6" />
          <stop offset="1" stopColor="#c1a16a" />
        </linearGradient>
        <linearGradient id="bottle-highlight" x1="0" x2="1">
          <stop stopColor="white" stopOpacity=".8" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="bottle-shadow" x="-50%" y="-30%" width="200%" height="180%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <ellipse cx="140" cy="442" rx="82" ry="15" fill="#170a08" opacity=".7" filter="url(#bottle-shadow)" />
      <path d="M111 32h58l-4 84h-50z" fill="url(#bottle-cap)" stroke="#d1ad75" strokeOpacity=".7" strokeWidth="2" />
      <path d="M121 38h5v68h-5z" fill="url(#bottle-highlight)" opacity=".4" />
      <path d="M105 111h70v20h-70z" fill="#bb9157" stroke="#f4ddb2" strokeOpacity=".75" strokeWidth="2" />
      <path d="M92 127h96c28 0 44 20 44 49v220c0 25-18 40-43 40H91c-25 0-43-15-43-40V176c0-29 16-49 44-49z" fill="url(#bottle-glass)" stroke="#f0d6aa" strokeOpacity=".88" strokeWidth="5" />
      <path d="M66 200c0-23 12-36 33-36h82c21 0 33 13 33 36v184c0 17-12 27-29 27H95c-17 0-29-10-29-27z" fill="url(#bottle-amber)" />
      <path d="M76 187c0-20 9-29 27-29h74c18 0 27 9 27 29v18H76z" fill="#f4c479" opacity=".18" />
      <path d="M57 181c0-29 13-43 36-43h9c-21 12-26 28-26 50v207c0 17 8 28 21 34-23-3-40-17-40-41z" fill="url(#bottle-highlight)" opacity=".72" />
      <path d="M218 180c-4-19-13-30-29-37h8c21 0 37 15 39 42v209c0 20-12 34-31 39 9-9 13-20 13-36z" fill="#fff5dc" opacity=".3" />
      <path d="M88 413h104c12 0 22-4 29-11-3 20-16 30-38 30H98c-22 0-35-10-38-30 7 7 16 11 28 11z" fill="#fff0cf" opacity=".58" />
      <rect x="76" y="246" width="128" height="92" rx="2" fill="url(#bottle-label)" stroke="#795538" strokeOpacity=".88" strokeWidth="2" />
      <path d="M84 254h112v76H84z" fill="none" stroke="#775738" strokeOpacity=".45" />
      <text x="140" y="278" fill="#503723" fontFamily="Georgia,serif" fontSize="10" letterSpacing="3" textAnchor="middle">CRAFTED MEN</text>
      <path d="M105 286h70" stroke="#775738" strokeOpacity=".48" />
      <text x="140" y="313" fill="#402719" fontFamily="Georgia,serif" fontSize="22" letterSpacing="4" textAnchor="middle">AMBRE</text>
      <text x="140" y="326" fill="#604630" fontFamily="Arial,sans-serif" fontSize="6" letterSpacing="2" textAnchor="middle">EAU DE PARFUM</text>
      <path d="M90 169h8v214h-8z" fill="white" opacity=".28" />
      <path d="M200 173h4v207h-4z" fill="white" opacity=".38" />
    </svg>
  );
}

export function PerfumeShowcase() {
  const [, setLocation] = useLocation();
  const perfumes = trpc.marketplace.listings.useQuery({ category: "perfumes" });

  return (
    <section id="perfumes" data-reveal className="perfume-section mx-auto max-w-[1440px] scroll-mt-6 px-5 py-10 md:px-10 lg:px-14">
      <div className="perfume-showcase">
        <div className="perfume-scene">
          <div className="perfume-scene-grain" aria-hidden="true" />
          <div className="perfume-scene-top">
            <span>CRAFTED MEN <i>·</i> PARFUM COLLECTION</span>
            <span>EAU DE PARFUM <i>·</i> 01</span>
          </div>
          <p className="perfume-wordmark" aria-hidden="true">Ambre</p>
          <div className="perfume-spotlight" aria-hidden="true" />
          <div className="perfume-product">
            <PerfumeBottle />
          </div>
          <div className="perfume-stone" aria-hidden="true" />
          <div className="perfume-velvet" aria-hidden="true" />
          <p className="perfume-scene-caption">A study in warmth, light &amp; lasting impression</p>
          <span className="perfume-scene-index" aria-hidden="true">No. 01</span>
        </div>

        <div className="perfume-story">
          <div className="perfume-story-copy">
            <p className="perfume-kicker"><Sparkles className="size-3.5" /> The fragrance edit</p>
            <h2>A scent that stays with you.</h2>
            <p className="perfume-intro">
              Find a fragrance with a little more character. Discover scents from independent sellers and connect directly to learn more.
            </p>
            <button
              onClick={() => setLocation("/listings?category=perfumes")}
              className="perfume-cta"
            >
              Explore fragrances <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="perfume-notes" aria-label="Fragrance notes">
            <div><span>01</span><p>Opening</p><strong>Bergamot</strong></div>
            <div><span>02</span><p>Heart</p><strong>Warm spices</strong></div>
            <div><span>03</span><p>Finish</p><strong>Amber &amp; cedar</strong></div>
          </div>
        </div>

        <div className="perfume-listings">
          <div className="perfume-listings-heading">
            <div>
              <p className="perfume-kicker">From the marketplace</p>
              <h3>Fragrances from our sellers</h3>
            </div>
            <button onClick={() => setLocation("/listings?category=perfumes")} className="perfume-view-all">
              View all <ArrowRight className="size-4" />
            </button>
          </div>

          {perfumes.isLoading ? (
            <p className="perfume-status" role="status">Finding fragrances from marketplace sellers…</p>
          ) : perfumes.isError ? (
            <div className="perfume-status" role="alert">
              <p>We couldn’t load fragrance listings just now.</p>
              <button onClick={() => perfumes.refetch()}>Try again</button>
            </div>
          ) : perfumes.data?.length ? (
            <div className="perfume-listing-grid">
              {perfumes.data.slice(0, 3).map(({ listing, seller }) => (
                <button key={listing.id} onClick={() => setLocation(`/listings/${listing.id}`)} className="perfume-listing">
                  <span className="perfume-listing-image">
                    {listing.imageUrl ? <img src={listing.imageUrl} alt="" /> : <FlaskConical className="size-7" strokeWidth={1.2} />}
                  </span>
                  <span className="perfume-listing-info">
                    <strong>{listing.title}</strong>
                    <span>{seller.businessName || seller.displayName}</span>
                    <b>{formatPrice(listing.priceCents, listing.currency)}</b>
                  </span>
                  <ArrowRight className="perfume-listing-arrow size-4" />
                </button>
              ))}
            </div>
          ) : (
            <div className="perfume-empty">
              <MapPin className="size-4 shrink-0" />
              <p>Fragrance listings from local sellers will appear here. Browse the category to check back, or be the first to list a scent.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
