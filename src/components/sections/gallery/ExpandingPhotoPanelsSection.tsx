"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ExpandingPanelSlider, { type ExpandingPanelItem } from "@/components/animation/ExpandingPanelSlider";
import { Sparkles } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ExpandingPhotoPanelsSectionProps {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  items?: ExpandingPanelItem[];
  className?: string;
}

const defaultItems: ExpandingPanelItem[] = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=2",
    title: "Amit Kilaniya",
    description: "Author, Debater & Class 11 Arts Student — Matrix High School",
    imageAlt: "Portrait of Amit Kilaniya",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg",
    title: "Public Speaking & Anchoring",
    description: "SST Academic Debater & Stage Anchor Recognition",
    imageAlt: "Amit Kilaniya receiving anchor and debater award",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/nice-book-with-rolled-up-pages_23-2147767658.jpg",
    title: "Beneath the Breath of Earth",
    description: "Published Book on Environmental Conservation & Nature",
    imageAlt: "Nice book with rolled up pages",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796060222474-2tumr9aj.png",
    title: "Sports Excellence & Medals",
    description: "Athletic Discipline, Teamwork & Honor Medals",
    imageAlt: "Sports excellence medal photograph",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796667342557-uzbcmlka.jpg",
    title: "Brotherhood & Friendship",
    description: "Cherished bond with brother Chaitanya Jaat",
    imageAlt: "Chaitanya Jaat photograph",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/books-arrangement-top-view_23-2148898288.jpg",
    title: "Statue of Unity Literature",
    description: "Upcoming Book Celebrating Sardar Patel & National Heritage",
    imageAlt: "statue of unity monument national pride sunset india",
  },
];

export default function ExpandingPhotoPanelsSection({
  heavyTitle = "JOURNEY & HIGHLIGHTS",
  serifTitle = "Expanding Photo Panels",
  description = "Photos shown as tall interactive panels that open wide when visitors click them, showcasing key moments of Amit Kilaniya's life and achievements.",
  ariaLabel = "Interactive expanding photo panels gallery section",
  items = defaultItems,
  className,
}: ExpandingPhotoPanelsSectionProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden bg-background", className)}
    >
      <div className="w-[var(--container)] mx-auto flex flex-col items-center">
        {/* Header Context */}
        <div className="mb-8 sm:mb-12 flex flex-col items-center text-center">
          <div className="mb-3.5 flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Gallery</span>
          </div>

          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />

          {description && (
            <p className="mt-3.5 max-w-[34rem] text-pretty text-[length:var(--text-body)] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Expanding Panels Component */}
        <div className="w-full">
          <ExpandingPanelSlider items={items} />
        </div>
      </div>
    </section>
  );
}
