"use client"

import { useRef } from "react"
import { FadeIn } from "@/components/ui/motion-wrapper"
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"

interface Experience {
    role: string
    company: string
    period: string
    type: string
    responsibilities: string[]
    project?: {
        name: string
        description: string
        details: string[]
    }
}

const experience: Experience[] = [
    {
        role: "Product Intern",
        company: "NxtPe Development India PVT. LTD.",
        period: "FEB 2026 - MAR 2026",
        type: "Remote",
        responsibilities: [
            "Prototyped a campaign analytics dashboard, reducing manual reporting by 80% through visibility into key KPIs like CTR, delivery rate, and campaign status, enabling data-driven decision-making across merchant accounts",
            "Improved customer engagement by 25% across 4 enterprise merchants by cleaning and validating datasets in Excel, executing targeted WhatsApp and SMS campaigns (avg 7/week), and A/B testing messaging",
            "Segmented 10,000+ users into behavioral cohorts and analyzed 12+ months of USSD payment transaction data to identify conversion opportunities and inform campaign strategy",
            "Owned merchant operations workflows end-to-end, improving issue turnaround time by 30% through a centralized request-tracking system, and presented 3+ scalable product enhancement proposals to internal stakeholders based on recurring merchant pain points and operational feedback"
        ]
    },
    // {
    //     role: "AI Intern",
    //     company: "Infosys Springboard",
    //     period: "OCT 2025 - NOV 2025",
    //     type: "Remote",
    //     responsibilities: [
    //         "Contributed to TraceFinder — a forensic scanner identification project focused on extracting scanner-specific artifacts and training classifiers to identify source scanners.",
    //         "Implemented preprocessing and feature extraction pipelines, experimented with FFT/Wavelet features and PRNU, and evaluated model performance with confusion matrices and explainability tools."
    //     ],
    //     project: {
    //         name: "TraceFinder — Forensic Scanner Identification",
    //         description: "Identify the source scanner used to scan a document/image by learning scanner-specific noise and artifact patterns for use in digital forensics, document authentication, and legal evidence verification.",
    //         details: [
    //             "Project goal: extract scanner-specific features (noise patterns, FFT/PRNU, texture descriptors) and train classifiers (CNN / RF / SVM) to distinguish multiple scanners.",
    //             "Use cases include Digital Forensics, Document Authentication, and Legal Evidence Verification.",
    //             "Roadmap: data collection & preprocessing → feature engineering & baseline models → CNN & explainability → simple UI deployment (Streamlit).",
    //             "Expected outcome: model distinguishing 3–5 scanners with visualizations (confusion matrix, SHAP/Grad-CAM), and optional upload UI returning predicted scanner with confidence.",
    //             "Dataset: Kaggle + optional manually collected scans; evaluation focused on accuracy, precision, recall, F1, and robustness."
    //         ]
    //     }
    // },
    {
        role: "Product Engineer Intern",
        company: "Australian Institute of Advanced Technologies (AIAT)",
        period: "JUL 2025 - OCT 2025",
        type: "Remote",
        responsibilities: [
            "Evaluated build-vs-buy options for an LMS by authoring BRD/PRD documentation and analyzing cost (INR 10L), timelines, and usage, recommending a subscription-based solution",
            "Led end-to-end delivery of the AIAT India website, coordinating designers and developers to launch to production, driving a 25% increase in user engagement and 5,000+ impressions within the first 2 months",
            "Improved content production efficiency by 65% by orchestrating a human-in-the-loop AI video generation workflow using Synthesia for curriculum engineering"
        ]
    },
    {
        role: "Software Engineering Intern",
        company: "ByteCounsel PVT. LTD.",
        period: "Jan 2025 - MAR 2025",
        type: "Remote",
        responsibilities: [
            "Designed and developed the Gaveled landing page, a legal tech services platform, using Next.js, TypeScript, and Tailwind CSS, increasing site traffic by 60% within the first month while reducing image asset size by 92%",
            "Partnered with product and engineering to define user journey validation criteria for an AI-driven CI/CD testing agent (Browser-Use framework, Python, Playwright, LLMs), reducing deployment errors by 25% and surfacing release-quality issues before rollout"
        ]
    }
]

const TextReveal = ({ text, className }: { text: string; className?: string }) => {
    return (
        <span className={`inline ${className ?? ""}`}>
            {text.split(" ").map((word, i) => (
                <span key={i} className="inline-block mr-1">
                    <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.4,
                            delay: i * 0.05,
                            ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </span>
    )
}

const ExperienceCard = ({ job, index }: { job: Experience; index: number }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { margin: "-20% 0px -20% 0px" })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0.2, filter: "blur(4px)" }}
            animate={isInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0.2, filter: "blur(4px)" }}
            transition={{ duration: 0.5 }}
            className="flex flex-row items-start group relative"
        >
            {/* Timeline Dot */}
            <div
                className="absolute left-[-6px] md:left-[26px] mt-8 h-4 w-4 rounded-full border-[3px] ring-4 ring-background shadow-[0_0_0_4px_rgba(var(--background))] z-20 transition-all duration-500"
                style={{
                    backgroundColor: isInView ? "hsl(var(--primary))" : "hsl(var(--background))",
                    borderColor: isInView ? "hsl(var(--primary))" : "hsl(var(--border))",
                    transform: isInView ? "scale(1.2)" : "scale(1)"
                }}
            />

            {/* Content Card */}
            <div className="pl-8 md:pl-20 w-full">
                <div className={`relative p-6 md:p-8 rounded-3xl border transition-all duration-500 ${isInView ? 'bg-secondary/10 border-primary/20 shadow-lg' : 'bg-transparent border-transparent'}`}>
                    {/* Header */}
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold mb-1">
                            <TextReveal text={job.role} />
                        </h3>
                        <div className="text-lg font-medium text-foreground/80 mb-3 block">
                            <TextReveal text={job.company} className="text-primary" />
                        </div>

                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground font-medium">
                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-background border border-border/50">
                                <Calendar className="h-3.5 w-3.5" /> {job.period}
                            </span>
                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-background border border-border/50">
                                <MapPin className="h-3.5 w-3.5" /> {job.type}
                            </span>
                        </div>
                    </div>

                    {/* Responsibilities */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        viewport={{ once: false }}
                        className="space-y-4"
                    >
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                            <Briefcase className="h-3.5 w-3.5" /> Key Responsibilities
                        </h4>
                        <ul className="space-y-3">
                            {job.responsibilities.map((resp, i) => (
                                <li key={i} className="flex gap-3 text-sm md:text-base leading-relaxed text-foreground/90">
                                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                    <span>{resp}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Optional Project Section */}
                    {job.project && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            viewport={{ once: false }}
                            className="mt-6 pt-6 border-t border-border/50"
                        >
                            <div className="p-5 rounded-2xl bg-background/50 border border-primary/10">
                                <h4 className="font-bold text-base flex items-center gap-2 text-primary mb-2">
                                    Project: <span className="text-foreground">{job.project.name}</span>
                                </h4>
                                <p className="text-sm text-muted-foreground italic mb-4">
                                    {job.project.description}
                                </p>
                                <div className="space-y-2">
                                    {job.project.details.map((detail, i) => (
                                        <div key={i} className="flex gap-2 text-sm text-foreground/80 pl-2 border-l-2 border-primary/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0" />
                                            {detail}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    )
}

export function WorkExperience() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

    return (
        <section id="experience" className="py-20 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                <FadeIn>
                    <div className="flex flex-col items-center mb-16 space-y-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Experience</h2>
                        <div className="h-1 w-20 bg-primary rounded-full" />
                    </div>
                </FadeIn>

                <div className="relative pl-8 md:pl-0" ref={containerRef}>
                    {/* Static Line (Base) - Left Aligned */}
                    <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[3px] bg-secondary" />

                    {/* Glowing Scroll Line - Left Aligned */}
                    <motion.div
                        style={{ height }}
                        className="absolute left-0 md:left-8 top-0 w-[3px] bg-gradient-to-b from-primary via-purple-500 to-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.6)] z-10 origin-top"
                    />

                    <div className="space-y-16 pt-4">
                        {experience.map((job, index) => (
                            <ExperienceCard key={index} job={job} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
