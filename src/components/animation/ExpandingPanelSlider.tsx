"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";

const EASE = [0.65, 0, 0.35, 1] as const;
const DURATION = 0.65;
const GAP = 12;
const ACTIVE_SIZE = 0.58;
const INTRO_EASE = [0.16, 1, 0.3, 1] as const;

export interface ExpandingPanelItem {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  href?: string;
}

export interface ExpandingPanelSliderProps {
  items?: ExpandingPanelItem[];
  intro?: boolean;
  shade?: "blur" | "gradient";
  panelsClassName?: string;
  onActiveChange?: (index: number) => void;
}

const DEFAULT_ITEMS: ExpandingPanelItem[] = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=2",
    title: "Amit Kilaniya",
    description: "Author, Debater & Class 11 Arts Student — Matrix High School",
    imageAlt: "Portrait of Amit Kilaniya",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg",
    title: "Public Speaking & Anchoring",
    description: "SST Academic Debater & Stage Anchor Recognition",
    imageAlt: "Amit Kilaniya receiving anchor and debater award",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/blank-book-wooden-table_1232-1016.jpg",
    title: "Beneath the Breath of Earth",
    description: "Published Book on Environmental Conservation & Nature",
    imageAlt: "Blank book on a wooden table",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060222474-2tumr9aj.png",
    title: "Sports Excellence & Medals",
    description: "Athletic Discipline, Teamwork & Honor Medals",
    imageAlt: "Sports excellence medal photograph",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796667342557-uzbcmlka.jpg",
    title: "Brotherhood & Friendship",
    description: "Cherished bond with brother Chaitanya Jaat",
    imageAlt: "Chaitanya Jaat photograph",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/books-arrangement-top-view_23-2148898288.jpg",
    title: "Statue of Unity Literature",
    description: "Upcoming Book Celebrating Sardar Patel & National Heritage",
    imageAlt: "statue of unity monument national pride sunset india",
  },
];

export default function ExpandingPanelSlider({
  items = DEFAULT_ITEMS,
  intro = true,
  shade = "gradient",
  panelsClassName = "h-[460px] sm:h-[520px] md:h-[560px] lg:h-[600px]",
  onActiveChange,
}: ExpandingPanelSliderProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const isInView = useInView(viewportRef, { once: true, margin: "0px 0px -20% 0px" });
  const reduceMotion = useReducedMotion() || !intro;
  const isShown = isInView || !!reduceMotion;
  const count = items.length;

  useEffect(() => onActiveChange?.(activeIndex), [activeIndex, onActiveChange]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => setSize({ width: viewport.offsetWidth, height: viewport.offsetHeight }));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + count) % count);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % count);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [count]);

  const isVertical = size.width > 0 && size.width < 768;
  const length = isVertical ? size.height : size.width;
  const slideSize = length * ACTIVE_SIZE;
  const narrowSize = Math.max(0, (length - slideSize - (count - 1) * GAP) / Math.max(1, count - 1));

  let start = 0;
  const slots = items.map((_, index) => {
    const slotSize = index === activeIndex ? slideSize : narrowSize;
    const slot = { offset: start + slotSize / 2 - slideSize / 2, clip: (slideSize - slotSize) / 2 };
    start += slotSize + GAP;
    return slot;
  });

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Expanding photo gallery" className="relative w-full">
      <div ref={viewportRef} className={`relative w-full overflow-hidden ${panelsClassName}`}>
        {size.width > 0 &&
          items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <motion.div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                onClick={() => setActiveIndex(index)}
                initial={false}
                animate={
                  isVertical
                    ? { x: 0, y: slots[index].offset, clipPath: `inset(${slots[index].clip}px 0px round var(--radius-card))` }
                    : { x: slots[index].offset, y: 0, clipPath: `inset(0px ${slots[index].clip}px round var(--radius-card))` }
                }
                transition={{ duration: DURATION, ease: EASE }}
                style={{ width: isVertical ? "100%" : slideSize, height: isVertical ? slideSize : "100%", zIndex: isActive ? 10 : 5 }}
                className="absolute top-0 left-0 overflow-hidden select-none cursor-pointer will-change-transform border border-border/50 shadow-md bg-card"
              >
                <motion.div
                  initial={reduceMotion ? false : { y: "100%" }}
                  animate={isShown ? { y: "0%" } : undefined}
                  transition={{ duration: 1.2, ease: INTRO_EASE, delay: index * 0.1 }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <motion.div
                    initial={reduceMotion ? false : { scale: 1.3 }}
                    animate={isShown ? { scale: 1 } : undefined}
                    transition={{ duration: 1.6, ease: INTRO_EASE, delay: index * 0.1 }}
                    className="absolute inset-0"
                  >
                    <MotionMedia
                      src={item.videoSrc || item.imageSrc}
                      alt={item.imageAlt ?? item.title}
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </motion.div>

                  <div
                    className={`absolute -inset-x-px -bottom-px h-1/2 ${
                      shade === "blur"
                        ? "backdrop-blur-md mask-[linear-gradient(to_bottom,transparent,black_70%)]"
                        : "bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 md:p-7 xl:p-8">
                    <motion.div
                      initial={false}
                      animate={{ opacity: isActive && isShown ? 1 : 0, y: isActive && isShown ? "0em" : "0.5em" }}
                      transition={{ duration: 0.35, ease: [0.645, 0.045, 0.355, 1], delay: isActive ? 0.3 : 0 }}
                      className="flex flex-col gap-1.5 text-white"
                    >
                      <h3 className="text-[length:var(--text-h3)] font-sans font-bold leading-tight tracking-tight text-white drop-shadow-sm">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="max-w-xl text-[length:var(--text-body)] font-body leading-snug text-white/90 text-balance drop-shadow-xs">
                          {item.description}
                        </p>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
      </div>

      <motion.nav
        aria-label="Slider navigation"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={isShown ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease: INTRO_EASE, delay: count * 0.1 + 0.2 }}
        className="flex items-center justify-center gap-4 mt-8"
      >
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setActiveIndex((index) => (index - 1 + count) % count)}
          className="flex items-center justify-center size-10 p-0 cursor-pointer rounded-[var(--radius-button)] btn-primary bg-primary text-primary-foreground hover:opacity-95 transition-opacity shadow-xs"
        >
          <ArrowLeft className="size-5 text-primary-foreground" strokeWidth={2} />
        </button>

        <div className="font-mono text-[length:var(--text-label)] font-bold tracking-widest text-foreground/80 px-2 tabular-nums">
          {`${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setActiveIndex((index) => (index + 1) % count)}
          className="flex items-center justify-center size-10 p-0 cursor-pointer rounded-[var(--radius-button)] btn-primary bg-primary text-primary-foreground hover:opacity-95 transition-opacity shadow-xs"
        >
          <ArrowRight className="size-5 text-primary-foreground" strokeWidth={2} />
        </button>
      </motion.nav>
    </div>
  );
}
