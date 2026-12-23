import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = "", fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant text-light-on-surface-variant ${className}`}
      >
        <UtensilsCrossed className="w-5 h-5 text-light-primary/60" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-[11px] font-medium px-2 text-center leading-tight line-clamp-2">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
