import { useId } from "react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import {
  Send,
  Mail,
  MapPin,
  Mic,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Loader2,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GetInTouchSectionProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

export default function GetInTouchSection({
  heavyTitle = "GET IN TOUCH &",
  serifTitle = "Speaking Inquiries",
  description = "Whether you are a reader, educator, student, or fellow collaborator, feel free to reach out for speaking engagements, literary discussions, or academic inquiries.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg?_wi=4",
  imageAlt = "Amit Kilaniya portrait",
  ariaLabel = "Get in touch and speaking inquiries contact form",
  className,
}: GetInTouchSectionProps) {
  const formId = useId();
  const form = useSiteForm();

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden bg-card/40 border-t border-border/50", className)}
    >
      {/* Radial accent background glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-accent/8 via-transparent to-transparent opacity-70" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,4vw,3.5rem)] flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3.5 flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] shadow-xs"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Connect & Collaborate</span>
          </motion.div>

          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" />

          {description && (
            <p className="mt-3 max-w-[36rem] text-pretty text-[length:var(--text-body)] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Main 2-Column Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
          {/* Left Column: Speaker Info & Profile Card (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Author Portrait Banner Card */}
            <div className="relative rounded-[var(--radius-card)] bg-card border border-border/80 shadow-md p-6 overflow-hidden flex flex-col justify-between">
              <div className="flex items-center gap-4 mb-5">
                <div className="relative shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 border-accent/40 shadow-md">
                  <Media src={imageSrc} alt={imageAlt} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-sans text-[length:var(--text-body-lg)] font-extrabold text-foreground">
                    Amit Kilaniya
                  </h3>
                  <p className="text-[length:var(--text-small)] text-accent font-medium">
                    Author · Debater · Class 11 Student
                  </p>
                  <p className="text-[length:var(--text-label)] text-accent/90 font-semibold mt-1">
                    (✍🏽 Pen name of Amit Kilaniya is Naksh Kilaniya)
                  </p>
                </div>
              </div>

              <blockquote className="italic text-[length:var(--text-small)] text-muted-foreground font-serif leading-relaxed border-l-2 border-accent/50 pl-3.5 mb-6">
                "Do good and have good in your life. Learning with purpose, leading with kindness, writing with heart."
              </blockquote>

              <div className="space-y-3 pt-4 border-t border-border/40 text-[length:var(--text-small)] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <span>Sikar, Rajasthan, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-4 h-4 text-accent shrink-0" />
                  <span>Matrix High School & Gurukripa Public School</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span>Inquiries for Events, Debating & Books</span>
                </div>
              </div>
            </div>

            {/* Speaking Topics & Collaboration Areas */}
            <div className="rounded-[var(--radius-card)] bg-card/60 border border-border/60 p-6 shadow-xs flex-1 flex flex-col justify-center">
              <h4 className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>Available For</span>
              </h4>
              
              <ul className="space-y-3.5 text-[length:var(--text-body)]">
                <li className="flex items-start gap-3">
                  <div className="p-1.5 rounded bg-accent/10 text-accent shrink-0 mt-0.5">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-foreground block text-[length:var(--text-small)]">School & Youth Speaking</span>
                    <span className="text-[length:var(--text-small)] text-muted-foreground">Keynote addresses on student leadership, debating, and SST.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="p-1.5 rounded bg-accent/10 text-accent shrink-0 mt-0.5">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-foreground block text-[length:var(--text-small)]">Literary & Book Discussions</span>
                    <span className="text-[length:var(--text-small)] text-muted-foreground">Discussions on environmental conservation and national heritage literature.</span>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Speaking Inquiries Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-[var(--radius-card)] bg-card border border-border/80 shadow-xl p-[clamp(1.5rem,3vw,2.5rem)] flex flex-col justify-between relative">
              <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
                {form.honeypot}

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${formId}-name`}
                    className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-foreground/80"
                  >
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-[var(--radius-button)] bg-background/80 border border-border/80 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${formId}-email`}
                      className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-foreground/80"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-[var(--radius-button)] bg-background/80 border border-border/80 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${formId}-type`}
                      className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-foreground/80"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id={`${formId}-type`}
                      name="inquiryType"
                      defaultValue="Speaking Engagement"
                      className="w-full px-4 py-3 rounded-[var(--radius-button)] bg-background/80 border border-border/80 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    >
                      <option value="Speaking Engagement">Speaking & Debating Event</option>
                      <option value="Literary Discussion">Book & Literary Discussion</option>
                      <option value="Academic Collaboration">Academic / School Inquiry</option>
                      <option value="General Inquiry">General Encouragement / Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${formId}-message`}
                    className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-foreground/80"
                  >
                    Message / Event Details <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    required
                    rows={4}
                    placeholder="Provide details regarding your event, inquiry, or message..."
                    className="w-full px-4 py-3 rounded-[var(--radius-button)] bg-background/80 border border-border/80 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                  />
                </div>

                {/* Form Action & Feedback Status */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-[length:var(--text-small)] uppercase tracking-wider shadow-md hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {form.sending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </button>

                  {form.sent && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium text-[length:var(--text-small)] bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-full"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Thank you! Your message has been sent successfully.</span>
                    </motion.div>
                  )}

                  {form.failed && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-destructive font-medium text-[length:var(--text-small)] bg-destructive/10 border border-destructive/30 px-4 py-2 rounded-full"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{form.error || "Message could not be sent. Please try again."}</span>
                    </motion.div>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
