import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { Quote, GraduationCap } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ReviewItem = {
  quote: string;
  name: string;
  role: string;
};

type TestimonialFanStackProps = {
  monogram?: string;
  heavyTitle?: string;
  serifTitle?: string;
  items?: ReviewItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultReviews: ReviewItem[] = [
  {
    quote: "Beneath the Breath of Earth vividly captures nature's beauty and urges us to protect the natural world. Amit's writing is authentic and deeply moving.",
    name: "Sanaya Choudhary",
    role: "Literature Student",
  },
  {
    quote: "Amit's dedication to Indian national heritage and Sardar Vallabhbhai Patel's legacy shines through his oratorical speeches and upcoming book Statue of Unity.",
    name: "Armaan Kansana",
    role: "Literature Student",
  },
];

const TestimonialFanStack = ({
  monogram = "AK",
  heavyTitle = "READER & STUDENT",
  serifTitle = "Reviews & Reflections",
  items = defaultReviews,
  ariaLabel,
  className,
}: TestimonialFanStackProps) => {
  const reduce = useReducedMotion();
  const list = items.slice(0, 4);

  return (
    <section
      aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")}
      className={cn("relative py-[var(--section-space)] text-foreground bg-card/20 border-y border-border/30 overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          {monogram && (
            <p className="mb-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-bold">
              {monogram}
            </p>
          )}
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          <p className="mt-3 text-[length:var(--text-body)] text-muted-foreground max-w-[28rem]">
            Reflections from fellow literature students on Amit Kilaniya&apos;s literary contributions and oratorical vision.
          </p>
        </div>

        {/* Reviews Grid (No images, straight clean text reviews) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(1.5rem,3vw,2.5rem)] max-w-[58rem] mx-auto">
          {list.map((review, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.19, 1, 0.22, 1] }}
              className="relative flex flex-col justify-between p-[clamp(1.75rem,3vw,2.5rem)] rounded-[var(--radius-card)] bg-card border border-border/60 shadow-xl hover:border-accent/40 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-accent/25 mb-4 shrink-0" />

              <blockquote className="font-serif text-[length:var(--text-h3)] font-normal italic leading-relaxed text-foreground/90 mb-8">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <div className="p-2.5 rounded-full bg-accent/10 border border-accent/20 text-accent shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-[length:var(--text-body)] text-foreground uppercase tracking-wide">
                    {review.name}
                  </h4>
                  <p className="text-[length:var(--text-label)] uppercase tracking-wider text-accent font-medium">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialFanStack;
