import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { Award, BookOpen, Heart, Flame, Landmark, Sparkles, Feather } from "lucide-react";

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
    icon: Award,
    category: "Favourite Teacher & Guide",
    title: "Mr Yuvraj Singh",
    description: "Favourite teacher and guiding inspiration in Social Science at Gurukripa Public School. Respectfully called the “SST God of Gurukripa.”",
    accentColor: "border-sky-500/40 text-sky-400 bg-sky-500/10",
  },
  {
    icon: BookOpen,
    category: "Political Science Guidance",
    title: "Dr Pushpendra Sir",
    description: "A teacher appreciated for his guidance in Political Science, cultivating deep interest in governance and civic awareness.",
    accentColor: "border-amber-500/40 text-amber-400 bg-amber-500/10",
  },
  {
    icon: Flame,
    category: "God of SST",
    title: "Mr Digraj Singh Rajput",
    description: "Known as my \"God of SST\"; a teacher whose Social Science teaching continuously inspires my academic pursuits.",
    accentColor: "border-orange-500/40 text-orange-400 bg-orange-500/10",
  },
  {
    icon: Heart,
    category: "Compassion & Mindfulness",
    title: "Mahatma Buddha",
    description: "Inspired by his timeless thoughts on compassion, peace, mindfulness, and understanding life's true purpose.",
    accentColor: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
  },
  {
    icon: Feather,
    category: "Writers I Admire",
    title: "Literary Icons",
    description: "William Shakespeare, D. H. Lawrence, John Ruskin, and John Milton — literary masters whose works shape my writing style.",
    accentColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
  },
  {
    icon: Landmark,
    category: "National Heritage & Unity",
    title: "Sardar Vallabhbhai Patel",
    description: "Reverence for the Iron Man of India, national pride, and unity. The foundational inspiration behind the book 'Statue of Unity'.",
    accentColor: "border-rose-500/40 text-rose-400 bg-rose-500/10",
  },
];

export default function PersonalInspirationsSection({
  heavyTitle = "TEACHERS &",
  serifTitle = "People Who Inspire Me",
  description = "Guiding mentors, inspirational teachers, spiritual thinkers, and admired writers shaping Amit Kilaniya's intellect and values.",
  ariaLabel = "Teachers and people who inspire me section",
  className,
}: PersonalInspirationsSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mentors & Icons</span>
          </div>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-4 max-w-[32rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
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
