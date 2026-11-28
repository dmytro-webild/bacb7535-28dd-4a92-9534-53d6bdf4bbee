import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = {
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
};

type TeamChamferTilesProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  items?: Member[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Member[] = [
  { name: "Team member", role: "Role", imageSrc: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&w=800&_wi=1" },
  { name: "Team member", role: "Role", imageSrc: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&w=800&_wi=1" },
  { name: "Team member", role: "Role", imageSrc: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&w=800&_wi=1" },
  { name: "Team member", role: "Role", imageSrc: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&w=800" },
];

const TeamChamferTiles = ({ heavyTitle = "Familiar", serifTitle = "Faces", description, items = defaultItems, ariaLabel, className }: TeamChamferTilesProps) => {
  const list = items.slice(0, 12);

  return (
    <section aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2rem,5vw,4rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <JetexTitle heavy={heavyTitle} serif={serifTitle} />
          {description && <p className="max-w-[24rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-foreground/70">{description}</p>}
        </div>
        <ul className={cn("grid grid-cols-2 gap-[clamp(0.5rem,1.2vw,1rem)] lg:grid-cols-3 xl:grid-cols-4", list.length === 1 && "max-w-[22rem] grid-cols-1 lg:grid-cols-1 xl:grid-cols-1")}>
          {list.map((item, index) => (
            <li
              key={index}
              className="relative aspect-[4/5] min-w-0 overflow-hidden [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%,0_11.2%)] [container-type:inline-size]"
            >
              <ColorBlockReveal src={item.imageSrc} alt={item.imageAlt ?? item.name} direction="right" colorClassName="bg-current" delay={(index % 4) * 0.1} className="absolute inset-0" />
              <div className="absolute bottom-0 right-0 flex max-w-[92%] flex-col items-end gap-0.5 rounded-tl-[var(--radius-image)] bg-deep px-[clamp(0.5rem,5cqi,0.875rem)] py-[clamp(0.375rem,4cqi,0.625rem)] text-right text-deep-foreground">
                <p className="max-w-full text-[length:var(--text-small)] [overflow-wrap:anywhere] font-extrabold uppercase leading-[1.1] [font-stretch:80%]">{item.name}</p>
                {item.role && <p className="max-w-full text-[length:var(--text-label)] [overflow-wrap:anywhere] uppercase leading-[1.2] tracking-[var(--label-tracking)] text-deep-foreground/60">{item.role}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamChamferTiles;
