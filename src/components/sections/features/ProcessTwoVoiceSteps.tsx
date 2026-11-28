import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = { title: string; description?: string };

type ProcessTwoVoiceStepsProps = {
  title?: string;
  serifTitle?: string;
  description?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Step[] = [
  { title: "Brief", description: "Tell us where, when and who is flying." },
  { title: "Plan", description: "We match the aircraft, crew and terminal." },
  { title: "Fly", description: "Arrive, board and leave the rest to us." },
];

const FLIGHT_PATH = "M20 380 C140 360 200 250 300 230 C420 206 430 330 540 300 C660 268 640 120 760 96 C860 76 930 130 980 40";

const ProcessTwoVoiceSteps = ({
  title = "How it",
  serifTitle = "Works",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: ProcessTwoVoiceStepsProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const steps = items.slice(0, 8);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const draw = useTransform(scrollYProgress, [0.1, 0.75], reduce ? [1, 1] : [0, 1]);

  return (
    <section ref={ref} aria-label={ariaLabel ?? title ?? "Process"} className={cn("relative bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-[12%] h-[76%] w-full stroke-current opacity-[0.09]"
      >
        <motion.path d={FLIGHT_PATH} strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
      </svg>
      <div className="relative mx-auto w-[var(--container)]">
        {(title || serifTitle || description) && (
          <div className="mb-[clamp(3rem,7vw,6rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <JetexTitle heavy={title} serif={serifTitle} />
            {description && (
              <p className="max-w-[24em] text-pretty text-[length:var(--text-body)] leading-[1.45] opacity-75 [overflow-wrap:anywhere]">{description}</p>
            )}
          </div>
        )}
        <ol className="flex flex-col">
          {steps.map((step, i) => (
            <li key={i} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-[var(--gap)] gap-y-3 py-[clamp(1.5rem,3vw,2.25rem)] lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)_minmax(0,4fr)] lg:items-baseline">
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: kit.slow, ease: kit.easeInOut, delay: i * 0.08 }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-current opacity-25"
              />
              <p aria-hidden="true" className="font-serif text-[length:var(--text-h3)] italic leading-none opacity-60">{String(i + 1).padStart(2, "0")}</p>
              <JetexTitle as="h3" heavy={step.title} delay={0.1 + i * 0.08} className="text-[length:var(--text-h2)]" />
              {step.description && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + i * 0.08 }}
                  className="col-start-2 max-w-[26em] text-pretty text-[length:var(--text-body)] leading-[1.45] opacity-75 [overflow-wrap:anywhere] lg:col-start-3"
                >
                  {step.description}
                </motion.p>
              )}
            </li>
          ))}
        </ol>
      </div>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-full z-10 h-[clamp(2rem,5vw,4.5rem)] w-full fill-secondary">
        <path d="M0 0H100Q50 200 0 0Z" />
      </svg>
    </section>
  );
};

export default ProcessTwoVoiceSteps;
