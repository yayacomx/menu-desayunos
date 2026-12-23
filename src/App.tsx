import { useMemo, useRef, useState } from "react";
import { CalendarCheck, Clock, Search, ShoppingBag, Star, UtensilsCrossed, X } from "lucide-react";
import logoYayaco from "./assets/logo-yayaco.svg";
import {
  ACTION_LINKS,
  type CategoryKey,
  HERO_IMAGE,
  MENU_DATA,
  type MenuItem,
  SCHEDULE_INFO,
} from "./data/menuData";
import { DishCard } from "./components/DishCard";
import { DishDetailModal } from "./components/DishDetailModal";
import { InfoModal } from "./components/InfoModal";
import { SafeImage } from "./components/SafeImage";

const CATEGORY_ORDER: CategoryKey[] = ["entradas", "platillos", "bebidas"];

interface SelectedDish {
  item: MenuItem;
  categoryLabel: string;
  sectionTitle: string;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("platillos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<SelectedDish | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const menuTopRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<CategoryKey, HTMLButtonElement | null>>({
    entradas: null,
    platillos: null,
    bebidas: null,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const filteredSections = useMemo(() => {
    const categoriesToSearch = isSearching ? CATEGORY_ORDER : [activeCategory];
    const groups: Array<{
      catKey: CategoryKey;
      catLabel: string;
      id: string;
      title: string;
      note?: string;
      items: MenuItem[];
    }> = [];

    for (const catKey of categoriesToSearch) {
      const cat = MENU_DATA[catKey];
      for (const sec of cat.sections) {
        const matchedItems = sec.items.filter((item) => {
          return (
            !isSearching ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.desc.toLowerCase().includes(normalizedQuery) ||
            sec.title.toLowerCase().includes(normalizedQuery) ||
            (item.extras && item.extras.some((ex) => ex.toLowerCase().includes(normalizedQuery)))
          );
        });

        if (matchedItems.length > 0) {
          groups.push({
            catKey,
            catLabel: cat.label,
            id: sec.id,
            title: sec.title,
            note: sec.note,
            items: matchedItems,
          });
        }
      }
    }

    return groups;
  }, [activeCategory, isSearching, normalizedQuery]);

  const totalMatched = useMemo(
    () => filteredSections.reduce((sum, sec) => sum + sec.items.length, 0),
    [filteredSections]
  );

  const handleCategorySelect = (cat: CategoryKey, scrollToFeed = false) => {
    setActiveCategory(cat);
    if (isSearching) {
      setSearchQuery("");
    }
    if (scrollToFeed && menuTopRef.current) {
      menuTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentKey: CategoryKey) => {
    const idx = CATEGORY_ORDER.indexOf(currentKey);
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % CATEGORY_ORDER.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + CATEGORY_ORDER.length) % CATEGORY_ORDER.length;
    if (nextIdx >= 0) {
      e.preventDefault();
      const nextKey = CATEGORY_ORDER[nextIdx];
      handleCategorySelect(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  const handleResetSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      {/* Top Bar */}
      <header className="w-full border-b border-light-outline-variant/60 bg-light-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleResetSearch();
              setActiveCategory("platillos");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
            aria-label="Yayaco! inicio"
          >
            <img src={logoYayaco} alt="Yayaco!" className="h-9 sm:h-10 w-auto object-contain" />
          </a>

          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
            {CATEGORY_ORDER.map((catKey) => {
              const isActive = !isSearching && activeCategory === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => handleCategorySelect(catKey, true)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded ${
                    isActive
                      ? "text-light-primary"
                      : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  {MENU_DATA[catKey].shortLabel}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-light-primary"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            aria-label="Horarios e información"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant text-sm font-medium text-light-on-surface hover:bg-light-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span>Horarios</span>
          </button>
        </div>
      </header>

      {/* Editorial Hero Banner */}
      <section
        id="inicio"
        className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-5 sm:pt-7 sm:pb-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-light-outline-variant/80 bg-light-surface-container-lowest items-stretch">
          {/* Text + Action Buttons */}
          <div className="order-2 lg:order-1 lg:col-span-5 p-5 sm:p-7 lg:p-9 flex flex-col justify-center gap-3.5">
            <span className="font-body text-xs sm:text-sm font-medium text-light-secondary">
              {SCHEDULE_INFO.tagline}
            </span>
            <h1 className="font-headline text-[30px] sm:text-4xl lg:text-[42px] leading-[1.12] text-light-on-surface text-balance">
              Menú Yayaco!
            </h1>
            <p className="hidden sm:block font-body text-[15px] leading-relaxed text-light-on-surface-variant max-w-md text-pretty">
              Desayunos y brunch preparados al momento con ingredientes frescos, bowls nutritivos, pan artesanal, café y jugos prensados en frío.
            </p>

            {/* Primary & Secondary Action Links from Updated Design */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={ACTION_LINKS.reservar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-light-primary text-light-on-primary border border-light-primary text-xs sm:text-[13px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reservar</span>
              </a>
              <a
                href={ACTION_LINKS.pedir}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface text-xs sm:text-[13px] font-medium hover:bg-light-surface-container-high transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
                <span>Pedir en línea</span>
              </a>
              <a
                href={ACTION_LINKS.resena}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface text-xs sm:text-[13px] font-medium hover:bg-light-surface-container-high transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <Star className="w-3.5 h-3.5 text-light-secondary shrink-0" aria-hidden="true" />
                <span>Reseña en Google</span>
              </a>
            </div>
          </div>

          {/* Photo Column */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative h-48 sm:h-64 lg:h-auto lg:min-h-[300px] bg-light-surface-container">
            <SafeImage
              src={HERO_IMAGE}
              alt="Mesa de desayuno y brunch en Yayaco!"
              fallbackLabel="Mesa de desayuno y brunch en Yayaco!"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Scroll Anchor for Nav */}
      <div ref={menuTopRef} className="scroll-mt-2" />

      {/* Sticky Toolbar: Compact Search + Category Tabs (Dietary filter row removed per updated design) */}
      <div className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant/75">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col gap-2.5">
          <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
            {/* Search Input */}
            <div className="relative flex items-center flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar platillo, ingrediente o bebida..."
                aria-label="Buscar en el menú"
                className="w-full min-h-[42px] pl-10 pr-10 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-body text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetSearch}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2 w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Primary Category Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Categorías del menú"
              className="grid grid-cols-3 gap-1 p-1 rounded-full bg-light-surface-container-high border border-light-outline-variant/80 md:w-[340px] shrink-0"
            >
              {CATEGORY_ORDER.map((catKey) => {
                const isSelected = activeCategory === catKey && !isSearching;
                return (
                  <button
                    key={catKey}
                    ref={(el) => {
                      tabRefs.current[catKey] = el;
                    }}
                    role="tab"
                    id={`tab-${catKey}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected || (isSearching && catKey === activeCategory) ? 0 : -1}
                    type="button"
                    onClick={() => handleCategorySelect(catKey)}
                    onKeyDown={(e) => handleTabKeyDown(e, catKey)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isSelected
                        ? "bg-light-primary text-light-on-primary shadow-sm"
                        : "text-light-on-surface-variant hover:text-light-on-surface"
                    }`}
                  >
                    {MENU_DATA[catKey].shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 flex-1 flex flex-col gap-8">
        {/* Sub-section Quick Jump Links */}
        {!isSearching && filteredSections.length > 1 && (
          <nav
            aria-label="Secciones de la categoría"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {filteredSections.map((sec) => (
              <a
                key={sec.id}
                href={`#sec-${sec.id}`}
                className="shrink-0 px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/80 text-xs font-medium text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-high whitespace-nowrap transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </nav>
        )}

        {/* Search context header */}
        {isSearching && totalMatched > 0 && (
          <div className="flex items-baseline justify-between gap-4 border-b border-light-outline-variant/60 pb-3">
            <p className="font-body text-sm text-light-on-surface-variant">
              {totalMatched} {totalMatched === 1 ? "resultado" : "resultados"} para{" "}
              <span className="font-semibold text-light-on-surface">“{searchQuery.trim()}”</span> en todo el menú
            </p>
            <button
              type="button"
              onClick={handleResetSearch}
              className="text-xs font-medium text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Limpiar
            </button>
          </div>
        )}

        {/* Menu Sections Feed */}
        {totalMatched > 0 ? (
          <div className="flex flex-col gap-10">
            {filteredSections.map((sec) => (
              <section
                key={`${sec.catKey}-${sec.id}`}
                id={`sec-${sec.id}`}
                className="scroll-mt-32 flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5 pb-2 border-b border-light-outline-variant/60">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-headline text-2xl sm:text-[28px] leading-tight text-light-on-surface">
                      {sec.title}
                    </h2>
                    {isSearching && (
                      <span className="text-xs font-medium text-light-secondary shrink-0">
                        {sec.catLabel}
                      </span>
                    )}
                  </div>
                  {sec.note && (
                    <p className="font-body text-[13.5px] leading-relaxed text-light-on-surface-variant max-w-3xl text-pretty">
                      {sec.note}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
                  {sec.items.map((item) => (
                    <DishCard
                      key={`${sec.catKey}-${sec.id}-${item.name}`}
                      item={item}
                      onSelect={() =>
                        setSelectedDish({
                          item,
                          categoryLabel: sec.catLabel,
                          sectionTitle: sec.title,
                        })
                      }
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-16 px-4 flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-light-on-surface-variant" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1.5 max-w-sm">
              <h2 className="font-headline text-2xl text-light-on-surface">
                No encontramos platillos con ese filtro
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant text-pretty">
                Prueba con otro ingrediente o limpia la búsqueda para ver todo el menú.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetSearch}
              className="px-6 py-2.5 min-h-[42px] rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Ver todo el menú
            </button>
          </div>
        )}
      </main>

      {/* Footer with Action Links from Updated Design */}
      <footer className="mt-auto border-t border-light-outline-variant/75 bg-light-surface-container-low/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center text-center gap-2.5">
          <p className="font-body text-sm font-semibold text-light-on-surface">
            Yayaco! · {SCHEDULE_INFO.tagline}
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant tabular-nums">
            {SCHEDULE_INFO.summary}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-[13px] font-medium">
            <a
              href={ACTION_LINKS.reservar}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-primary hover:underline whitespace-nowrap"
            >
              Reservar mesa
            </a>
            <a
              href={ACTION_LINKS.pedir}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-primary hover:underline whitespace-nowrap"
            >
              Pedir en línea
            </a>
            <a
              href={ACTION_LINKS.resena}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-secondary hover:underline whitespace-nowrap"
            >
              Dejar reseña en Google
            </a>
          </div>
          <p className="text-xs text-light-on-surface-variant pt-0.5">
            <a
              href="https://www.yayaco.mx"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {SCHEDULE_INFO.website}
            </a>
            <span className="mx-1.5 text-light-outline-variant" aria-hidden="true">
              ·
            </span>
            <a
              href="https://www.instagram.com/yayacomx/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {SCHEDULE_INFO.instagram}
            </a>
          </p>
        </div>
      </footer>

      {/* Modals */}
      <DishDetailModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
      <InfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  );
}
