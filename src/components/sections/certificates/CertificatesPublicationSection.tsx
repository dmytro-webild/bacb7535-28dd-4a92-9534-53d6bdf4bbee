import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import {
  Award,
  Trophy,
  Laptop,
  CheckCircle2,
  ShieldCheck,
  Medal,
  Eye,
  X,
  Building2,
  Layers,
  Camera,
  Maximize2,
  Sparkles,
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CertificateCategory = "all" | "medals" | "sports" | "it" | "leadership";

export interface AwardItem {
  id: string;
  certNumber: string;
  title: string;
  type: "medal" | "certificate" | "shield";
  category: CertificateCategory;
  categoryLabel: string;
  issuer: string;
  location: string;
  year: string;
  dateStr: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  photoTypeLabel: string;
  description: string;
  skills: string[];
  accentColor: string;
  badgeBg: string;
  icon: typeof Trophy;
  citationText: string;
}

const AWARDS_AND_CERTIFICATES: AwardItem[] = [
  {
    id: "medal-football-gold",
    certNumber: "GPS-SPO-2023-FTB09",
    title: "Football Championship Gold Medal & Certificate",
    type: "medal",
    category: "medals",
    categoryLabel: "Sports Gold Medal & Certificate",
    issuer: "Gurukripa Public School",
    location: "Baori, Reengus, Sikar",
    year: "2023",
    dateStr: "Annual Sports Meet 2023",
    badge: "Gold Medal Winner",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg?_wi=1",
    imageAlt: "Original photograph of Amit Kilaniya's Football Gold Medal and Award Certificate",
    photoTypeLabel: "Original Medal & Certificate Photograph",
    description: "Original photograph of the gold medal and certificate awarded for exceptional team captaincy, sportsmanship, and football tournament victory.",
    skills: ["Team Leadership", "Tactical Football", "Athletic Endurance", "Sportsmanship"],
    accentColor: "border-amber-500/50 text-amber-400",
    badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    icon: Trophy,
    citationText: "This certificate and gold medal of honour are officially presented to AMIT KILANIYA for exemplary performance, physical discipline, and outstanding team coordination in the Football Championship at Gurukripa Public School.",
  },
  {
    id: "cert-rscit-state",
    certNumber: "RKCL-RSCIT-2024-8942",
    title: "RS-CIT State IT Literacy Certificate",
    type: "certificate",
    category: "it",
    categoryLabel: "State IT Credential",
    issuer: "RKCL & Vardhman Mahaveer Open University (VMOU Kota)",
    location: "Rajasthan State IT Authority",
    year: "2024",
    dateStr: "State IT Certification 2024",
    badge: "Official RS-CIT Scan",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=1",
    imageAlt: "Original photograph scan of RS-CIT Official IT Literacy Certificate",
    photoTypeLabel: "Original Certificate Photograph",
    description: "Original photograph copy of Rajasthan State Certificate in Information Technology (RS-CIT), certifying operating systems, MS Office, and digital security.",
    skills: ["Computer Fundamentals", "MS Office Suite", "Digital Security", "E-Governance"],
    accentColor: "border-sky-500/50 text-sky-400",
    badgeBg: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    icon: Laptop,
    citationText: "Rajasthan State Certificate in Information Technology (RS-CIT) awarded to AMIT KILANIYA upon successfully mastering Computer Operating Systems, Software Productivity Tools, Information Security, and Digital Governance Applications.",
  },
  {
    id: "medal-athletics-track",
    certNumber: "GPS-ATH-2024-TRK14",
    title: "Track Athletics Championship Medal & Certificate",
    type: "medal",
    category: "sports",
    categoryLabel: "Athletics Medal & Certificate",
    issuer: "Gurukripa Public School",
    location: "Baori, Reengus, Sikar",
    year: "2024",
    dateStr: "Athletics Meet 2024",
    badge: "Athletic Distinction",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg?_wi=2",
    imageAlt: "Original photograph of Track Athletics Medal and Certificate",
    photoTypeLabel: "Original Medal Photograph",
    description: "Original photograph of the athletics medal and achievement certificate earned in sprint and track events during the annual sports meet.",
    skills: ["Sprint Running", "Track & Field", "Physical Stamina", "Competitive Spirit"],
    accentColor: "border-orange-500/50 text-orange-400",
    badgeBg: "bg-orange-500/10 text-orange-400 border-orange-500/30",
    icon: Medal,
    citationText: "Awarded to AMIT KILANIYA for outstanding athletic achievements, stamina, and exemplary speed during track & field events at Gurukripa Public School.",
  },
  {
    id: "shield-class-monitor",
    certNumber: "MHS-LEAD-2025-MON04",
    title: "Class Monitor Leadership Shield & Certificate",
    type: "shield",
    category: "leadership",
    categoryLabel: "Leadership Shield & Merit",
    issuer: "Matrix High School & Gurukripa Public School",
    location: "Sikar & Baori, Rajasthan",
    year: "2023 - 2025",
    dateStr: "Classes 8, 9, 10 & 11",
    badge: "Leadership Honor",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=1",
    imageAlt: "Original photograph of Class Monitor Leadership Award Shield and Certificate",
    photoTypeLabel: "Original Shield Photograph",
    description: "Original photograph of leadership recognition shield and certificate presented for serving as Class Monitor across consecutive academic years.",
    skills: ["Classroom Governance", "Public Speaking", "Event Management", "Peer Discipline"],
    accentColor: "border-purple-500/50 text-purple-400",
    badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    icon: ShieldCheck,
    citationText: "Certificate of Honor and Leadership Shield presented to AMIT KILANIYA for outstanding leadership, discipline, peer support, and organizational responsibility as Class Monitor.",
  },
  {
    id: "cert-sports-it-combined",
    certNumber: "GPS-DUAL-2025-SIT01",
    title: "Dual Excellence Sports & IT Certificate",
    type: "certificate",
    category: "sports",
    categoryLabel: "Sports & IT Merit Certificate",
    issuer: "Gurukripa Public School",
    location: "Baori, Reengus, Sikar",
    year: "2025",
    dateStr: "Special Commendation 2025",
    badge: "Dual Excellence",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg?_wi=3",
    imageAlt: "Original photograph of Sports and IT Dual Commendation Certificate",
    photoTypeLabel: "Original Certificate Photograph",
    description: "Original photograph of special commendation certificate awarded for dual distinction in athletic sports discipline and computer literacy.",
    skills: ["Digital & Physical Balance", "IT Applications", "Competitive Sports", "All-Round Merit"],
    accentColor: "border-emerald-500/50 text-emerald-400",
    badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    icon: Award,
    citationText: "Special Certificate of Commendation conferred upon AMIT KILANIYA for achieving high distinction across both sports athletic discipline and Information Technology competencies.",
  },
];

type CertificatesPublicationSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function CertificatesPublicationSection({
  heavyTitle = "ACHIEVEMENT MEDALS &",
  serifTitle = "Original Certificates",
  description = "A dedicated gallery showcasing original photographs of medals, trophies, state-level certificates (RS-CIT), and academic leadership honors earned by Amit Kilaniya.",
  ariaLabel = "Achievement certificates and medals gallery section",
  className,
}: CertificatesPublicationSectionProps) {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CertificateCategory>("all");
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  const filteredAwards = AWARDS_AND_CERTIFICATES.filter((award) => {
    if (activeTab === "all") return true;
    if (activeTab === "medals") return award.type === "medal" || award.category === "medals";
    return award.category === activeTab;
  });

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      {/* Background radial accent */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-accent/5 via-transparent to-transparent opacity-60" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
            <Camera className="w-3.5 h-3.5" />
            <span>Original Photographs & Verified Awards</span>
          </div>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-4 max-w-[36rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-card/80 border border-border/60 backdrop-blur-md">
            {[
              { id: "all", label: "All Awards & Photos", icon: Layers },
              { id: "medals", label: "Medals & Trophies", icon: Trophy },
              { id: "sports", label: "Sports Certificates", icon: Medal },
              { id: "it", label: "RS-CIT & IT Credentials", icon: Laptop },
              { id: "leadership", label: "Leadership Badges", icon: ShieldCheck },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as CertificateCategory)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-[length:var(--text-label)] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-accent text-accent-foreground shadow-sm scale-105"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                  )}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Awards & Photographs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(1.5rem,3vw,2.25rem)]">
          {filteredAwards.map((award, index) => {
            const IconComponent = award.icon;
            return (
              <motion.div
                key={award.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.19, 1, 0.22, 1] }}
                className="group relative flex flex-col justify-between rounded-[var(--radius-card)] bg-card/75 border border-border/70 hover:border-accent/60 backdrop-blur-md overflow-hidden transition-all duration-300 shadow-md hover:shadow-2xl"
              >
                {/* Certificate / Medal Photograph Frame Container */}
                <div className="relative aspect-[4/3] w-full bg-muted/40 overflow-hidden group/img">
                  <Media
                    src={award.imageSrc}
                    alt={award.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                  />
                  {/* Photo Overlay Vignette & Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover/img:opacity-90 transition-opacity duration-300" />

                  {/* Top Photo Category Badge & Year */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className={cn("px-2.5 py-1 rounded-md text-[length:var(--text-label)] font-bold uppercase tracking-wider border backdrop-blur-md", award.badgeBg)}>
                      {award.badge}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white font-mono text-[length:var(--text-label)]">
                      {award.year}
                    </span>
                  </div>

                  {/* Camera Indicator Tag on Image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                    <div className="flex items-center gap-1.5 text-white/90 text-[length:var(--text-small)] font-medium bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
                      <Camera className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="truncate">{award.photoTypeLabel}</span>
                    </div>

                    <button
                      onClick={() => setSelectedAward(award)}
                      className="p-2 rounded-full bg-accent/90 text-accent-foreground hover:bg-accent hover:scale-110 transition-all shadow-lg cursor-pointer"
                      aria-label={`View full photograph for ${award.title}`}
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Award Details Header */}
                <div className="p-[clamp(1.25rem,2vw,1.5rem)] flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className={cn("p-2 rounded-lg border shrink-0 bg-background/60", award.accentColor)}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[length:var(--text-label)] text-accent font-semibold uppercase tracking-wider">
                          {award.categoryLabel}
                        </p>
                        <h3 className="font-sans text-[length:var(--text-body)] font-bold text-foreground leading-tight uppercase tracking-tight group-hover:text-accent transition-colors duration-200">
                          {award.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[length:var(--text-small)] font-medium text-foreground/90 my-2">
                      <Building2 className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="truncate">{award.issuer}</span>
                    </div>

                    <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground mb-4 line-clamp-2">
                      {award.description}
                    </p>

                    {/* Skill / Distinction Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {award.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded bg-muted/60 border border-border/40 text-[length:var(--text-label)] font-medium text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="pt-3 border-t border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[length:var(--text-label)] text-emerald-500 font-semibold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Authentic Award</span>
                    </div>

                    <button
                      onClick={() => setSelectedAward(award)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground text-[length:var(--text-label)] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Photograph</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Photographed Certificate & Medal Modal Lightbox Viewer */}
        <AnimatePresence>
          {selectedAward && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                className="relative w-full max-w-3xl bg-card border-2 border-accent/40 rounded-[var(--radius-card)] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
              >
                {/* Close Modal Button */}
                <button
                  onClick={() => setSelectedAward(null)}
                  className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 text-white hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer border border-white/20"
                  aria-label="Close photograph modal viewer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="overflow-y-auto p-6 md:p-8 space-y-6">
                  {/* High Resolution Photo Container Frame */}
                  <div className="relative rounded-xl border border-accent/30 bg-black/60 overflow-hidden shadow-inner">
                    <div className="aspect-[16/10] w-full">
                      <Media
                        src={selectedAward.imageSrc}
                        alt={selectedAward.imageAlt}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-black/70 backdrop-blur-md px-3.5 py-2 rounded-lg border border-white/10 text-white">
                      <div className="flex items-center gap-2">
                        <Camera className="w-4 h-4 text-accent" />
                        <span className="text-[length:var(--text-small)] font-semibold">
                          {selectedAward.photoTypeLabel}
                        </span>
                      </div>
                      <span className="text-[length:var(--text-label)] font-mono text-white/80">
                        {selectedAward.certNumber}
                      </span>
                    </div>
                  </div>

                  {/* Certificate Citation & Metadata Box */}
                  <div className="p-6 rounded-xl border-2 border-double border-accent/30 bg-background/80 text-foreground">
                    <div className="flex flex-col items-center text-center mb-6">
                      <div className="p-3 rounded-full bg-accent/10 border border-accent/30 text-accent mb-2">
                        <Sparkles className="w-7 h-7" />
                      </div>
                      <span className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.2em] text-accent">
                        Official Award Photograph & Credential
                      </span>
                      <h2 className="font-serif text-[length:var(--text-h2)] italic text-foreground mt-1">
                        {selectedAward.title}
                      </h2>
                    </div>

                    {/* Citation text */}
                    <div className="my-4 text-center px-2 md:px-4">
                      <p className="text-[length:var(--text-small)] uppercase tracking-wider text-muted-foreground mb-1">
                        Awarded to
                      </p>
                      <h3 className="font-sans text-[length:var(--text-h3)] font-extrabold uppercase tracking-widest text-accent mb-3">
                        AMIT KILANIYA
                      </h3>
                      <p className="font-serif italic text-[length:var(--text-body)] leading-relaxed text-foreground/90">
                        "{selectedAward.citationText}"
                      </p>
                    </div>

                    {/* Issuer & Date Details */}
                    <div className="mt-6 pt-4 border-t border-border/40 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      <div>
                        <span className="text-[length:var(--text-label)] uppercase font-bold text-muted-foreground block">
                          Issuing Authority
                        </span>
                        <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                          {selectedAward.issuer}
                        </p>
                        <p className="text-[length:var(--text-label)] text-muted-foreground">
                          {selectedAward.location}
                        </p>
                      </div>

                      <div>
                        <span className="text-[length:var(--text-label)] uppercase font-bold text-muted-foreground block">
                          Date / Year
                        </span>
                        <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                          {selectedAward.dateStr}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[length:var(--text-label)] text-emerald-500 font-bold uppercase tracking-wider mt-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Authenticated Photograph
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-4 bg-muted/40 border-t border-border/30 flex items-center justify-between">
                  <span className="text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground font-mono">
                    SST MY LIFE • AMIT KILANIYA
                  </span>
                  <button
                    onClick={() => setSelectedAward(null)}
                    className="px-5 py-2 rounded-md bg-accent text-accent-foreground text-[length:var(--text-label)] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Close Viewer
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
