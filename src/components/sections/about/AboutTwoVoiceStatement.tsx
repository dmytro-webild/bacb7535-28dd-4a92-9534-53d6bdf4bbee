import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";
import { MapPin, GraduationCap, Award, BookOpen } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  imageSrc?: string;
  imageAlt?: string;
  authorName?: string;
  role?: string;
  bio?: string;
  location?: string;
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const AboutTwoVoiceStatement = ({
  monogram = "AK",
  label = "About the Author",
  text = "Do good and have good in your life.",
  serifWords = ["good", "life"],
  imageSrc = "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=2",
  imageAlt = "Portrait of Amit Kilaniya",
  authorName = "Amit Kilaniya",
  role = "Author · Student · Anchor · Debater",
  bio = "Amit Kilaniya is an emerging author, public speaker, anchor, and debater from Sikar, Rajasthan. Passionate about literature, nature, and Indian national heritage, his writing reflects deep reverence for the natural world and national icons like Sardar Vallabhbhai Patel.",
  location = "Sikar, Rajasthan, India",
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const marks = serifWords.map(clean);

  return (
    <section aria-label={ariaLabel ?? label ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(2rem,4vw,4rem)] items-center">
          {/* Author Portrait Column */}
          {imageSrc && (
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
                  alt={imageAlt ?? authorName}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-background/70 backdrop-blur-md border border-white/10">
                  <h3 className="font-sans font-bold text-[length:var(--text-body)] text-foreground">{authorName}</h3>
                  <p className="text-[length:var(--text-small)] text-accent font-medium">{role}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>{location}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Biography & Philosophy Column */}
          <div className={cn("flex flex-col text-left", imageSrc ? "lg:col-span-7" : "lg:col-span-12 items-center text-center")}>
            {monogram && (
              <motion.p
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease }}
                className="mb-2 font-serif text-[length:var(--text-h3)] italic leading-none opacity-80 text-accent"
              >
                {monogram}
              </motion.p>
            )}
            {label && (
              <p className="mb-4 text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                {label}
              </p>
            )}

            {/* Core Motto Headline */}
            <h2 aria-label={text} className="mb-6 flex flex-wrap gap-y-[0.04em] text-[length:var(--text-display)] leading-[0.95] [overflow-wrap:anywhere]">
              {text.split(" ").map((word, i, words) => {
                const serif = marks.includes(clean(word));
                return (
                  <div key={i} aria-hidden="true" className="max-w-full">
                    <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={i * 0.035} className="max-w-full" contentClassName={i < words.length - 1 ? "block pb-[0.08em] pr-[0.25em]" : "block pb-[0.08em]"}>
                      <div className={serif ? "font-serif font-normal tracking-[-0.01em] text-accent italic [font-stretch:100%]" : undefined}>{word}</div>
                    </ColorBlockReveal>
                  </div>
                );
              })}
            </h2>

            {/* Bio Details */}
            {bio && (
              <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground max-w-[36ch] mb-8">
                {bio}
              </p>
            )}

            {/* Key Academic & Career Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border/40">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-border/30">
                <GraduationCap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[length:var(--text-small)] font-bold text-foreground">Matrix High School</p>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Present School · Sikar, Rajasthan</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-border/30">
                <BookOpen className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[length:var(--text-small)] font-bold text-foreground">Gurukripa Public School</p>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Baori, near Reengus, Sikar</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-border/30 sm:col-span-2">
                <Award className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[length:var(--text-small)] font-bold text-foreground">Public Speaking & Stage Anchoring</p>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Recognized debater and anchor across regional and academic forums</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
