import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";
import { MapPin, GraduationCap, BookOpen, Heart } from "lucide-react";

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
  label = "Personal Student Profile",
  text = "Do good and have good in your life.",
  serifWords = ["good", "life"],
  imageSrc = "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=2",
  imageAlt = "Portrait of Amit Kilaniya",
  authorName = "Amit Kilaniya",
  role = "Student · Author · Speaker · Sports Enthusiast",
  bio = '"This is my story of learning from teachers, growing through leadership, and doing good wherever life takes me."',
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
                  <p className="text-[length:var(--text-label)] text-accent/90 font-medium mt-1">(✍🏽 Pen name of Amit Kilaniya is Naksh Kilaniya)</p>
                  <div className="mt-2 flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>{location}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Biography & Profile Details Column */}
          <div className={cn("flex flex-col text-left", imageSrc ? "lg:col-span-7" : "lg:col-span-12 items-center text-center")}>
            <div className="flex items-center gap-2 mb-2">
              {monogram && (
                <span className="font-serif text-[length:var(--text-h3)] italic leading-none text-accent">
                  {monogram}
                </span>
              )}
              <span className="text-[length:var(--text-label)] font-bold uppercase tracking-widest text-accent/80 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20">
                SST MY LIFE
              </span>
            </div>

            {label && (
              <p className="mb-2 text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                {label} • A Journey of Learning • Leadership • Purpose
              </p>
            )}

            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-[length:var(--text-small)] font-medium">
                (✍🏽 Pen name of Amit Kilaniya is Naksh Kilaniya)
              </span>
            </div>

            {/* Core Motto Headline */}
            <h2 aria-label={text} className="mb-4 flex flex-wrap gap-y-[0.04em] text-[length:var(--text-display)] leading-[0.95] [overflow-wrap:anywhere]">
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

            {/* Introduction Quote */}
            <p className="text-[length:var(--text-body)] font-serif italic leading-relaxed text-foreground max-w-[42ch] mb-6 p-4 rounded-xl bg-card/40 border border-accent/20">
              {bio}
            </p>

            {/* Profile Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-border/30">
                <GraduationCap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[length:var(--text-small)] font-bold text-foreground">Class 11 – Arts & Humanities</p>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Current Academic Level · Matrix High School</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-border/30">
                <BookOpen className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[length:var(--text-small)] font-bold text-foreground">SST Enthusiast</p>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Social Science & Political Science Passion</p>
                </div>
              </div>
            </div>

            {/* Values Statement Box */}
            <div className="p-4 rounded-xl bg-card/60 border border-border/40 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-2 text-accent">
                <Heart className="w-4 h-4 fill-accent/20" />
                <span className="text-[length:var(--text-label)] font-bold uppercase tracking-wider">Personal Values & Reverence</span>
              </div>
              <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground italic">
                &ldquo;I appreciate talented performers, participants, craftsmen and craftswomen, talented boys and girls, senior scholars, professors, and all teachers who share their knowledge and make a positive difference. I salute the people who contribute to our India&apos;s pride.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
