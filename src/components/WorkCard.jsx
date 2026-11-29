import React from "react";
import PropTypes from "prop-types";
import useEmblaCarousel from "embla-carousel-react";
import Picture from "./Picture";
import { ChevronLeft, ChevronRight } from "./Icons";

const WorkCard = ({ tag, title, images, index = 0 }) => {
  const safeImages = Array.isArray(images) ? images : [];
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [imageLoaded, setImageLoaded] = React.useState({});
  const hasImages = safeImages.length > 0;
  const canNavigate = safeImages.length > 1;

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = React.useCallback((i) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);

  const onSelect = React.useCallback((api) => setSelectedIndex(api.selectedScrollSnap()), []);

  React.useEffect(() => {
    if (!emblaApi) return undefined;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const handleImageLoad = (i) => setImageLoaded((prev) => ({ ...prev, [i]: true }));

  const navBtn =
    "grid place-items-center h-10 w-10 rounded-[4px] bg-white/90 text-slate-900 shadow-lg backdrop-blur transition-all duration-300 hover:bg-white hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <article className="group card overflow-hidden h-full flex flex-col transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] hover:border-line-strong">
      {/* Carousel */}
      <div className="relative overflow-hidden bg-surface-2" aria-roledescription="carousel" aria-label={title}>
        {hasImages ? (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {safeImages.map((img, i) => (
                <div
                  className="relative min-w-0 flex-[0_0_100%] aspect-[4/3]"
                  key={img.src}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${safeImages.length}`}
                >
                  <div
                    className="absolute inset-0 bg-surface-2 animate-pulse transition-opacity duration-500"
                    style={{ opacity: imageLoaded[i] ? 0 : 1 }}
                  />
                  <Picture
                    src={img.src}
                    alt={img.alt}
                    className="absolute inset-0"
                    imgClassName="h-full w-full object-cover select-none transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    draggable={false}
                    onLoad={() => handleImageLoad(i)}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="aspect-[4/3] w-full grid place-items-center text-xs text-muted">No photos yet</div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

        {/* Tag */}
        <span className="absolute left-4 top-4 rounded-[3px] bg-white/95 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-slate-900 shadow">
          {tag}
        </span>

        {/* Controls */}
        {canNavigate && (
          <>
            <div className="absolute right-4 top-4 flex gap-2 opacity-100 lg:opacity-0 lg:translate-y-1 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-focus-within:opacity-100 lg:group-focus-within:translate-y-0 transition-all duration-300">
              <button type="button" onClick={scrollPrev} aria-label="Previous photo" className={navBtn}>
                <ChevronLeft />
              </button>
              <button type="button" onClick={scrollNext} aria-label="Next photo" className={navBtn}>
                <ChevronRight />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
              {safeImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollTo(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === selectedIndex ? "true" : undefined}
                  className={`h-1 rounded-full transition-all duration-500 ${i === selectedIndex ? "w-7 bg-white" : "w-3 bg-white/50 hover:bg-white/80"}`}
                />
              ))}
            </div>
            <span className="absolute bottom-3 right-4 text-[0.7rem] font-semibold tabular-nums text-white/90">
              {selectedIndex + 1} / {safeImages.length}
            </span>
          </>
        )}
      </div>

      {/* Body */}
      <div className="flex items-start justify-between gap-4 p-6">
        <h3 className="font-display text-xl font-bold tracking-tight text-fg">{title}</h3>
        <span className="font-display text-sm font-bold tabular-nums text-muted/70">{String(index + 1).padStart(2, "0")}</span>
      </div>
    </article>
  );
};

WorkCard.propTypes = {
  tag: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  images: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
    })
  ).isRequired,
  index: PropTypes.number,
};

export default WorkCard;
