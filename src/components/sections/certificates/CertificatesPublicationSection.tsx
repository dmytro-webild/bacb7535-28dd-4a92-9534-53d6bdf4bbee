import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import {
  Trophy,
  Laptop,
  ShieldCheck,
  Medal,
  Award,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Layers,
  Sparkles,
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CertificateCategory = "all" | "sof" | "steam" | "debating" | "medals";

export interface AwardItem {
  id: string;
  title: string;
  type: "medal" | "certificate" | "shield";
  category: CertificateCategory;
  categoryLabel: string;
  issuer: string;
  year: string;
  imageSrc: string;
  imageAlt: string;
  badgeBg: string;
  icon: typeof Trophy;
}

const AWARDS_AND_CERTIFICATES: AwardItem[] = [
  {
    id: "sof-participation",
    title: "SOF Participation",
    type: "certificate",
    category: "sof",
    categoryLabel: "SOF Participation",
    issuer: "Gurukripa Public School & SOF",
    year: "2023",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060115498-fv2onwlt.png",
    imageAlt: "SOF Participation Certificate",
    badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
    icon: Trophy,
  },
  {
    id: "sports-steam-1",
    title: "Sports and AI Mechatronics in STEAM project",
    type: "certificate",
    category: "steam",
    categoryLabel: "Sports & STEAM",
    issuer: "RKCL & VMOU Kota",
    year: "2024",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060213881-2zdnhawn.png?_wi=2",
    imageAlt: "Sports and AI Mechatronics in STEAM project photograph",
    badgeBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30",
    icon: Laptop,
  },
  {
    id: "sports-steam-2",
    title: "Sports and AI Mechatronics in STEAM project",
    type: "medal",
    category: "steam",
    categoryLabel: "Sports & STEAM",
    issuer: "Gurukripa Public School",
    year: "2024",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060222474-2tumr9aj.png",
    imageAlt: "Sports and AI Mechatronics in STEAM project medal photograph",
    badgeBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30",
    icon: Medal,
  },
  {
    id: "anchor-debater",
    title: "Anchor and Debater",
    type: "shield",
    category: "debating",
    categoryLabel: "Anchor & Debater",
    issuer: "Matrix High School & Gurukripa Public School",
    year: "2023 - 2025",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=1",
    imageAlt: "Anchor and Debater award shield photograph",
    badgeBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30",
    icon: ShieldCheck,
  },
  {
    id: "overall-excellence-medals",
    title: "Overall Excellence Medals",
    type: "medal",
    category: "medals",
    categoryLabel: "Excellence Medals",
    issuer: "Gurukripa Public School",
    year: "2025",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060246911-z35dvuf9.png",
    imageAlt: "Overall Excellence Medals photograph",
    badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    icon: Award,
  },
];

type CertificatesPublicationSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function CertificatesPublicationSection({
  heavyTitle = "ACHIEVEMENT MEDALS &",
  serifTitle = "Original Certificates",
  description,
  ariaLabel = "Achievement certificates and medals photograph gallery",
  className,
}: CertificatesPublicationSectionProps) {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CertificateCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredAwards = AWARDS_AND_CERTIFICATES.filter((award) => {
    if (activeTab === "all") return true;
    return award.category === activeTab;
  });

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredAwards.length);
  }, [selectedIndex, filteredAwards.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filteredAwards.length) % filteredAwards.length);
  }, [selectedIndex, filteredAwards.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  const selectedAward = selectedIndex !== null ? filteredAwards[selectedIndex] : null;

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      {/* Background subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-accent/5 via-transparent to-transparent opacity-60" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3.5 flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] shadow-sm"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Achievement Photograph Gallery</span>
          </motion.div>
          
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />

          {description && (
            <p className="mt-3.5 max-w-[34rem] text-pretty text-[length:var(--text-body)] text-muted-foreground">
              {description}
            </p>
          )}

          {/* Filter Categories Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 p-2 rounded-full bg-card/90 border border-border/70 backdrop-blur-md shadow-sm">
            {[
              { id: "all", label: "All Achievements", icon: Layers },
              { id: "sof", label: "SOF Participation", icon: Trophy },
              { id: "steam", label: "Sports & STEAM", icon: Laptop },
              { id: "debating", label: "Anchor & Debater", icon: ShieldCheck },
              { id: "medals", label: "Overall Excellence Medals", icon: Award },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as CertificateCategory);
                    setSelectedIndex(null);
                  }}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-[length:var(--text-label)] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md scale-[1.03]"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious, Elegant Grid Layout with Wide Breathing Room */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {filteredAwards.map((award, index) => {
            return (
              <motion.div
                key={award.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.19, 1, 0.22, 1] }}
                onClick={() => setSelectedIndex(index)}
                className="group relative flex flex-col rounded-[var(--radius-card)] bg-card border border-border/70 hover:border-accent/70 shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-300 cursor-pointer hover:-translate-y-1.5"
              >
                {/* Image Display Frame with Subtle Backdrop Blur */}
                <div className="relative aspect-[4/3] w-full bg-neutral-950/90 overflow-hidden flex items-center justify-center p-3">
                  {/* Subtle Glow Canvas */}
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-25 blur-2xl scale-125 transition-transform duration-700 group-hover:scale-150"
                    style={{ backgroundImage: `url(${award.imageSrc})` }}
                  />

                  {/* Clean Fitted Photograph */}
                  <Media
                    src={award.imageSrc}
                    alt={award.imageAlt}
                    className="relative z-10 max-h-full max-w-full object-contain rounded shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Year Tag */}
                  <div className="absolute top-3.5 right-3.5 z-20">
                    <span className="px-3 py-1 rounded-full bg-black/75 border border-white/20 text-white font-mono text-[length:var(--text-label)] backdrop-blur-md shadow-md">
                      {award.year}
                    </span>
                  </div>

                  {/* Category Pill Tag */}
                  <div className="absolute top-3.5 left-3.5 z-20">
                    <span className={cn("px-3 py-1 rounded-full text-[length:var(--text-label)] font-bold uppercase tracking-wider border backdrop-blur-md shadow-md", award.badgeBg)}>
                      {award.categoryLabel}
                    </span>
                  </div>

                  {/* Interactive Enlarge Action Overlay */}
                  <div className="absolute inset-0 z-20 bg-black/45 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-[length:var(--text-label)] uppercase tracking-wider shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Maximize2 className="w-4 h-4" />
                      <span>View Photograph</span>
                    </div>
                  </div>
                </div>

                {/* Minimal Header Box - Absolutely NO text descriptions under pictures */}
                <div className="p-5 bg-card flex items-center justify-between border-t border-border/40">
                  <div className="min-w-0 pr-3">
                    <h3 className="font-sans text-[length:var(--text-body)] font-extrabold text-foreground leading-tight truncate group-hover:text-accent transition-colors">
                      {award.title}
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground truncate mt-1">
                      {award.issuer}
                    </p>
                  </div>
                  <div className="shrink-0 p-2.5 rounded-full bg-muted/80 text-muted-foreground group-hover:bg-accent/20 group-hover:text-accent transition-colors shadow-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Classy Lightbox Lightbox Modal for Original Photographs */}
        <AnimatePresence>
          {selectedAward && selectedIndex !== null && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/92 backdrop-blur-lg"
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 15 }}
                transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
              >
                {/* Modal Top Header */}
                <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/80 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-accent/20 text-accent font-mono text-[length:var(--text-label)] font-bold">
                      {selectedIndex + 1} / {filteredAwards.length}
                    </span>
                    <div>
                      <h2 className="text-white font-sans text-[length:var(--text-body-lg)] font-bold truncate max-w-md">
                        {selectedAward.title}
                      </h2>
                      <p className="text-neutral-400 text-[length:var(--text-small)] truncate">
                        {selectedAward.issuer} · {selectedAward.year}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedIndex(null)}
                    className="p-2.5 rounded-full bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors cursor-pointer"
                    aria-label="Close photo viewer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Main Image Display Area */}
                <div className="relative flex-1 bg-black flex items-center justify-center min-h-[50vh] p-4 md:p-8 overflow-hidden">
                  <Media
                    src={selectedAward.imageSrc}
                    alt={selectedAward.imageAlt}
                    className="max-h-[72vh] max-w-full object-contain rounded-lg shadow-2xl"
                  />

                  {/* Left Prev Button */}
                  {filteredAwards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrev();
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-black/70 text-white/90 hover:bg-accent hover:text-accent-foreground border border-white/10 backdrop-blur-md transition-all cursor-pointer shadow-xl"
                      aria-label="Previous photograph"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                  )}

                  {/* Right Next Button */}
                  {filteredAwards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNext();
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-black/70 text-white/90 hover:bg-accent hover:text-accent-foreground border border-white/10 backdrop-blur-md transition-all cursor-pointer shadow-xl"
                      aria-label="Next photograph"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-3.5 bg-neutral-900/90 border-t border-neutral-800 flex items-center justify-between text-neutral-400 text-[length:var(--text-small)]">
                  <span className="font-medium text-neutral-300">Amit Kilaniya · Official Achievement Photograph</span>
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-neutral-400">
                    Use Arrow Keys or Esc
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
