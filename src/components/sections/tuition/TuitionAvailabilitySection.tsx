import { useState, useId } from "react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useSiteForm } from "@/components/kit/submitForm";
import Tuition3DBooksCanvas from "@/components/kit/Tuition3DBooksCanvas";
import {
  GraduationCap,
  BookOpen,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  Sparkles,
  User,
  Users,
  ShieldCheck,
  PhoneCall,
  MessageSquare,
  ArrowRight,
  Settings2,
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AvailabilityStatus = "open" | "limited" | "unavailable";

const STATUS_CONFIG: Record<
  AvailabilityStatus,
  {
    title: string;
    badgeText: string;
    description: string;
    badgeColor: string;
    dotColor: string;
    ringColor: string;
  }
> = {
  open: {
    title: "Tuition Enquiries Open",
    badgeText: "Tuition Enquiries Open",
    description:
      "Interested in tuition or academic guidance? Get in touch to enquire about current availability, suitable timings and further details.",
    badgeColor: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30",
    dotColor: "bg-emerald-500",
    ringColor: "border-emerald-500/40",
  },
  limited: {
    title: "Limited Availability",
    badgeText: "Limited Availability",
    description:
      "A few remaining slots are available for personalised guidance. Contact early to reserve your preferred timing for this academic term.",
    badgeColor: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
    dotColor: "bg-amber-500",
    ringColor: "border-amber-500/40",
  },
  unavailable: {
    title: "Currently Unavailable",
    badgeText: "Currently Unavailable",
    description:
      "Tuition batches are currently full. You can still submit your details below to join the waiting list for future session openings.",
    badgeColor: "bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30",
    dotColor: "bg-rose-500",
    ringColor: "border-rose-500/40",
  },
};

type TuitionAvailabilitySectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  subtitle?: string;
  initialStatus?: AvailabilityStatus;
  contactNumber?: string;
  ariaLabel?: string;
  className?: string;
};

export default function TuitionAvailabilitySection({
  heavyTitle = "LEARNING BEYOND THE CLASSROOM",
  serifTitle = "Academic Guidance & Personalised Learning",
  subtitle = "Explore opportunities for academic guidance and personalised learning.",
  initialStatus = "open",
  contactNumber = "+91 77260 97511",
  ariaLabel = "Tuition availability and academic guidance section",
  className,
}: TuitionAvailabilitySectionProps) {
  const [statusState, setStatusState] = useState<AvailabilityStatus>(initialStatus);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const formId = useId();
  const form = useSiteForm();

  const currentStatusConfig = STATUS_CONFIG[statusState];

  const scrollToForm = () => {
    const el = document.getElementById(`tuition-form-${formId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="tuition"
      aria-label={ariaLabel}
      className={cn(
        "relative py-[var(--section-space)] text-foreground overflow-hidden bg-background border-t border-border/50",
        className
      )}
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial from-accent/15 via-transparent to-transparent opacity-70 blur-3xl" />

      <div className="mx-auto w-[var(--container)] relative z-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] shadow-xs"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Academic Mentorship & SST</span>
          </motion.div>

          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />

          {subtitle && (
            <p className="mt-4 text-pretty text-[length:var(--text-body-lg)] text-muted-foreground font-serif leading-relaxed">
              "{subtitle}"
            </p>
          )}
        </div>

        {/* 2-Column Grid: Left (3D Visual & Availability Status Card) | Right (Form & Direct Phone) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {/* Interactive Availability Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="relative rounded-[var(--radius-card)] bg-card border border-border/80 p-6 md:p-8 shadow-md overflow-hidden flex flex-col justify-between group transition-all duration-300"
            >
              {/* Card Header & Status Badge */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent" />
                    <span className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      Status Centre
                    </span>
                  </div>

                  {/* Admin toggle indicator button */}
                  <button
                    type="button"
                    onClick={() => setIsAdminOpen(!isAdminOpen)}
                    title="Toggle Status Configurator"
                    className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground hover:text-foreground px-2.5 py-1 rounded-md bg-secondary/30 hover:bg-secondary border border-border/50 transition-colors"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </button>
                </div>

                {/* Status Switcher Panel for Admin */}
                {isAdminOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-5 p-3 rounded-lg bg-background/80 border border-border/60 text-xs space-y-2"
                  >
                    <p className="font-semibold text-foreground flex items-center justify-between">
                      <span>Status Configurator</span>
                      <span className="text-[10px] opacity-75 font-mono">Live Toggle</span>
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["open", "limited", "unavailable"] as AvailabilityStatus[]).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusState(st)}
                          className={cn(
                            "px-2 py-1.5 rounded text-[11px] font-medium transition-all text-center capitalize border",
                            statusState === st
                              ? "bg-accent text-accent-foreground border-accent font-bold shadow-xs"
                              : "bg-card text-muted-foreground border-border hover:text-foreground"
                          )}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Status Badge Display */}
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border mb-4 font-semibold text-xs tracking-wide shadow-xs transition-colors duration-300">
                  <span className="relative flex h-2.5 w-2.5">
                    {statusState === "open" && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span className={cn("relative inline-flex rounded-full h-2.5 w-2.5", currentStatusConfig.dotColor)} />
                  </span>
                  <span className={currentStatusConfig.badgeColor}>{currentStatusConfig.badgeText}</span>
                </div>

                <h3 className="font-sans text-[length:var(--text-h3)] font-extrabold text-foreground mb-3 leading-tight">
                  {currentStatusConfig.title}
                </h3>

                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  {currentStatusConfig.description}
                </p>
              </div>

              {/* Mentorship Highlights & CTA Button */}
              <div className="mt-8 pt-6 border-t border-border/50 space-y-5">
                <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                    <span>Social Science (SST)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span>Flexible Timings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent shrink-0" />
                    <span>Class 8 to 11 Arts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent shrink-0" />
                    <span>Debate & Oratory</span>
                  </div>
                </div>

                {/* Smooth Animated CTA Button */}
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[var(--radius-button)] bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all duration-300 shadow-md group-hover:shadow-lg"
                >
                  <span>Enquire for Tuition</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>

            {/* 3D Floating Books Scene Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-[var(--radius-card)] bg-card/60 border border-border/60 overflow-hidden shadow-sm flex flex-col justify-center relative min-h-[300px]"
            >
              <Tuition3DBooksCanvas className="h-[280px] w-full" />
              <div className="p-4 text-center border-t border-border/40 bg-card/80">
                <p className="text-xs text-muted-foreground font-serif italic">
                  Interactive 3D Stack of Academic Books & Mentorship Learning Modules
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contact Number Callout & Functional Enquiry Form (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Direct Contact Banner */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-[var(--radius-card)] bg-gradient-to-r from-accent/15 via-accent/5 to-transparent border border-accent/30 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="p-3.5 rounded-full bg-accent text-accent-foreground shrink-0 shadow-md">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-accent block">
                    Direct Telephonic & Academic Enquiry
                  </span>
                  <a
                    href={`tel:${contactNumber.replace(/\s+/g, "")}`}
                    className="font-sans text-[length:var(--text-h3)] font-extrabold text-foreground hover:text-accent transition-colors tracking-tight"
                  >
                    {contactNumber}
                  </a>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mt-0.5">
                    Available for phone calls & WhatsApp academic inquiries
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <a
                  href={`tel:${contactNumber.replace(/\s+/g, "")}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-button)] bg-accent text-accent-foreground font-semibold text-xs hover:opacity-90 transition-opacity shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-button)] bg-secondary text-secondary-foreground font-semibold text-xs hover:opacity-90 transition-opacity border border-border"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Fill Form</span>
                </button>
              </div>
            </motion.div>

            {/* Tuition Enquiry Form Card */}
            <motion.div
              id={`tuition-form-${formId}`}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-[var(--radius-card)] bg-card border border-border/80 p-6 md:p-8 shadow-md relative overflow-hidden"
            >
              <div className="mb-6 pb-4 border-b border-border/50">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-accent" />
                  <h3 className="font-sans text-[length:var(--text-h3)] font-bold text-foreground">
                    Tuition Enquiry Form
                  </h3>
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground">
                  Fill in the student and parent details below to check availability and register interest.
                </p>
              </div>

              {form.sent ? (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 px-6 text-center space-y-4 rounded-xl bg-accent/10 border border-accent/25"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-sans text-xl font-bold text-foreground">
                    Enquiry Received Successfully!
                  </h4>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out for tuition and academic guidance. Amit Kilaniya will review your details and respond shortly regarding availability and timing options.
                  </p>
                  <div className="pt-2">
                    <p className="text-xs text-accent font-semibold">
                      Direct Contact: {contactNumber}
                    </p>
                  </div>
                </motion.div>
              ) : (
                /* Active Form */
                <form onSubmit={form.onSubmit} className="space-y-4">
                  {form.honeypot}

                  {form.failed && (
                    <div className="p-3.5 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{form.error || "Unable to send enquiry. Please check your connection and try again."}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Student Name */}
                    <div className="space-y-1.5">
                      <label htmlFor={`studentName-${formId}`} className="block text-xs font-semibold text-foreground">
                        Student Name <span className="text-accent">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id={`studentName-${formId}`}
                          type="text"
                          name="studentName"
                          required
                          placeholder="Full Name of Student"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Parent / Guardian Name */}
                    <div className="space-y-1.5">
                      <label htmlFor={`parentName-${formId}`} className="block text-xs font-semibold text-foreground">
                        Parent / Guardian Name <span className="text-accent">*</span>
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id={`parentName-${formId}`}
                          type="text"
                          name="parentName"
                          required
                          placeholder="Parent or Guardian's Name"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Contact Number */}
                    <div className="space-y-1.5">
                      <label htmlFor={`contactNumber-${formId}`} className="block text-xs font-semibold text-foreground">
                        Contact Phone Number <span className="text-accent">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id={`contactNumber-${formId}`}
                          type="tel"
                          name="contactNumber"
                          required
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor={`email-${formId}`} className="block text-xs font-semibold text-foreground">
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id={`email-${formId}`}
                          type="email"
                          name="email"
                          required
                          placeholder="student/parent@example.com"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Class / Grade */}
                    <div className="space-y-1.5">
                      <label htmlFor={`classGrade-${formId}`} className="block text-xs font-semibold text-foreground">
                        Class / Grade <span className="text-accent">*</span>
                      </label>
                      <select
                        id={`classGrade-${formId}`}
                        name="classGrade"
                        required
                        className="w-full px-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      >
                        <option value="">Select Grade</option>
                        <option value="Class 8">Class 8</option>
                        <option value="Class 9">Class 9</option>
                        <option value="Class 10">Class 10</option>
                        <option value="Class 11 Arts/Humanities">Class 11 (Arts & Humanities)</option>
                        <option value="Class 12">Class 12</option>
                        <option value="Other">Other Grade</option>
                      </select>
                    </div>

                    {/* Subject of Interest */}
                    <div className="space-y-1.5">
                      <label htmlFor={`subject-${formId}`} className="block text-xs font-semibold text-foreground">
                        Subject of Interest <span className="text-accent">*</span>
                      </label>
                      <select
                        id={`subject-${formId}`}
                        name="subject"
                        required
                        className="w-full px-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      >
                        <option value="">Select Subject</option>
                        <option value="Social Science (SST)">Social Science (SST)</option>
                        <option value="History & Political Science">History & Political Science</option>
                        <option value="Debating & Public Speaking">Debating & Public Speaking</option>
                        <option value="General Academic Guidance">General Academic Guidance</option>
                        <option value="Multiple Subjects">Multiple Subjects</option>
                      </select>
                    </div>

                    {/* Preferred Timing */}
                    <div className="space-y-1.5">
                      <label htmlFor={`timing-${formId}`} className="block text-xs font-semibold text-foreground">
                        Preferred Timing <span className="text-accent">*</span>
                      </label>
                      <select
                        id={`timing-${formId}`}
                        name="timing"
                        required
                        className="w-full px-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      >
                        <option value="">Select Timing</option>
                        <option value="Afternoon (3 PM - 5 PM)">Afternoon (3 - 5 PM)</option>
                        <option value="Evening (5 PM - 7 PM)">Evening (5 - 7 PM)</option>
                        <option value="Evening (7 PM - 9 PM)">Evening (7 - 9 PM)</option>
                        <option value="Weekend Batches">Weekend Batches</option>
                        <option value="Flexible">Flexible Timings</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor={`message-${formId}`} className="block text-xs font-semibold text-foreground">
                      Message & Specific Learning Needs
                    </label>
                    <textarea
                      id={`message-${formId}`}
                      name="message"
                      rows={3}
                      placeholder="Mention any specific topics, goals, exam preparation needs, or preferred schedule..."
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius)] bg-background/80 border border-border/80 text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={form.sending}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[var(--radius-button)] bg-accent text-accent-foreground font-bold text-sm hover:opacity-90 transition-opacity shadow-md disabled:opacity-50 cursor-pointer"
                    >
                      {form.sending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Tuition Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
