import { ChevronRight } from "lucide-react";
import type { MenuItem } from "../data/menuData";
import { SafeImage } from "./SafeImage";

interface DishCardProps {
  item: MenuItem;
  onSelect: () => void;
}

export function DishCard({ item, onSelect }: DishCardProps) {
  const hasExtras = Boolean((item.extras && item.extras.length > 0) || item.tip);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group w-full text-left rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/80 p-4 flex items-start justify-between gap-4 hover:bg-light-surface-container-low hover:border-light-outline transition-all duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface active:scale-[0.995]"
    >
      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-body text-base font-semibold text-light-on-surface leading-snug group-hover:text-light-primary transition-colors">
            {item.name}
          </h3>
          <span className="font-mono text-[15px] font-semibold text-light-primary tabular-nums shrink-0 tracking-tight">
            {item.price}
          </span>
        </div>

        <p className="font-body text-[13.5px] leading-relaxed text-light-on-surface-variant line-clamp-2 text-pretty">
          {item.desc}
        </p>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {hasExtras ? (
            <span className="text-xs font-medium text-light-secondary">Opciones</span>
          ) : (
            <span />
          )}
          <span className="ml-auto inline-flex items-center text-light-outline group-hover:text-light-primary group-hover:translate-x-0.5 transition-all shrink-0">
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {item.img && (
        <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0 border border-light-outline-variant/70 bg-light-surface-container">
          <SafeImage
            src={item.img}
            alt={item.name}
            fallbackLabel={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
          />
        </div>
      )}
    </button>
  );
}
