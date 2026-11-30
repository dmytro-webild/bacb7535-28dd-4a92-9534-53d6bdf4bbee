import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { Trophy, Award, Medal, Flame } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SportsAchievementsSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const sportsRecords = [
  {
    year: "2023",
    title: "Football Certificate",
    institution: "Gurukripa Public School",
    details: "Earned for excellence, teamwork, and athletic participation in school football tournaments.",
    icon: Trophy,
    accent: "border-amber-500/40 text-amber-400 bg-amber-500/10",
  },
  {
    year: "2024",
    title: "Athletics Certificate",
    institution: "Gurukripa Public School",
    details: "Recognized for speed, endurance, and spirit of sportsmanship in track and field events.",
    icon: Flame,
    accent: "border-orange-500/40 text-orange-400 bg-orange-500/10",
  },
  {
    year: "2025",
    title: "Sports & IT Certificate",
    institution: "Gurukripa Public School",
    details: "Awarded for outstanding achievements combining athletic discipline and Information Technology skills.",
    icon: Medal,
    accent: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
  },
];

export default function SportsAchievementsSection({
  heavyTitle = "SPORTS &",
  serifTitle = "Achievements",
  description = "Sports have taught me effort, discipline, resilience, and the true value of teamwork.",
  ariaLabel = "Sports and achievements section",
  className,
}: SportsAchievementsSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
            <Award className="w-3.5 h-3.5" />
            <span>Athletics & Discipline</span>
          </div>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-4 max-w-[32rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(1.25rem,2.5vw,2rem)] max-w-[64rem] mx-auto">
          {sportsRecords.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.19, 1, 0.22, 1] }}
                className="group relative flex flex-col justify-between p-[clamp(1.5rem,2.5vw,2.25rem)] rounded-[var(--radius-card)] bg-card/60 border border-border/50 hover:border-accent/40 backdrop-blur-sm transition-all duration-300 shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[length:var(--text-h3)] font-serif italic text-accent font-normal">
                      {item.year}
                    </span>
                    <div className={cn("p-2.5 rounded-xl border shrink-0 transition-transform duration-300 group-hover:scale-110", item.accent)}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-sans text-[length:var(--text-body)] font-bold text-foreground mb-1 uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-[length:var(--text-label)] text-accent font-medium uppercase tracking-wider mb-3">
                    {item.institution}
                  </p>
                  <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                    {item.details}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-border/30 flex items-center justify-between text-[length:var(--text-label)] text-muted-foreground uppercase tracking-widest">
                  <span>Certificate</span>
                  <span className="text-accent">Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
