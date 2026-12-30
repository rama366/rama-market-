import { MarketplaceAssistant } from "@/components/MarketplaceAssistant";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { ListingShareButtons } from "@/components/ListingShareButtons";
import { WishlistButton } from "@/components/WishlistButton";
import { formatCategory, formatPrice, categoryPresentation } from "@/lib/marketplace";
import { trpc } from "@/lib/trpc";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, MapPin, MessageCircle, Send, Store } from "lucide-react";
import { FormEvent, useState } from "react";
import { useLocation, useRoute } from "wouter";

export default function ListingDetail() {
  const [, params] = useRoute("/listings/:id");
  const [, setLocation] = useLocation();
  const listingId = Number(params?.id);
  const { isAuthenticated } = useAuth();
  const clothingPreferences = new URLSearchParams(window.location.search);
  const requestedSizeValue = clothingPreferences.get("size");
  const requestedSize = ["XS", "S", "M", "L", "XL", "XXL"].includes(requestedSizeValue ?? "")
    ? requestedSizeValue
    : null;
  const requestedColorValue = clothingPreferences.get("color");
  const requestedColor = ["Black", "Cream", "Olive", "Blue", "Rust"].includes(requestedColorValue ?? "")
    ? requestedColorValue
    : null;
  const preferenceMessage = [
    requestedSize ? `size ${requestedSize}` : "",
    requestedColor ? `color ${requestedColor}` : "",
  ].filter(Boolean).join(" and ");
  const detail = trpc.marketplace.listing.useQuery({ id: listingId }, { enabled: Number.isInteger(listingId) && listingId > 0 });
  const [message, setMessage] = useState(() => preferenceMessage
    ? `Hello, I am interested in this item in ${preferenceMessage}. Could you confirm availability?`
    : "");
  const [sent, setSent] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const enquiry = trpc.marketplace.enquire.useMutation({ onSuccess: () => { setSent(true); setMessage(""); setEnquiryError(""); }, onError: (error) => setEnquiryError(error.message || "Your enquiry could not be sent. Please try again.") });
  const submit = (event: FormEvent) => { event.preventDefault(); if (!isAuthenticated) { window.localStorage.setItem("rama-marketplace-path", "buyer"); startLogin(); return; } setEnquiryError(""); enquiry.mutate({ listingId, message }); };

  if (detail.isLoading) return <div className="min-h-screen bg-[#f7f6f1]"><MarketplaceHeader /><div className="mx-auto max-w-[1100px] px-5 py-12 md:px-10"><div className="h-[520px] animate-pulse rounded-[2rem] bg-[#e5e9df]" /></div></div>;
  if (detail.isError) return <div className="min-h-screen bg-[#f7f6f1] font-['DM_Sans']"><MarketplaceHeader /><div className="mx-auto max-w-[1100px] px-5 py-20 text-center"><h1 className="font-['Playfair_Display'] text-4xl text-[#193d2b]">We could not open this listing.</h1><p className="mt-3 text-[#5b7462]">Please check your connection and try again.</p><button onClick={() => detail.refetch()} className="mt-6 rounded-full bg-[#193d2b] px-5 py-3 text-sm font-semibold text-white">Try again</button></div></div>;
  if (!detail.data) return <div className="min-h-screen bg-[#f7f6f1] font-['DM_Sans']"><MarketplaceHeader /><div className="mx-auto max-w-[1100px] px-5 py-20 text-center"><h1 className="font-['Playfair_Display'] text-4xl text-[#193d2b]">This listing has moved on.</h1><button onClick={() => setLocation("/listings")} className="mt-6 rounded-full bg-[#193d2b] px-5 py-3 text-sm font-semibold text-white">Back to listings</button></div></div>;
  const { listing, seller } = detail.data;
  const presentation = categoryPresentation[listing.category];
  const Icon = presentation.icon;
  const images = detail.data.images.length ? detail.data.images.map((image) => image.imageUrl) : listing.imageUrl ? [listing.imageUrl] : [];
  const activeImage = images[selectedImage];
  const previousImage = () => setSelectedImage((index) => index === 0 ? images.length - 1 : index - 1);
  const nextImage = () => setSelectedImage((index) => index === images.length - 1 ? 0 : index + 1);

  return <div className="min-h-screen bg-[#f7f6f1] font-['DM_Sans'] text-[#183426]"><MarketplaceHeader /><main className="mx-auto max-w-[1180px] px-5 pb-20 pt-3 md:px-10"><button onClick={() => setLocation("/listings")} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#355540] hover:text-[#b85a3f]"><ArrowLeft className="size-4" /> All listings</button><div className="grid gap-7 lg:grid-cols-[1.25fr_0.75fr]"><div><div className={`relative grid aspect-[1.22/1] place-items-center overflow-hidden rounded-[2rem] ${presentation.tone}`}>{activeImage ? <img src={activeImage} alt={listing.title} className="h-full w-full object-cover" /> : <Icon className="size-24 text-[#193d2b]/25" strokeWidth={1} />}{images.length > 1 && <><button onClick={previousImage} className="absolute left-4 grid size-10 place-items-center rounded-full bg-[#fcfbf7]/90 text-[#193d2b] shadow-sm" aria-label="Previous listing photo"><ChevronLeft className="size-5" /></button><button onClick={nextImage} className="absolute right-4 grid size-10 place-items-center rounded-full bg-[#fcfbf7]/90 text-[#193d2b] shadow-sm" aria-label="Next listing photo"><ChevronRight className="size-5" /></button></>}</div>{images.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto pb-1">{images.map((image, index) => <button key={image} onClick={() => setSelectedImage(index)} className={`size-16 shrink-0 overflow-hidden rounded-xl border-2 ${index === selectedImage ? "border-[#b85a3f]" : "border-transparent"}`}><img src={image} alt={`View photo ${index + 1}`} className="h-full w-full object-cover" /></button>)}</div>}<div className="mt-7"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b85a3f]">{formatCategory(listing.category)}</p><h1 className="mt-3 font-['Playfair_Display'] text-4xl leading-tight tracking-[-0.04em] text-[#193d2b] sm:text-5xl">{listing.title}</h1><p className="mt-5 whitespace-pre-wrap text-base leading-7 text-[#4e6957]">{listing.description}</p><ListingShareButtons title={listing.title} url={`${window.location.origin}/listings/${listing.id}`} /></div></div><aside className="lg:pt-2"><div className="rounded-[1.7rem] border border-[#193d2b]/10 bg-[#fcfbf7] p-6 shadow-[0_15px_40px_-32px_rgba(25,61,43,0.6)]"><div className="flex items-start justify-between gap-3"><p className="font-['Playfair_Display'] text-3xl text-[#193d2b]">{formatPrice(listing.priceCents, listing.currency)}</p><WishlistButton listingId={listing.id} compact /></div><p className="mt-2 flex items-center gap-1.5 text-sm text-[#5d7765]"><MapPin className="size-4 text-[#b85a3f]" />{listing.location || "Location on request"}</p><div className="my-6 border-t border-[#193d2b]/10" /><div className="flex items-center gap-3"><div className="grid size-11 place-items-center rounded-2xl bg-[#e4eadb] text-[#193d2b]"><Store className="size-5" /></div><div><p className="font-semibold text-[#193d2b]">{seller.businessName || seller.displayName}</p><p className="text-xs text-[#5d7765]">Registered Crafted Men seller</p></div></div><form onSubmit={submit} className="mt-6"><label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5b7361]">Message the seller</label>{preferenceMessage && <p className="mt-2 text-xs leading-5 text-[#795443]">Your selected size and color are preferences only. The seller will confirm availability.</p>}<textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask a question about this listing..." className="mt-2 min-h-28 w-full resize-none rounded-xl border border-[#193d2b]/12 bg-[#f9faf6] p-3 text-sm outline-none ring-[#b85a3f]/30 placeholder:text-[#87968a] focus:ring-2" required minLength={5} />{sent ? <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#326247]"><CheckCircle2 className="size-4" />Your message has been sent.</p> : <><button disabled={enquiry.isPending} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#193d2b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#285941] disabled:opacity-60">{isAuthenticated ? "Send enquiry" : "Sign in to contact"}<Send className="size-4" /></button>{enquiryError && <p className="mt-3 text-sm text-[#b85a3f]">{enquiryError}</p>}</>}</form></div><div className="mt-4 rounded-[1.5rem] bg-[#edf0e7] p-5"><MessageCircle className="size-5 text-[#b85a3f]" /><p className="mt-3 text-sm leading-6 text-[#4e6957]">Crafted Men makes the introduction. Agree on details and arrangements directly with the seller.</p></div></aside></div></main><MarketplaceAssistant /></div>;
}
