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
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CertificateCategory = "all" | "medals" | "sports" | "it" | "leadership";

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
    id: "medal-football-gold",
    title: "Football Championship Gold Medal & Certificate",
    type: "medal",
    category: "medals",
    categoryLabel: "SOF (NSO & ISSO) Participation",
    issuer: "Gurukripa Public School",
    year: "2023",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060115498-fv2onwlt.png",
    imageAlt: "Original photograph of Football Gold Medal and Award Certificate",
    badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
    icon: Trophy,
  },
  {
    id: "cert-rscit-state",
    title: "RS-CIT State IT Literacy Certificate",
    type: "certificate",
    category: "it",
    categoryLabel: "State IT Credential",
    issuer: "RKCL & VMOU Kota",
    year: "2024",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060213881-2zdnhawn.png?_wi=2",
    imageAlt: "Original photograph scan of RS-CIT Official IT Literacy Certificate",
    badgeBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30",
    icon: Laptop,
  },
  {
    id: "medal-athletics-track",
    title: "Track Athletics Championship Medal & Certificate",
    type: "medal",
    category: "sports",
    categoryLabel: "Athletics Medal",
    issuer: "Gurukripa Public School",
    year: "2024",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060222474-2tumr9aj.png",
    imageAlt: "Original photograph of Track Athletics Medal and Certificate",
    badgeBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30",
    icon: Medal,
  },
  {
    id: "shield-class-monitor",
    title: "Class Monitor Leadership Shield & Certificate",
    type: "shield",
    category: "leadership",
    categoryLabel: "Leadership Shield",
    issuer: "Matrix High School & Gurukripa Public School",
    year: "2023 - 2025",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=1",
    imageAlt: "Original photograph of Class Monitor Leadership Award Shield and Certificate",
    badgeBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30",
    icon: ShieldCheck,
  },
  {
    id: "cert-sports-it-combined",
    title: "Dual Excellence Sports & IT Certificate",
    type: "certificate",
    category: "sports",
    categoryLabel: "Sports & IT Merit",
    issuer: "Gurukripa Public School",
    year: "2025",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060246911-z35dvuf9.png",
    imageAlt: "Original photograph of Sports and IT Dual Commendation Certificate",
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
    if (activeTab === "medals") return award.type === "medal" || award.category === "medals";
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
      {/* Background subtle glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-accent/5 via-transparent to-transparent opacity-60" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        {/* Header */}
        <div className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">
            <Camera className="w-3.5 h-3.5" />
            <span>Achievement Photograph Gallery</span>
          </div>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-3 max-w-[32rem] text-pretty text-[length:var(--text-body)] text-muted-foreground">
              {description}
            </p>
          )}

          {/* Minimal Category Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-card/80 border border-border/60 backdrop-blur-md">
            {[
              { id: "all", label: "All Photos", icon: Layers },
              { id: "medals", label: "Medals & Trophies", icon: Trophy },
              { id: "sports", label: "Sports", icon: Medal },
              { id: "it", label: "RS-CIT IT", icon: Laptop },
              { id: "leadership", label: "Leadership", icon: ShieldCheck },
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
                    "flex items-center gap-1.5 px-4 py-2 rounded-full text-[length:var(--text-label)] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-accent text-accent-foreground shadow-sm scale-105"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                  )}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Elegant Dedicated Photograph Boxes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[clamp(1.25rem,2.5vw,2rem)]">
          {filteredAwards.map((award, index) => {
            return (
              <motion.div
                key={award.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.19, 1, 0.22, 1] }}
                onClick={() => setSelectedIndex(index)}
                className="group relative flex flex-col rounded-[var(--radius-card)] bg-card border border-border/60 hover:border-accent/60 shadow-md hover:shadow-2xl overflow-hidden transition-all duration-300 cursor-pointer"
              >
                {/* Dedicated Image Container Box - Perfect Image Fit */}
                <div className="relative aspect-[4/3] w-full bg-neutral-950/80 overflow-hidden flex items-center justify-center p-2">
                  {/* Subtle Blurred Background Canvas for Aesthetic Framing */}
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-125 transition-transform duration-700 group-hover:scale-150"
                    style={{ backgroundImage: `url(${award.imageSrc})` }}
                  />

                  {/* Original High-Res Uploaded Photograph */}
                  <Media
                    src={award.imageSrc}
                    alt={award.imageAlt}
                    className="relative z-10 max-h-full max-w-full object-contain rounded transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Top Year Pill Tag */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="px-2.5 py-1 rounded-full bg-black/70 border border-white/20 text-white font-mono text-[length:var(--text-label)] backdrop-blur-md shadow-sm">
                      {award.year}
                    </span>
                  </div>

                  {/* Top Category Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className={cn("px-2.5 py-1 rounded-full text-[length:var(--text-label)] font-bold uppercase tracking-wider border backdrop-blur-md shadow-sm", award.badgeBg)}>
                      {award.categoryLabel}
                    </span>
                  </div>

                  {/* Glass Overlay with Enlarge Action on Hover */}
                  <div className="absolute inset-0 z-20 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent text-accent-foreground font-semibold text-[length:var(--text-label)] uppercase tracking-wider shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Maximize2 className="w-4 h-4" />
                      <span>View Photograph</span>
                    </div>
                  </div>
                </div>

                {/* Minimalist Header Box - NO Paragraph Descriptions */}
                <div className="p-4 bg-card/90 flex items-center justify-between border-t border-border/30">
                  <div className="min-w-0 pr-2">
                    <h3 className="font-sans text-[length:var(--text-body)] font-bold text-foreground truncate group-hover:text-accent transition-colors">
                      {award.title}
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground truncate mt-0.5">
                      {award.issuer}
                    </p>
                  </div>
                  <div className="shrink-0 p-2 rounded-full bg-muted/60 text-muted-foreground group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Elegant Classy Lightbox Photograph Modal */}
        <AnimatePresence>
          {selectedAward && selectedIndex !== null && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
              >
                {/* Modal Top Bar */}
                <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/60 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded bg-accent/20 text-accent font-mono text-[length:var(--text-label)] font-semibold">
                      {selectedIndex + 1} / {filteredAwards.length}
                    </span>
                    <div>
                      <h2 className="text-white font-sans text-[length:var(--text-body)] font-bold truncate max-w-md">
                        {selectedAward.title}
                      </h2>
                      <p className="text-neutral-400 text-[length:var(--text-small)] truncate">
                        {selectedAward.issuer} · {selectedAward.year}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedIndex(null)}
                    className="p-2 rounded-full bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors cursor-pointer"
                    aria-label="Close photo viewer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Main Full-Size Photograph Showcase Area */}
                <div className="relative flex-1 bg-black flex items-center justify-center min-h-[50vh] p-4 md:p-6 overflow-hidden">
                  <Media
                    src={selectedAward.imageSrc}
                    alt={selectedAward.imageAlt}
                    className="max-h-[70vh] max-w-full object-contain rounded-lg shadow-2xl"
                  />

                  {/* Previous Photo Button */}
                  {filteredAwards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrev();
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white/90 hover:bg-accent hover:text-accent-foreground border border-white/10 backdrop-blur-md transition-all cursor-pointer shadow-lg"
                      aria-label="Previous photograph"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                  )}

                  {/* Next Photo Button */}
                  {filteredAwards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNext();
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white/90 hover:bg-accent hover:text-accent-foreground border border-white/10 backdrop-blur-md transition-all cursor-pointer shadow-lg"
                      aria-label="Next photograph"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-3.5 bg-neutral-900/80 border-t border-neutral-800 flex items-center justify-between text-neutral-400 text-[length:var(--text-small)]">
                  <span>Amit Kilaniya · Official Achievement Photograph</span>
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-neutral-400">
                    Press Esc or click outside to close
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
