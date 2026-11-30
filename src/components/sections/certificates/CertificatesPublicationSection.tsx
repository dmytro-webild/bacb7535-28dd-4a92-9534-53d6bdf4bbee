import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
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
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CertificateCategory = "all" | "sports" | "it" | "leadership";

export interface CertificateItem {
  id: string;
  certNumber: string;
  title: string;
  category: CertificateCategory;
  categoryLabel: string;
  issuer: string;
  location: string;
  year: string;
  dateStr: string;
  badge: string;
  description: string;
  skills: string[];
  accentColor: string;
  badgeBg: string;
  icon: typeof Trophy;
  citationText: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-football-2023",
    certNumber: "GPS-SPO-2023-FTB09",
    title: "Football Championship Excellence Certificate",
    category: "sports",
    categoryLabel: "Sports Certificate",
    issuer: "Gurukripa Public School",
    location: "Baori, Reengus, Sikar",
    year: "2023",
    dateStr: "Annual Sports Meet 2023",
    badge: "Sports Excellence",
    description: "Awarded for exceptional teamwork, sportsmanship, and outstanding performance in school football tournaments.",
    skills: ["Team Leadership", "Tactical Football", "Athletic Endurance", "Sportsmanship"],
    accentColor: "border-amber-500/50 text-amber-400",
    badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    icon: Trophy,
    citationText: "This certificate of honour is officially presented to AMIT KILANIYA for exemplary performance, physical discipline, and outstanding team coordination in the Football Championship at Gurukripa Public School.",
  },
  {
    id: "cert-rscit-2024",
    certNumber: "RKCL-RSCIT-2024-8942",
    title: "RS-CIT Digital IT Literacy Certificate",
    category: "it",
    categoryLabel: "IT & Computer Certificate",
    issuer: "RKCL & Vardhman Mahaveer Open University (VMOU Kota)",
    location: "Rajasthan State IT Authority",
    year: "2024",
    dateStr: "State IT Certification 2024",
    badge: "Official IT Credential",
    description: "Certified state-level qualification in Computer Systems, MS Office Suite, Digital Literacy, Internet Security, and E-Governance.",
    skills: ["Computer Fundamentals", "MS Office Proficiency", "Digital Security", "E-Governance & Web"],
    accentColor: "border-sky-500/50 text-sky-400",
    badgeBg: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    icon: Laptop,
    citationText: "Rajasthan State Certificate in Information Technology (RS-CIT) awarded to AMIT KILANIYA upon successfully mastering Computer Operating Systems, Software Productivity Tools, Information Security, and Digital Governance Applications.",
  },
  {
    id: "cert-athletics-2024",
    certNumber: "GPS-ATH-2024-TRK14",
    title: "Track & Athletics Championship Certificate",
    category: "sports",
    categoryLabel: "Sports Certificate",
    issuer: "Gurukripa Public School",
    location: "Baori, Reengus, Sikar",
    year: "2024",
    dateStr: "Athletics Meet 2024",
    badge: "Athletics Merit",
    description: "Recognized for speed, stamina, track event dedication, and inspiring spirit during annual athletics meets.",
    skills: ["Sprint & Distance Running", "Physical Fitness", "Resilience", "Competitive Spirit"],
    accentColor: "border-orange-500/50 text-orange-400",
    badgeBg: "bg-orange-500/10 text-orange-400 border-orange-500/30",
    icon: Medal,
    citationText: "Awarded to AMIT KILANIYA for outstanding athletic achievements, stamina, and exemplary speed during track & field events at Gurukripa Public School.",
  },
  {
    id: "cert-sports-it-2025",
    certNumber: "GPS-DUAL-2025-SIT01",
    title: "Sports & IT Combined Merit Certificate",
    category: "it",
    categoryLabel: "Sports & IT Certificate",
    issuer: "Gurukripa Public School",
    location: "Baori, Reengus, Sikar",
    year: "2025",
    dateStr: "Special Commendation 2025",
    badge: "Dual Merit Achievement",
    description: "Special commendation certificate awarded for demonstrating dual distinction in athletic sports discipline and IT proficiency.",
    skills: ["Digital & Physical Balance", "IT Applications", "Competitive Sports", "All-Round Merit"],
    accentColor: "border-emerald-500/50 text-emerald-400",
    badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    icon: Award,
    citationText: "Special Certificate of Commendation conferred upon AMIT KILANIYA for achieving high distinction across both sports athletic discipline and Information Technology competencies.",
  },
  {
    id: "cert-monitor-2025",
    certNumber: "MHS-LEAD-2025-MON04",
    title: "Class Monitor & Leadership Certificate",
    category: "leadership",
    categoryLabel: "Leadership Certificate",
    issuer: "Matrix High School & Gurukripa Public School",
    location: "Sikar & Baori, Rajasthan",
    year: "2023 - 2025",
    dateStr: "Classes 8, 9, 10 & 11",
    badge: "Leadership & Governance",
    description: "Official recognition for serving as Class Monitor across consecutive academic years, leading peer discipline and student activities.",
    skills: ["Classroom Governance", "Public Speaking", "Event Management", "Peer Leadership"],
    accentColor: "border-purple-500/50 text-purple-400",
    badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    icon: ShieldCheck,
    citationText: "Certificate of Honor presented to AMIT KILANIYA for outstanding leadership, discipline, peer support, and organizational responsibility as elected Class Monitor.",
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
  heavyTitle = "ACHIEVEMENT",
  serifTitle = "Certificates & Credentials",
  description = "Official publications of sports, IT, digital literacy (RS-CIT), and academic leadership certificates earned by Amit Kilaniya.",
  ariaLabel = "Achievement certificates publication section",
  className,
}: CertificatesPublicationSectionProps) {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CertificateCategory>("all");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const filteredCertificates = CERTIFICATES.filter(
    (cert) => activeTab === "all" || cert.category === activeTab || (activeTab === "it" && cert.category === "it")
  );

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      {/* Background visual accents */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-accent/5 via-transparent to-transparent opacity-60" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Credentials & Publications</span>
          </div>
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />
          {description && (
            <p className="mt-4 max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-card/80 border border-border/60 backdrop-blur-md">
            {[
              { id: "all", label: "All Certificates", icon: Layers },
              { id: "sports", label: "Sports Certificates", icon: Trophy },
              { id: "it", label: "IT & RS-CIT Credentials", icon: Laptop },
              { id: "leadership", label: "Leadership Merit", icon: ShieldCheck },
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

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(1.25rem,2.5vw,2rem)]">
          {filteredCertificates.map((cert, index) => {
            const IconComponent = cert.icon;
            return (
              <motion.div
                key={cert.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.19, 1, 0.22, 1] }}
                className="group relative flex flex-col justify-between rounded-[var(--radius-card)] bg-card/70 border border-border/60 hover:border-accent/60 backdrop-blur-md overflow-hidden transition-all duration-300 shadow-md hover:shadow-xl"
              >
                {/* Certificate Decorative Header Ribbon */}
                <div className="relative p-[clamp(1.25rem,2vw,1.75rem)] pb-4 border-b border-border/40 bg-gradient-to-br from-card/90 to-card/40">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className={cn("px-2.5 py-1 rounded-md text-[length:var(--text-label)] font-bold uppercase tracking-wider border", cert.badgeBg)}>
                      {cert.badge}
                    </span>
                    <span className="text-[length:var(--text-label)] font-mono text-muted-foreground/80 tracking-wider">
                      {cert.year}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={cn("p-2.5 rounded-xl border shrink-0 bg-background/50", cert.accentColor)}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[length:var(--text-label)] text-accent font-semibold uppercase tracking-wider">
                        {cert.categoryLabel}
                      </p>
                      <h3 className="font-sans text-[length:var(--text-body-lg)] font-bold text-foreground leading-tight uppercase tracking-tight group-hover:text-accent transition-colors duration-200">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Certificate Body Details */}
                <div className="p-[clamp(1.25rem,2vw,1.75rem)] flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[length:var(--text-small)] font-medium text-foreground/90 mb-2">
                      <Building2 className="w-4 h-4 text-accent shrink-0" />
                      <span>{cert.issuer}</span>
                    </div>

                    <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground mb-4">
                      {cert.description}
                    </p>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {cert.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded bg-muted/60 border border-border/40 text-[length:var(--text-label)] font-medium text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certificate Footer Action */}
                  <div className="pt-4 border-t border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[length:var(--text-label)] text-emerald-500 font-semibold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Document</span>
                    </div>

                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground text-[length:var(--text-label)] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Publish & View</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal Certificate Publication View */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                className="relative w-full max-w-2xl bg-card border-2 border-accent/40 rounded-[var(--radius-card)] shadow-2xl overflow-hidden p-6 md:p-8"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-muted/80 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                  aria-label="Close certificate modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Certificate Document Visual Frame */}
                <div className="relative p-6 md:p-8 rounded border-4 border-double border-accent/30 bg-background/90 text-foreground">
                  {/* Watermark Emblem */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                    <Award className="w-64 h-64 text-accent" />
                  </div>

                  {/* Top Seal Header */}
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className="p-3 rounded-full bg-accent/10 border border-accent/30 text-accent mb-3">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <span className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.2em] text-accent">
                      Official Certificate of Achievement
                    </span>
                    <h2 className="font-serif text-[length:var(--text-h2)] italic text-foreground mt-1">
                      {selectedCert.title}
                    </h2>
                    <span className="text-[length:var(--text-label)] font-mono text-muted-foreground tracking-widest mt-1">
                      Credential Ref ID: {selectedCert.certNumber}
                    </span>
                  </div>

                  {/* Formal Citation Text */}
                  <div className="my-6 text-center px-2 md:px-6">
                    <p className="text-[length:var(--text-small)] uppercase tracking-wider text-muted-foreground mb-2">
                      This official certificate is published for
                    </p>
                    <h3 className="font-sans text-[length:var(--text-h3)] font-extrabold uppercase tracking-widest text-accent mb-4">
                      AMIT KILANIYA
                    </h3>
                    <p className="font-serif italic text-[length:var(--text-body-lg)] leading-relaxed text-foreground/90">
                      "{selectedCert.citationText}"
                    </p>
                  </div>

                  {/* Issuer & Metadata */}
                  <div className="mt-8 pt-6 border-t border-border/40 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div>
                      <span className="text-[length:var(--text-label)] uppercase font-bold text-muted-foreground block">
                        Issuing Authority & Institution
                      </span>
                      <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                        {selectedCert.issuer}
                      </p>
                      <p className="text-[length:var(--text-label)] text-muted-foreground">
                        {selectedCert.location}
                      </p>
                    </div>

                    <div>
                      <span className="text-[length:var(--text-label)] uppercase font-bold text-muted-foreground block">
                        Date & Year of Publication
                      </span>
                      <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                        {selectedCert.dateStr}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[length:var(--text-label)] text-emerald-500 font-bold uppercase tracking-wider mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Authenticated Credential
                      </span>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="mt-6 pt-4 border-t border-border/20 flex items-center justify-between">
                    <span className="text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground font-mono">
                      Published on Official Site
                    </span>
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="btn-primary text-[length:var(--text-label)] py-1.5 px-4"
                    >
                      Close Certificate
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
