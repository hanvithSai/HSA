"use client"

import Link from "next/link"
import { ExternalLink, BookOpen } from "lucide-react"
import { FadeIn, SlideUp } from "@/components/ui/motion-wrapper"
import { publications } from "@/lib/publications-data"

export function Publications() {
    return (
        <section id="publications" className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                <FadeIn>
                    <div className="text-center mb-12 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold">Publications</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Research work spanning AI-enabled aerial systems and reinforcement learning for autonomous decision-making.
                        </p>
                    </div>
                </FadeIn>

                <div className="space-y-6">
                    {publications.map((publication, index) => (
                        <SlideUp key={publication.doi} delay={index * 0.1}>
                            <article className="group p-6 md:p-8 rounded-2xl bg-background border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all">
                                <div className="flex gap-3 mb-4">
                                    <BookOpen className="h-5 w-5 text-primary shrink-0 mt-1" />
                                    <div className="space-y-3">
                                        <h3 className="text-lg md:text-xl font-bold leading-snug group-hover:text-primary transition-colors">
                                            {publication.title}
                                        </h3>

                                        <p className="text-sm text-muted-foreground">
                                            <span className="font-semibold text-foreground/90">{publication.authorRole}.</span>{" "}
                                            Published in{" "}
                                            <span className="italic">{publication.venue}</span>
                                        </p>

                                        <Link
                                            href={`https://doi.org/${publication.doi}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                                        >
                                            DOI: {publication.doi}
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </div>

                                <p className="text-muted-foreground leading-relaxed pl-8 text-sm md:text-base">
                                    {publication.description}
                                </p>
                            </article>
                        </SlideUp>
                    ))}
                </div>
            </div>
        </section>
    )
}
