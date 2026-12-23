import { useEffect } from "react";
import { Clock, Globe, Instagram, X } from "lucide-react";
import { SCHEDULE_INFO } from "../data/menuData";
import logoYayaco from "../assets/logo-yayaco.svg";

interface InfoModalProps {
  open: boolean;
  onClose: () => void;
}

export function InfoModal({ open, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-light-on-surface/50 backdrop-blur-[2px] animate-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface rounded-t-2xl sm:rounded-2xl border border-light-outline-variant/80 p-6 flex flex-col gap-5 shadow-xl animate-sheet-up">
        <div className="sm:hidden -mt-2 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-light-outline-variant" aria-hidden="true" />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoYayaco} alt="Yayaco!" className="h-8 w-auto object-contain" />
            <h2 id="info-modal-title" className="sr-only">
              Horarios e información de Yayaco!
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar información"
            className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-sm text-light-on-surface-variant -mt-2">
          {SCHEDULE_INFO.tagline} — Cocina fresca de desayuno, brunch, bowls, jugos prensados en frío y café de especialidad.
        </p>

        <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-light-on-surface font-semibold text-sm">
            <Clock className="w-4 h-4 text-light-primary" aria-hidden="true" />
            <span>Horarios de atención</span>
          </div>
          <div className="flex flex-col gap-1 text-sm text-light-on-surface-variant pl-6 tabular-nums">
            <p>{SCHEDULE_INFO.weekdays}</p>
            <p>{SCHEDULE_INFO.sunday}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <a
            href="https://www.yayaco.mx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-sm font-medium text-light-primary hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{SCHEDULE_INFO.website}</span>
          </a>
          <a
            href="https://www.instagram.com/yayacomx/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-sm font-medium text-light-secondary hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
          >
            <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{SCHEDULE_INFO.instagram}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
