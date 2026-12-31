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
  { name: "Uniforms", category: "clothing", hint: "Teamwear, made to work", icon: Shirt, tone: "bg-[#eee8dd]" },
  { name: "Workwear", category: "workwear", hint: "Hard-wearing layers for every shift", icon: HardHat, tone: "bg-[#dce8e1]" },
  { name: "Safety & PPE", category: "safety", hint: "Protection for the job at hand", icon: ShieldCheck, tone: "bg-[#e8e4ef]" },
  { name: "Work footwear", category: "footwear", hint: "Comfort and grip through the day", icon: Footprints, tone: "bg-[#e1e9ed]" },
  { name: "Linen & facility", category: "linen", hint: "Textiles and workplace essentials", icon: Layers, tone: "bg-[#e9e0d0]" },
  { name: "Services & care", category: "services", hint: "Rental, laundering and repairs", icon: Wrench, tone: "bg-[#f0e3db]" },
] as const;

const serviceOptions = [
  { name: "Uniform rental", detail: "Flexible supply options from independent service providers.", query: "rental", icon: Truck },
  { name: "Laundering", detail: "Find textile cleaning and ongoing garment-care offers.", query: "laundry", icon: WashingMachine },
  { name: "Repairs & alterations", detail: "Keep team uniforms in service with repair and alteration support.", query: "repair", icon: Scissors },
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
        WORKWEAR, UNIFORMS &amp; WORKPLACE CARE — ALL IN ONE MARKETPLACE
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
                Discover uniforms, workwear, protective gear and trusted care services from independent sellers — all in one place.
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
                {[["Uniforms", "clothing"], ["Workwear", "workwear"], ["Safety & PPE", "safety"], ["Services", "services"]].map(([label, category]) => <button key={category} onClick={() => setLocation(`/listings?category=${category}`)} className="rounded-full border border-[#193d2b]/10 bg-white/60 px-3 py-1.5 transition hover:border-[#193d2b]/30 hover:bg-white">{label}</button>)}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute -left-8 top-12 size-36 rounded-full bg-[#c5cfad]/70 blur-3xl" />
              <div className="relative rounded-[2rem] bg-[#193d2b] p-5 shadow-[0_28px_70px_-32px_rgba(25,61,43,0.65)] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c7d0a6]">Built for the working day</p>
                    <p className="mt-1 text-sm font-medium text-[#f8f7f0]">Equip people. Keep them ready.</p>
                  </div>
                  <span className="grid size-10 place-items-center rounded-2xl bg-white/10 text-[#d9e3c6]"><Sparkles className="size-5" /></span>
                </div>

                <div className="mt-5 grid grid-cols-[1.1fr_0.9fr] gap-3">
                  <button onClick={() => setLocation("/listings?category=clothing")} className="group relative flex min-h-[210px] flex-col justify-between rounded-[1.5rem] bg-[#f2e8d8] p-4 text-left transition hover:-translate-y-1 sm:p-5">
                    <span className="grid size-11 place-items-center rounded-2xl bg-white/75 text-[#193d2b]"><Shirt className="size-5" /></span>
                    <span>
                      <span className="block font-['Playfair_Display'] text-2xl tracking-[-0.04em] text-[#193d2b]">Uniforms that work.</span>
                      <span className="mt-1 block text-xs leading-5 text-[#5f7566]">Discover teamwear from marketplace sellers</span>
                    </span>
                    <ArrowUpRight className="absolute right-9 top-[8.5rem] size-4 text-[#b85a3f] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                  <div className="grid gap-3">
                    <button onClick={() => setLocation("/listings?category=safety")} className="group flex min-h-[98px] flex-col justify-between rounded-[1.5rem] bg-[#d5dfd2] p-4 text-left transition hover:-translate-y-1">
                      <ShieldCheck className="size-5 text-[#193d2b]" />
                      <span className="flex w-full items-center justify-between text-sm font-semibold text-[#193d2b]">Safety &amp; PPE <ArrowUpRight className="size-4 text-[#b85a3f] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                    </button>
                    <button onClick={() => setLocation("/listings?category=services")} className="group flex min-h-[98px] flex-col justify-between rounded-[1.5rem] bg-[#e9d9ce] p-4 text-left transition hover:-translate-y-1">
                      <Wrench className="size-5 text-[#193d2b]" />
                      <span className="flex w-full items-center justify-between text-sm font-semibold text-[#193d2b]">Care services <ArrowUpRight className="size-4 text-[#b85a3f] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#c7d0a6] text-[#193d2b]"><Heart className="size-4" /></span>
                  <p className="text-xs leading-5 text-[#d4dfd3]"><strong className="block font-semibold text-[#f8f7f0]">One marketplace, many specialists</strong>Find products and services for the whole workday.</p>
                  <ArrowRight className="ml-auto size-4 shrink-0 text-[#c7d0a6]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" data-reveal className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-10 md:px-10 lg:px-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b85a3f]">Built around your work</p>
              <h2 className="mt-2 font-['Playfair_Display'] text-3xl tracking-[-0.04em] text-[#193d2b] sm:text-4xl">Everything teams need to show up ready.</h2>
            </div>
            <button onClick={() => setLocation("/listings")} className="group flex items-center gap-1 text-sm font-semibold text-[#193d2b]">All categories <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ name, category, hint, icon: Icon, tone }) => (
              <button key={category} onClick={() => setLocation(`/listings?category=${category}`)} className="group rounded-[1.4rem] border border-[#193d2b]/8 bg-[#fcfbf7] p-4 text-left transition duration-200 hover:-translate-y-1 hover:border-[#193d2b]/20 hover:shadow-[0_20px_35px_-28px_rgba(25,61,43,0.8)]">
                <div className={`mb-9 grid size-11 place-items-center rounded-2xl ${tone} text-[#193d2b]`}><Icon className="size-5" /></div>
                <div className="flex items-end justify-between gap-3"><div><h3 className="font-semibold text-[#193d2b]">{name}</h3><p className="mt-1 text-xs leading-4 text-[#5f7566]">{hint}</p></div><ArrowUpRight className="mb-0.5 size-4 shrink-0 text-[#193d2b]/50 transition group-hover:text-[#b85a3f]" /></div>
              </button>
            ))}
          </div>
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
            {serviceOptions.map(({ name, detail, query, icon: Icon }) => (
              <button key={name} onClick={() => setLocation(`/listings?category=services&q=${encodeURIComponent(query)}`)} className="group flex min-h-48 flex-col items-start rounded-[1.5rem] border border-[#193d2b]/8 bg-[#fcfbf7] p-6 text-left transition hover:-translate-y-1 hover:border-[#193d2b]/20 hover:shadow-[0_20px_35px_-28px_rgba(25,61,43,0.8)]">
                <span className="grid size-11 place-items-center rounded-2xl bg-[#eee8dd] text-[#193d2b]"><Icon className="size-5" /></span>
                <span className="mt-5 font-['Playfair_Display'] text-2xl text-[#193d2b]">{name}</span>
                <span className="mt-2 text-sm leading-6 text-[#5f7566]">{detail}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#9d5945]">Explore seller offers <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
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
