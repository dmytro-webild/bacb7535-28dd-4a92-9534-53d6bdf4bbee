import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { Sparkles, Heart, Compass, ShieldCheck, Sun } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LifePhilosophySectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  motto?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const philosophyPillars = [
  {
    icon: Heart,
    title: "Karma & Pure Intent",
    mottoWord: "Do Good",
    description: "Every act of kindness, whether in literature or daily life, creates a ripple of positive impact that elevates society.",
    gradient: "from-amber-500/20 via-amber-500/5 to-transparent",
    iconColor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  },
  {
    icon: Sun,
    title: "Universal Harmony",
    mottoWord: "Have Good",
    description: "When intent is selfless, peace and fulfillment naturally follow, nourishing both the writer's mind and the reader's heart.",
    gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    iconColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  },
  {
    icon: Compass,
    title: "Purposeful Oratory",
    mottoWord: "Inspire",
    description: "Using stage anchoring and public debate not for acclaim, but to enlighten audiences and celebrate India's heritage.",
    gradient: "from-blue-500/20 via-blue-500/5 to-transparent",
    iconColor: "text-blue-400 bg-blue-500/10 border-blue-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Ecological & National Unity",
    mottoWord: "Sustain",
    description: "Honoring Mother Nature and national visionaries like Sardar Vallabhbhai Patel as immutable guides for life.",
    gradient: "from-purple-500/20 via-purple-500/5 to-transparent",
    iconColor: "text-purple-400 bg-purple-500/10 border-purple-500/30",
  },
];

export default function LifePhilosophySection({
  heavyTitle = "LIFE",
  serifTitle = "Philosophy & Core Motto",
  motto = "Do good and have good in your life",
  description = "The guiding ethical principle anchoring Amit Kilaniya's literature, public speaking, stage anchoring, and academic pursuits.",
  ariaLabel = "Life philosophy section",
  className,
}: LifePhilosophySectionProps) {
  const reduce = useReducedMotion();

  const words = motto.split(" ");

  return (
    <section aria-label={ariaLabel} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden isolate", className)}>
      {/* Background glow effects */}
      <div className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,600px)] h-[min(90vw,600px)] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ethical Foundation</span>
          </motion.div>

          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />

          {/* Animated Main Motto Display */}
          <div className="mt-8 max-w-4xl px-4 py-6 rounded-2xl bg-card/40 border border-accent/20 backdrop-blur-md shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-primary/5 to-accent/5 opacity-50" />
            <h3 className="relative flex flex-wrap justify-center gap-x-3 gap-y-2 text-[clamp(1.75rem,4vw,3.25rem)] font-serif italic text-foreground text-center leading-tight">
              {words.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 15, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  className={cn(
                    "inline-block transition-colors duration-300",
                    (word.toLowerCase() === "good" || word.toLowerCase() === "life")
                      ? "text-accent font-normal underline decoration-accent/30 underline-offset-8"
                      : "text-foreground font-light"
                  )}
                >
                  {word}
                </motion.span>
              ))}
            </h3>
            <p className="mt-4 text-[length:var(--text-label)] font-sans font-bold uppercase tracking-widest text-accent text-center">
              Learning with purpose. Leading with kindness. Writing with heart.
            </p>
          </div>

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* Animated Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(1rem,2.5vw,1.75rem)]">
          {philosophyPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.19, 1, 0.22, 1] }}
                className="group relative flex flex-col p-[clamp(1.5rem,2.5vw,2.25rem)] rounded-[var(--radius-card)] bg-card/60 border border-border/50 hover:border-accent/40 backdrop-blur-sm transition-all duration-300 shadow-md overflow-hidden"
              >
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none", pillar.gradient)} />
                
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className={cn("p-3 rounded-xl border shrink-0 transition-transform duration-300 group-hover:scale-110", pillar.iconColor)}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[length:var(--text-label)] font-bold uppercase tracking-widest text-accent/80 px-2.5 py-1 rounded-md bg-accent/5 border border-accent/10">
                    {pillar.mottoWord}
                  </span>
                </div>

                <h4 className="font-serif text-[length:var(--text-h3)] font-medium text-foreground mb-2 relative z-10">
                  {pillar.title}
                </h4>
                <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground relative z-10">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
