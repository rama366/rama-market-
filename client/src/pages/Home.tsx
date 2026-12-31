import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Footprints,
  Gem,
  Heart,
  HardHat,
  Layers,
  MapPin,
  Menu,
  Search,
  Scissors,
  ShieldCheck,
  Shirt,
  Sparkles,
  Store,
  Truck,
  UserRound,
  Wrench,
  WashingMachine,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useLocation } from "wouter";
import "./Home.css";

const categories = [
  { name: "Fashion", category: "fashion", hint: "Everyday style, all in one place", icon: Gem, tone: "bg-[#f0e3db]", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&h=600&q=82", alt: "Fashion editorial featuring contemporary streetwear" },
  { name: "Uniforms", category: "clothing", hint: "Teamwear, made to work", icon: Shirt, tone: "bg-[#eee8dd]", image: "uniform-details.jpg", alt: "Garment workers sewing uniforms in a production workshop" },
  { name: "Workwear", category: "workwear", hint: "Hard-wearing layers for every shift", icon: HardHat, tone: "bg-[#dce8e1]", image: "worksite-team.jpg", alt: "Worker wearing high-visibility workwear on site" },
  { name: "Safety & PPE", category: "safety", hint: "Protection for the job at hand", icon: ShieldCheck, tone: "bg-[#e8e4ef]", image: "workwear-team.jpg", alt: "Worker wearing a hard hat and protective workwear" },
  { name: "Work footwear", category: "footwear", hint: "Comfort and grip through the day", icon: Footprints, tone: "bg-[#e1e9ed]", image: "work-boots.jpg", alt: "Close-up of rugged work boots" },
  { name: "Linen & facility", category: "linen", hint: "Textiles and workplace essentials", icon: Layers, tone: "bg-[#e9e0d0]", image: "garment-care.jpg", alt: "Commercial laundry equipment for workplace textiles" },
  { name: "Services & care", category: "services", hint: "Rental, laundering and repairs", icon: Wrench, tone: "bg-[#f0e3db]", image: "garment-repair.jpg", alt: "Sewing machine stitching fabric for garment repair" },
] as const;

const fashionTypes = [
  { name: "T-shirts & tops", query: "t-shirt", photo: "photo-1521572163474-6864f9cf17ab", alt: "Classic everyday T-shirt" },
  { name: "Shirts", query: "shirt", photo: "photo-1598033129183-c4f50c736f10", alt: "Contemporary fashion shirt" },
  { name: "Trousers", query: "trousers", photo: "photo-1594633312681-425c7b97ccd1", alt: "Tailored trousers" },
  { name: "Shorts", query: "shorts", photo: "photo-1591195853828-11db59a44f6b", alt: "Casual shorts" },
  { name: "Shoes", query: "shoes", photo: "photo-1542291026-7eec264c27ff", alt: "Statement athletic shoes" },
  { name: "Caps & hats", query: "cap", photo: "photo-1588850561407-ed78c282e89b", alt: "Everyday cap" },
  { name: "Jewelry & accessories", query: "jewel", photo: "photo-1611652022419-a9419f74343d", alt: "Fine jewelry and accessories" },
  { name: "Underwear & boxers", query: "boxers", photo: "photo-1582967791107-33a2edfa0a2b", alt: "Comfortable everyday underwear" },
  { name: "Jackets & coats", query: "jacket", photo: "photo-1551028719-00167b16eac5", alt: "Classic leather jacket" },
  { name: "Dresses", query: "dress", photo: "photo-1595777457583-95e059d581b8", alt: "Elegant ready-to-wear dress" },
] as const;

const fashionImage = (photo: string) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&h=520&q=82`;

const serviceOptions = [
  { name: "Uniform rental", detail: "Flexible supply options from independent service providers.", query: "rental", icon: Truck, image: "uniform-details.jpg", alt: "Uniform production workshop" },
  { name: "Laundering", detail: "Find textile cleaning and ongoing garment-care offers.", query: "laundry", icon: WashingMachine, image: "garment-care.jpg", alt: "Commercial laundry equipment" },
  { name: "Repairs & alterations", detail: "Keep team uniforms in service with repair and alteration support.", query: "repair", icon: Scissors, image: "garment-repair.jpg", alt: "Sewing machine for clothing repairs" },
] as const;

export default function Home() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.querySelector(".classic-home");
    if (!root) return;
    const sections = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    root.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const journey = window.localStorage.getItem("rama-marketplace-path");
    if (isAuthenticated && (journey === "buyer" || journey === "seller")) {
      setLocation(`/onboarding?type=${journey}`);
    }
  }, [isAuthenticated, setLocation]);

  const storeJourney = (type: "buyer" | "seller") => {
    if (isAuthenticated) {
      setLocation(`/onboarding?type=${type}`);
      return;
    }
    window.localStorage.setItem("rama-marketplace-path", type);
    startLogin();
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedQuery = query.trim();
    setLocation(normalizedQuery ? `/listings?q=${encodeURIComponent(normalizedQuery)}` : "/listings");
  };

  return (
    <div className="classic-home min-h-screen overflow-x-hidden font-['DM_Sans'] selection:bg-[#c8d0a8] selection:text-[#183426]">
      <div className="home-announcement border-b border-[#183426]/10 px-4 py-2.5 text-center text-[10px] font-medium tracking-[0.14em] text-[#f9f7f0] sm:text-xs">
        FASHION, WORKWEAR &amp; WORKPLACE CARE — ALL IN ONE MARKETPLACE
      </div>

      <header className="home-header sticky top-0 z-30 border-b border-[#193d2b]/8 backdrop-blur-xl">
        <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10 lg:px-14">
          <button onClick={() => setLocation("/")} className="flex items-center gap-2.5 text-left" aria-label="Crafted Men home">
            <span className="home-logo-mark grid size-9 place-items-center rounded-2xl text-sm font-bold text-[#f8f7f1]">C</span>
            <span className="text-lg font-semibold tracking-[-0.07em] text-[#193d2b]">CRAFTED MEN</span>
            <span className="hidden border-l border-[#193d2b]/20 pl-2 text-[9px] font-medium tracking-[0.16em] text-[#193d2b]/70 sm:inline">MARKETPLACE</span>
          </button>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-medium text-[#31513f] xl:gap-8 lg:flex">
            <button onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })} className="transition-colors hover:text-[#b85a3f]">Categories</button>
            <button onClick={() => document.getElementById("fashion")?.scrollIntoView({ behavior: "smooth" })} className="transition-colors hover:text-[#b85a3f]">Fashion</button>
            <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="transition-colors hover:text-[#b85a3f]">Services</button>
            <button onClick={() => setLocation("/listings")} className="transition-colors hover:text-[#b85a3f]">Find listings</button>
            <button onClick={() => document.getElementById("buyers")?.scrollIntoView({ behavior: "smooth" })} className="transition-colors hover:text-[#b85a3f]">For teams</button>
            <button onClick={() => storeJourney("seller")} className="transition-colors hover:text-[#b85a3f]">For sellers</button>
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <button onClick={() => storeJourney("buyer")} className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#193d2b] transition-colors hover:bg-[#193d2b]/5">Sign in</button>
            <button onClick={() => storeJourney("seller")} className="rounded-full bg-[#193d2b] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-13px_rgba(25,61,43,0.8)] transition hover:-translate-y-0.5 hover:bg-[#285941] active:scale-[0.97]">Start selling</button>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid size-10 place-items-center rounded-full border border-[#193d2b]/15 text-[#193d2b] sm:hidden" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>

          {menuOpen && (
            <div id="mobile-navigation" className="absolute left-5 right-5 top-[72px] rounded-[1.5rem] border border-[#193d2b]/10 bg-[#fcfbf7] p-4 shadow-xl sm:hidden">
              {[
                ["Browse categories", () => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })],
                ["Shop fashion", () => document.getElementById("fashion")?.scrollIntoView({ behavior: "smooth" })],
                ["Workwear services", () => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })],
                ["Find listings", () => setLocation("/listings")],
                ["For teams", () => document.getElementById("buyers")?.scrollIntoView({ behavior: "smooth" })],
                ["Start selling", () => storeJourney("seller")],
              ].map(([label, action]) => (
                <button key={label as string} onClick={() => { setMenuOpen(false); (action as () => void)(); }} className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#193d2b] hover:bg-[#edf0e7]">
                  {label as string}<ChevronRight className="size-4" />
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <main>
        <section data-reveal className="home-hero mx-auto max-w-[1440px] px-5 pb-14 pt-8 md:px-10 md:pb-20 md:pt-12 lg:px-14">
          <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] border border-[#193d2b]/8 px-6 py-9 sm:rounded-[2.75rem] sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-10 lg:px-16 lg:py-16">
            <div className="max-w-[640px]">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#193d2b]/15 bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#355540]">
                <Sparkles className="size-3.5 text-[#b85a3f]" /> A better way to outfit your team
              </div>
              <h1 className="max-w-[630px] font-['Playfair_Display'] text-5xl leading-[0.96] tracking-[-0.055em] text-[#193d2b] sm:text-6xl lg:text-7xl">
                Ready for work. <em className="font-normal text-[#b85a3f]">Ready for more.</em>
              </h1>
              <p className="mt-6 max-w-[510px] text-base leading-7 text-[#355540] sm:text-lg">
                Discover everyday fashion, workwear, protective gear and trusted care services from independent sellers — all in one place.
              </p>

              <form onSubmit={submitSearch} className="mt-8 max-w-[620px] rounded-[1.2rem] border border-[#193d2b]/8 bg-[#fcfbf7] p-2 shadow-[0_22px_60px_-30px_rgba(25,61,43,0.35)] sm:rounded-full sm:p-2.5">
                <div className="flex items-center gap-2">
                  <Search className="ml-2 size-5 shrink-0 text-[#779080]" />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search uniforms, safety boots, laundry..." className="h-12 min-w-0 flex-1 bg-transparent px-1 text-sm text-[#193d2b] outline-none placeholder:text-[#7e8f82] sm:text-base" aria-label="Search workwear and uniform listings" />
                  <button type="submit" className="home-button-primary hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition active:scale-[0.97] sm:inline-flex">Search <ArrowRight className="size-4" /></button>
                  <button type="submit" className="home-button-primary grid size-11 shrink-0 place-items-center rounded-full text-white sm:hidden" aria-label="Submit search"><ArrowRight className="size-4" /></button>
                </div>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#4b6655]">
                <span className="mr-1 font-medium">Popular:</span>
                {[["Fashion", "fashion"], ["Uniforms", "clothing"], ["Workwear", "workwear"], ["Safety & PPE", "safety"], ["Services", "services"]].map(([label, category]) => <button key={category} onClick={() => setLocation(`/listings?category=${category}`)} className="rounded-full border border-[#193d2b]/10 bg-white/60 px-3 py-1.5 transition hover:border-[#193d2b]/30 hover:bg-white">{label}</button>)}
              </div>
            </div>

            <div className="home-hero-photo relative mx-auto aspect-[1.05/1] w-full max-w-[620px] overflow-hidden rounded-[2rem] shadow-[0_28px_70px_-32px_rgba(25,61,43,0.55)] sm:aspect-[1.15/1] sm:rounded-[2.5rem]">
              <img src="/images/worksite-team.jpg" alt="Worker in high-visibility workwear and a hard hat on site" fetchPriority="high" className="absolute inset-0 size-full object-cover object-[center_35%]" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#211b15]/85 via-[#211b15]/10 to-[#211b15]/5" />
              <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3 sm:left-7 sm:right-7 sm:top-7">
                <span className="rounded-full border border-white/30 bg-[#211b15]/25 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md">Built for the working day</span>
                <span className="grid size-10 place-items-center rounded-2xl border border-white/30 bg-[#211b15]/25 text-white backdrop-blur-md"><HardHat className="size-5" /></span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-xs font-medium text-white/80">Equip people. Keep them ready.</p>
                  <p className="mt-1 font-['Playfair_Display'] text-3xl tracking-[-0.04em] text-white sm:text-4xl">Made for every shift.</p>
                </div>
                <button onClick={() => setLocation("/listings?category=workwear")} className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f8f7f0] text-[#3d2b23] transition hover:scale-105" aria-label="Explore workwear"><ArrowUpRight className="size-5" /></button>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" data-reveal className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-10 md:px-10 lg:px-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b85a3f]">Built around your work</p>
              <h2 className="mt-2 font-['Playfair_Display'] text-3xl tracking-[-0.04em] text-[#193d2b] sm:text-4xl">Find the right pieces for work and every day.</h2>
            </div>
            <button onClick={() => setLocation("/listings")} className="group flex items-center gap-1 text-sm font-semibold text-[#193d2b]">All categories <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ name, category, hint, icon: Icon, tone, image, alt }) => (
              <button key={category} onClick={() => setLocation(`/listings?category=${category}`)} className="group overflow-hidden rounded-[1.4rem] border border-[#193d2b]/8 bg-[#fcfbf7] text-left transition duration-200 hover:-translate-y-1 hover:border-[#193d2b]/20 hover:shadow-[0_20px_35px_-28px_rgba(25,61,43,0.8)]">
                <div className="home-category-image relative">
                  <img src={image.startsWith("https://") ? image : `/images/${image}`} alt={alt} loading="lazy" onError={image.startsWith("https://") ? (event) => { event.currentTarget.style.display = "none"; } : undefined} className="size-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                  <span className={`absolute bottom-3 left-3 grid size-10 place-items-center rounded-2xl ${tone} text-[#3d2b23] shadow-sm`}><Icon className="size-5" /></span>
                </div>
                <div className="flex items-end justify-between gap-3 p-4"><div><h3 className="font-semibold text-[#193d2b]">{name}</h3><p className="mt-1 text-xs leading-4 text-[#5f7566]">{hint}</p></div><ArrowUpRight className="mb-0.5 size-4 shrink-0 text-[#193d2b]/50 transition group-hover:text-[#b85a3f]" /></div>
              </button>
            ))}
          </div>
        </section>

        <section id="fashion" data-reveal className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-10 md:px-10 lg:px-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b85a3f]">Find your everyday style</p>
              <h2 className="mt-2 font-['Playfair_Display'] text-3xl tracking-[-0.04em] text-[#193d2b] sm:text-4xl">Shop fashion by category.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#5f7566]">Browse seller-listed clothing, shoes and accessories, from everyday basics to standout pieces.</p>
            </div>
            <button onClick={() => setLocation("/listings?category=fashion")} className="group flex items-center gap-1 text-sm font-semibold text-[#193d2b]">Explore all fashion <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {fashionTypes.map(({ name, query, photo, alt }) => (
              <button key={name} onClick={() => setLocation(`/listings?category=fashion&q=${encodeURIComponent(query)}`)} className="home-fashion-card group overflow-hidden rounded-[1.35rem] border border-[#193d2b]/8 bg-[#fcfbf7] text-left transition duration-200 hover:-translate-y-1 hover:border-[#193d2b]/20 hover:shadow-[0_20px_35px_-28px_rgba(25,61,43,0.8)]">
                <div className="home-fashion-image"><img src={fashionImage(photo)} alt={alt} loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="size-full object-cover transition duration-500 group-hover:scale-[1.05]" /></div>
                <span className="flex items-center justify-between gap-2 p-3.5 text-sm font-semibold text-[#3d2b23] sm:p-4"><span>{name}</span><ArrowUpRight className="size-4 shrink-0 text-[#9d5945] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#7d796f]">Photos are editorial examples; listings and availability are provided by independent sellers.</p>
        </section>

        <section id="services" data-reveal className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-14 md:px-10 lg:px-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b85a3f]">Beyond the garment</p>
              <h2 className="mt-2 font-['Playfair_Display'] text-3xl tracking-[-0.04em] text-[#193d2b] sm:text-4xl">Care that keeps your team in service.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#5f7566]">Explore rental, laundering and repair offers published by independent service providers.</p>
            </div>
            <button onClick={() => setLocation("/listings?category=services")} className="group flex items-center gap-1 text-sm font-semibold text-[#193d2b]">Browse services <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {serviceOptions.map(({ name, detail, query, icon: Icon, image, alt }) => (
              <button key={name} onClick={() => setLocation(`/listings?category=services&q=${encodeURIComponent(query)}`)} className="group overflow-hidden rounded-[1.5rem] border border-[#193d2b]/8 bg-[#fcfbf7] text-left transition hover:-translate-y-1 hover:border-[#193d2b]/20 hover:shadow-[0_20px_35px_-28px_rgba(25,61,43,0.8)]">
                <div className="home-service-image"><img src={`/images/${image}`} alt={alt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.04]" /></div>
                <div className="p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-[#eee8dd] text-[#193d2b]"><Icon className="size-5" /></span>
                  <span className="mt-5 block font-['Playfair_Display'] text-2xl text-[#193d2b]">{name}</span>
                  <span className="mt-2 block text-sm leading-6 text-[#5f7566]">{detail}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#9d5945]">Explore seller offers <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="buyers" data-reveal className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-14 md:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[2rem] bg-[#193d2b] lg:grid-cols-[0.88fr_1.12fr]">
            <div className="p-8 sm:p-12 lg:p-14">
              <div className="grid size-11 place-items-center rounded-2xl bg-[#c7d0a6] text-[#193d2b]"><Store className="size-5" /></div>
              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-[#c7d0a6]">For teams and businesses</p>
              <h2 className="mt-3 max-w-[390px] font-['Playfair_Display'] text-4xl leading-tight tracking-[-0.04em] text-[#f8f7f0]">Find the right partners for your people.</h2>
              <p className="mt-5 max-w-[440px] leading-7 text-[#d1ddd2]">Compare workwear and uniform offers, explore ongoing garment-care services, and connect directly with the sellers who can support your team.</p>
              <button onClick={() => storeJourney("seller")} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f8f7f0] px-5 py-3 text-sm font-semibold text-[#193d2b] transition hover:-translate-y-0.5 active:scale-[0.97]">Create a seller account <ArrowRight className="size-4" /></button>
            </div>
            <div className="grid gap-px bg-[#f8f7f0]/15 sm:grid-cols-2">
              {[
                ["Product choices", "Browse uniforms, workwear, PPE, footwear and facility textiles.", Store],
                ["Care services", "Find rental, laundering, repairs and alteration offers.", Wrench],
                ["Discover suppliers", "Search seller listings by category, keyword and location.", Search],
                ["Direct enquiries", "Contact marketplace sellers to discuss your requirements.", UserRound],
              ].map(([title, description, Icon]) => <div key={title as string} className="bg-[#204733] p-7 sm:p-8"><Icon className="size-5 text-[#c7d0a6]" /><h3 className="mt-10 font-semibold text-[#f8f7f0]">{title as string}</h3><p className="mt-2 text-sm leading-6 text-[#b9c9bd]">{description as string}</p></div>)}
            </div>
          </div>
        </section>

        <section id="sellers" data-reveal className="mx-auto max-w-[1440px] scroll-mt-6 px-5 pb-16 pt-6 md:px-10 lg:px-14 lg:pb-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#b85a3f]/15 bg-[#f4ebe1] p-7 sm:p-10 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:p-14">
            <Gem className="absolute -right-8 -top-8 size-44 text-[#d87b5e]/10" strokeWidth={1} />
            <div className="relative max-w-[680px]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#fff8f2] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#b85a3f]"><Gem className="size-3.5" /> For workwear sellers</div>
              <h2 className="mt-5 font-['Playfair_Display'] text-4xl tracking-[-0.045em] text-[#603326] sm:text-5xl">Bring your workwear business to the marketplace.</h2>
              <p className="mt-4 max-w-[620px] text-base leading-7 text-[#795443]">Create a seller profile and publish uniforms, protective gear, footwear, rental, laundering or repair offers for teams to discover.</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#704738]"><span className="flex items-center gap-2"><ShieldCheck className="size-4 text-[#b85a3f]" />Present your business</span><span className="flex items-center gap-2"><Sparkles className="size-4 text-[#b85a3f]" />Publish your offers</span><span className="flex items-center gap-2"><Heart className="size-4 text-[#b85a3f]" />Connect with buyers</span></div>
            </div>
            <button onClick={() => storeJourney("seller")} className="relative mt-8 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#b85a3f] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#a84b34] active:scale-[0.97] lg:mt-0">Start selling <ArrowRight className="size-4" /></button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#193d2b]/10 px-5 py-8 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-[#193d2b] text-[10px] font-bold text-[#f8f7f0]">C</span><span className="text-xs font-semibold tracking-[0.12em] text-[#193d2b]">CRAFTED MEN</span></div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#587060]"><button onClick={() => setLocation("/listings")} className="hover:text-[#b85a3f]">Explore workwear</button><button onClick={() => storeJourney("seller")} className="hover:text-[#b85a3f]">List your business</button><span className="flex items-center gap-1"><MapPin className="size-3.5" /> Products and services for teams</span></div>
        </div>
      </footer>
    </div>
  );
}
