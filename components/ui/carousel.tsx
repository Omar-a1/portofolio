"use client";

import * as React from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
  dir?: "ltr" | "rtl";
}

interface CarouselContextValue {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  opts?: CarouselOptions;
  orientation: "horizontal" | "vertical";
  dir: "ltr" | "rtl";
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  scrollSnaps: number[];
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

export function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

export function toArabicNumerals(num: number): string {
  const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return num
    .toString()
    .split("")
    .map((digit) => arabicNumerals[parseInt(digit, 10)] ?? digit)
    .join("");
}

export function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className = "",
  dir = "rtl",
  children,
  ...props
}: CarouselProps) {
  const mergedOpts = React.useMemo<CarouselOptions>(
    () => ({
      direction: dir,
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    }),
    [dir, opts, orientation]
  );

  const [carouselRef, api] = useEmblaCarousel(mergedOpts, plugins);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([]);

  const onSelect = React.useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const scrollTo = React.useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api]
  );

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (orientation !== "horizontal") return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (dir === "rtl") scrollNext();
        else scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        if (dir === "rtl") scrollPrev();
        else scrollNext();
      }
    },
    [dir, orientation, scrollNext, scrollPrev]
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    const handleReInit = (emblaApi: CarouselApi) => {
      if (!emblaApi) return;
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect(emblaApi);
    };
    handleReInit(api);
    api.on("reInit", handleReInit);
    api.on("select", onSelect);

    return () => {
      api.off("reInit", handleReInit);
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        opts: mergedOpts,
        orientation,
        dir,
        scrollPrev,
        scrollNext,
        scrollTo,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
      }}
    >
      <div
        dir={dir}
        onKeyDownCapture={handleKeyDown}
        className={`carousel-root ${className}`.trim()}
        role="region"
        aria-roledescription="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { carouselRef } = useCarousel();

  return (
    <div ref={carouselRef} className="carousel-viewport">
      <div className={`carousel-track ${className}`.trim()} {...props} />
    </div>
  );
}

export function CarouselItem({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={`carousel-slide ${className}`.trim()}
      {...props}
    />
  );
}

export function CarouselPrevious({
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { dir, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <button
      type="button"
      className={`carousel-nav-btn ${className}`.trim()}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="المشروع السابق"
      {...props}
    >
      {dir === "rtl" ? (
        <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
      ) : (
        <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
      )}
    </button>
  );
}

export function CarouselNext({
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { dir, scrollNext, canScrollNext } = useCarousel();

  return (
    <button
      type="button"
      className={`carousel-nav-btn ${className}`.trim()}
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="المشروع التالي"
      {...props}
    >
      {dir === "rtl" ? (
        <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
      ) : (
        <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
      )}
    </button>
  );
}

export function CarouselIndicators({
  className = "",
  useArabicNumbers = true,
}: {
  className?: string;
  useArabicNumbers?: boolean;
}) {
  const { scrollSnaps, selectedIndex, scrollTo } = useCarousel();

  if (scrollSnaps.length <= 1) return null;

  const formatNum = (n: number) =>
    useArabicNumbers ? toArabicNumerals(n) : n.toString();

  return (
    <div className={`carousel-indicators ${className}`.trim()}>
      <div className="carousel-dots" role="tablist" aria-label="شرائح المشاريع">
        {scrollSnaps.map((_, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`الانتقال إلى الشريحة ${index + 1}`}
              onClick={() => scrollTo(index)}
              className={`carousel-dot ${isActive ? "active" : ""}`}
            />
          );
        })}
      </div>
      <span className="carousel-counter" aria-live="polite">
        <span className="carousel-counter-current">
          {formatNum(selectedIndex + 1)}
        </span>
        <span className="carousel-counter-sep">/</span>
        <span className="carousel-counter-total">
          {formatNum(scrollSnaps.length)}
        </span>
      </span>
    </div>
  );
}
