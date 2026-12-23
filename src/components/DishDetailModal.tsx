import { useEffect } from "react";
import { Lightbulb, X } from "lucide-react";
import type { MenuItem } from "../data/menuData";
import { SafeImage } from "./SafeImage";

interface DishDetailModalProps {
  dish: {
    item: MenuItem;
    categoryLabel: string;
    sectionTitle: string;
  } | null;
  onClose: () => void;
}

export function DishDetailModal({ dish, onClose }: DishDetailModalProps) {
  useEffect(() => {
    if (!dish) return;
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
  }, [dish, onClose]);

  if (!dish) return null;

  const { item, categoryLabel, sectionTitle } = dish;
  const extras = [...(item.extras || [])];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-light-on-surface/50 backdrop-blur-[2px] animate-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dish-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-light-surface rounded-t-2xl sm:rounded-2xl border border-light-outline-variant/80 overflow-hidden flex flex-col max-h-[88vh] shadow-xl animate-sheet-up">
        {/* Mobile grab bar */}
        {!item.img && (
          <div className="sm:hidden pt-2.5 flex justify-center">
            <div className="w-10 h-1 rounded-full bg-light-outline-variant" aria-hidden="true" />
          </div>
        )}

        {item.img && (
          <div className="relative w-full h-56 sm:h-64 bg-light-surface-container shrink-0">
            <SafeImage
              src={item.img}
              alt={item.name}
              fallbackLabel={item.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle"
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-light-surface/92 backdrop-blur-sm border border-light-outline-variant/70 text-light-on-surface hover:bg-light-surface flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="p-6 flex flex-col gap-4 overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-body text-xs font-medium text-light-secondary">
                {categoryLabel} · {sectionTitle}
              </span>
              <h2
                id="modal-dish-title"
                className="font-headline text-2xl sm:text-[26px] leading-tight text-light-on-surface text-balance"
              >
                {item.name}
              </h2>
            </div>

            {!item.img && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle"
                className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
            {item.desc}
          </p>

          {(extras.length > 0 || item.tip) && (
            <div className="flex flex-col gap-2.5 pt-4 border-t border-light-outline-variant/70">
              <span className="font-body text-xs font-semibold text-light-on-surface">
                Opciones y extras
              </span>

              {extras.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {extras.map((extra) => (
                    <li
                      key={extra}
                      className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 font-body text-sm text-light-on-surface"
                    >
                      {extra}
                    </li>
                  ))}
                </ul>
              )}

              {item.tip && (
                <div className="px-3.5 py-2.5 rounded-lg bg-light-secondary-container/45 border border-light-secondary/20 flex items-start gap-2.5 text-sm text-light-on-secondary-container">
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-light-secondary" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">Tip:</strong> {item.tip}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 mt-1 border-t border-light-outline-variant/70">
            <span className="font-body text-sm text-light-on-surface-variant">Precio</span>
            <span className="font-mono text-xl font-semibold text-light-primary tabular-nums">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
