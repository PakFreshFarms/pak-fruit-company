import { X } from 'lucide-react'

export function ConceptBanner({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative flex min-h-9 items-center justify-center bg-forest-950 px-10 py-1.5 text-center text-[0.7rem] leading-snug tracking-wide text-cream-100/85 sm:text-xs">
      <span>
        <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-amber-400 align-middle" aria-hidden="true" />
        Design concept prepared for Denali RV Park &amp; Motel by HF Designs
      </span>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-2 grid size-7 place-items-center rounded-full text-cream-100/70 transition hover:bg-white/10 hover:text-white"
        aria-label="Dismiss design concept notice"
      >
        <X className="size-3.5" />
      </button>
    </div>
  )
}
