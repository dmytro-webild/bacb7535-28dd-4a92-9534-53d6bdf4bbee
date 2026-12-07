import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import { Heart, Sparkles, Shield, UserCheck, Users } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type BrotherChaitanyaSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  badge?: string;
  name?: string;
  relationship?: string;
  quote?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

export default function BrotherChaitanyaSection({
  heavyTitle = "BROTHER &",
  serifTitle = "Cherished Bond",
  badge = "Brotherhood & Support",
  name = "Chaitanya Jaat",
  relationship = "Considered a Brother by Amit Kilaniya",
  quote = '"A true brother is a constant companion in growth, a strength in times of challenge, and a lifelong pillar of support."',
  description = "Chaitanya Jaat is considered a brother by Amit Kilaniya. Built on strong mutual respect, shared principles, and constant encouragement, their brotherhood remains a vital part of Amit's life, academic journey, and personal values.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796667342557-uzbcmlka.jpg",
  imageAlt = "Close up on young man gesturing isolated",
  ariaLabel = "Chaitanya Jaat brother section",
  className,
}: BrotherChaitanyaSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const highlights = [
    {
      icon: Users,
      title: "Brotherly Relationship",
      desc: "Deeply respected and cherished as a brother to Amit Kilaniya.",
    },
    {
      icon: Shield,
      title: "Unwavering Support",
      desc: "A constant pillar of encouragement and strength in every endeavor.",
    },
    {
      icon: UserCheck,
      title: "Shared Values",
      desc: "United by mutual trust, kindness, and strong personal principles.",
    },
  ];

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>{badge}</span>
          </div>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
        </div>

        {/* Feature Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(2rem,4vw,4rem)] items-center">
          {/* Photo Frame Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="relative w-full max-w-[22rem] lg:max-w-none aspect-[4/5] rounded-[var(--radius-image)] overflow-hidden shadow-2xl border border-border/50 group"
            >
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-background/70 backdrop-blur-md border border-white/10 shadow-lg">
                <div className="flex items-center gap-1.5 text-accent mb-1">
                  <Heart className="w-3.5 h-3.5 fill-accent/20 shrink-0" />
                  <span className="text-[length:var(--text-label)] font-bold uppercase tracking-widest">Brotherhood</span>
                </div>
                <h3 className="font-serif text-[length:var(--text-h3)] font-normal italic leading-tight text-foreground">
                  {name}
                </h3>
                <p className="text-[length:var(--text-small)] text-accent font-medium mt-0.5">
                  {relationship}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Details & Biography Column */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, delay: 0.1, ease: kit.ease }}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-bold uppercase tracking-widest mb-3">
                <Heart className="w-3.5 h-3.5 fill-accent/20" />
                <span>Brother to Amit Kilaniya</span>
              </div>

              <h3 className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal italic leading-tight text-foreground mb-4">
                {name}
              </h3>

              <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground mb-6">
                {description}
              </p>

              {/* Inspirational Quote Card */}
              <div className="p-4 rounded-xl bg-card/40 border border-accent/20 backdrop-blur-sm mb-6 relative overflow-hidden">
                <p className="font-serif italic text-[length:var(--text-body)] leading-relaxed text-foreground/90">
                  {quote}
                </p>
                <span className="mt-2 block text-[length:var(--text-label)] font-bold uppercase tracking-wider text-accent">
                  — Dedicated Reflection on Brotherhood
                </span>
              </div>

              {/* Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {highlights.map((item, index) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-[var(--radius-card)] bg-card/60 border border-border/50 hover:border-accent/40 backdrop-blur-sm transition-all duration-300 flex flex-col gap-2 shadow-sm"
                    >
                      <div className="p-2.5 w-fit rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-[length:var(--text-small)] text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-[length:var(--text-label)] text-muted-foreground leading-normal">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
