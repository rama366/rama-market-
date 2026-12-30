import { listingSharePayload } from "@/lib/share";
import { Check, Copy, Share2, X } from "lucide-react";
import { useState } from "react";

type ShareState =
  | { kind: "idle"; message: string }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

function copyWithFallback(url: string) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(url);

  const input = document.createElement("textarea");
  input.value = url;
  input.setAttribute("readonly", "true");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  const copied = document.execCommand("copy");
  input.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error("Clipboard access was blocked."));
}

export function ListingShareButtons({ title, url, compact = false }: { title: string; url: string; compact?: boolean }) {
  const [state, setState] = useState<ShareState>({ kind: "idle", message: "Share this listing with someone who would appreciate it." });
  const payload = listingSharePayload(title, url);

  const copyLink = async () => {
    try {
      await copyWithFallback(url);
      setState({ kind: "success", message: "Link copied. It is ready to share." });
    } catch {
      setState({ kind: "error", message: "We could not access your clipboard. Use your browser’s address bar to copy the link." });
    }
  };

  const share = async () => {
    if (!navigator.share) {
      await copyLink();
      return;
    }

    try {
      await navigator.share(payload);
      setState({ kind: "success", message: "Listing shared successfully." });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setState({ kind: "idle", message: "Sharing canceled. The listing is still ready when you are." });
        return;
      }
      setState({ kind: "error", message: "Native sharing is unavailable right now. Try copying the link instead." });
    }
  };

  const statusIcon = state.kind === "success" ? <Check className="size-3.5" /> : state.kind === "error" ? <X className="size-3.5" /> : null;

  return (
    <div className={compact ? "mt-4" : "mt-6 rounded-2xl bg-[#edf0e7] p-4"}>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-full border border-[#193d2b]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#193d2b] transition hover:border-[#193d2b]/35 focus:outline-none focus:ring-2 focus:ring-[#b85a3f]/35">
          <Share2 className="size-3.5" /> Share listing
        </button>
        <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 rounded-full border border-[#193d2b]/15 bg-transparent px-3.5 py-2 text-xs font-semibold text-[#355540] transition hover:border-[#193d2b]/35 focus:outline-none focus:ring-2 focus:ring-[#b85a3f]/35">
          <Copy className="size-3.5" /> Copy link
        </button>
      </div>
      <p aria-live="polite" className={`mt-2 flex items-center gap-1.5 text-xs ${state.kind === "error" ? "text-[#b85a3f]" : state.kind === "success" ? "text-[#326247]" : "text-[#698071]"}`}>
        {statusIcon}{state.message}
      </p>
    </div>
  );
}
