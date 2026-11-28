import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { Landmark, Trees, GraduationCap, HeartHandshake, Award, Users } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PersonalInspirationsSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const inspirations = [
  {
    icon: Landmark,
    category: "National Heritage",
    title: "Sardar Vallabhbhai Patel",
    description: "Deep reverence for the Iron Man of India, national integration, and timeless Indian leadership. Primary inspiration behind the upcoming book 'Statue of Unity'.",
    accentColor: "border-amber-500/40 text-amber-400 bg-amber-500/10",
  },
  {
    icon: Award,
    category: "Favourite Teacher & Guide",
    title: "Mr Yuvraj Singh",
    description: "SST Teacher, Gurukripa Public School, Baori — whom Amit respectfully calls the “SST God of Gurukripa.”",
    accentColor: "border-sky-500/40 text-sky-400 bg-sky-500/10",
  },
  {
    icon: Users,
    category: "Favourite Friend",
    title: "Chaitanya Jaat",
    description: "Favourite friend, considered a brother by Amit.",
    accentColor: "border-rose-500/40 text-rose-400 bg-rose-500/10",
  },
  {
    icon: Trees,
    category: "Nature & Ecology",
    title: "Environmental Conservation",
    description: "A profound connection to mother nature's quiet beauty and pristine ecosystems. The core inspiration behind 'Beneath the Breath of Earth'.",
    accentColor: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
  },
  {
    icon: GraduationCap,
    category: "Academic Pillars",
    title: "Sikar Educational Institutions",
    description: "Academic and oratory foundations built at Gurukripa Public School (Baori, Sikar) and Matrix High School (Sikar), cultivating debate, public speaking, and leadership.",
    accentColor: "border-blue-500/40 text-blue-400 bg-blue-500/10",
  },
  {
    icon: HeartHandshake,
    category: "Life Philosophy",
    title: "Do Good & Have Good",
    description: "His personal motto: 'Do good and have good in your life' — guiding every stage anchoring performance, competitive debate, and written manuscript.",
    accentColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
  },
];

export default function PersonalInspirationsSection({
  heavyTitle = "PERSONAL",
  serifTitle = "Inspirations & Pillars",
  description = "The foundational principles, mentor guides, close companions, and national icons that ignite Amit Kilaniya's speeches and literature.",
  ariaLabel = "Personal inspirations section",
  className,
}: PersonalInspirationsSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <p className="mb-3 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-accent">
            Core Influences
          </p>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-4 max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Inspirations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(1rem,2vw,1.75rem)]">
          {inspirations.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.19, 1, 0.22, 1] }}
                className="group relative flex flex-col p-[clamp(1.5rem,2.5vw,2.25rem)] rounded-[var(--radius-card)] bg-card/60 border border-border/50 hover:border-accent/40 backdrop-blur-sm transition-all duration-300 shadow-md"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={cn("p-3 rounded-xl border shrink-0 transition-transform duration-300 group-hover:scale-110", item.accentColor)}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[length:var(--text-label)] font-bold uppercase tracking-wider text-muted-foreground block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-[length:var(--text-h3)] font-normal italic leading-tight text-foreground">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
