import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import { BookOpen, Sparkles, ExternalLink, Clock } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type BooksSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function BooksSection({
  heavyTitle = "DISCOVER MY",
  serifTitle = "Published & Upcoming Books",
  description = "Literary works by Amit Kilaniya (✍🏽 Pen name of Amit Kilaniya is Naksh Kilaniya) celebrating environmental conservation, human values, and Indian national heritage.",
  ariaLabel = "Books section",
  className,
}: BooksSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel} className={cn("relative py-[var(--section-space)] text-foreground bg-card/30 border-y border-border/30 overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <p className="mb-3 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-accent">
            Literary Publications
          </p>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-4 max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(1.5rem,3vw,3rem)] max-w-[64rem] mx-auto">
          {/* Book 1: Beneath the Breath of Earth */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="group relative flex flex-col rounded-[var(--radius-image)] bg-card border border-border/60 overflow-hidden shadow-xl hover:border-accent/50 transition-all duration-500"
          >
            {/* Cover & Media Thumbnail */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-background/80">
              <Media
                src="https://img.b2bpic.net/free-photo/beautiful-landscape-from-magazine-coming-life_23-2151158494.jpg"
                alt="Beautiful landscape from magazine coming to life"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/90 text-accent-foreground text-[length:var(--text-label)] font-bold uppercase tracking-wider shadow-md">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Published 2025</span>
              </div>
            </div>

            {/* Book Info */}
            <div className="flex flex-col flex-grow p-[clamp(1.5rem,2.5vw,2.25rem)] pt-2">
              <h3 className="font-serif text-[length:var(--text-h3)] font-normal italic leading-snug text-foreground mb-3">
                Beneath the Breath of Earth
              </h3>
              <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground mb-6 flex-grow">
                A celebration of nature&apos;s beauty and a reminder to value the natural world. Amit&apos;s debut book explores environmental reverence, quiet reflections, and our deep bond with mother nature.
              </p>

              {/* Purchase CTA */}
              <div className="pt-4 border-t border-border/40 flex items-center justify-between flex-wrap gap-4">
                <div className="flex flex-col">
                  <span className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">Format</span>
                  <span className="text-[length:var(--text-small)] font-bold text-foreground">Official Edition</span>
                </div>
                <a
                  href="https://www.bookalooza.com/details/beneath-the-breath-of-earth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-sans font-bold text-[length:var(--text-small)] uppercase tracking-wider hover:opacity-90 transition-opacity shadow-lg"
                >
                  <span>Buy on Bookalooza</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Book 2: Statue of Unity */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
            className="group relative flex flex-col rounded-[var(--radius-image)] bg-card border border-border/60 overflow-hidden shadow-xl hover:border-accent/50 transition-all duration-500"
          >
            {/* Generated Cinematic Thumbnail */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-amber-950/40 via-background to-slate-950 flex items-center justify-center p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(212,175,55,0.18),transparent_70%)]" />
              <Media
                src="https://img.b2bpic.net/free-photo/beautiful-traditional-golden-indian-saber_8353-9957.jpg?_wi=1"
                alt="Statue of Unity tribute book thumbnail"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[length:var(--text-label)] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Publishing Soon</span>
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/80 text-muted-foreground text-[length:var(--text-label)] font-medium uppercase tracking-wider backdrop-blur-md">
                <Clock className="w-3.5 h-3.5" />
                <span>Coming 2027</span>
              </div>
              <div className="relative z-10 text-center px-4">
                <p className="font-serif text-2xl font-bold tracking-widest text-amber-200/90 drop-shadow-md">
                  STATUE OF UNITY
                </p>
                <p className="text-xs uppercase tracking-widest text-amber-400/80 mt-1">
                  Tribute to Sardar Vallabhbhai Patel
                </p>
              </div>
            </div>

            {/* Book Info */}
            <div className="flex flex-col flex-grow p-[clamp(1.5rem,2.5vw,2.25rem)] pt-2">
              <h3 className="font-serif text-[length:var(--text-h3)] font-normal italic leading-snug text-foreground mb-3">
                Statue of Unity
              </h3>
              <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground mb-6 flex-grow">
                A forthcoming writing project celebrating a landmark of India and the spirit of national pride. Dedicated to the vision and legacy of Sardar Vallabhbhai Patel.
              </p>

              {/* Status Indicator */}
              <div className="pt-4 border-t border-border/40 flex items-center justify-between flex-wrap gap-4">
                <div className="flex flex-col">
                  <span className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-wider">Status</span>
                  <span className="text-[length:var(--text-small)] font-bold text-amber-400">In Preparation</span>
                </div>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card border border-amber-500/30 text-amber-300 font-sans font-bold text-[length:var(--text-small)] uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Publishing Soon</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
