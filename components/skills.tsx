"use client"

import { FadeIn, SlideUp } from "@/components/ui/motion-wrapper"

const skillCategories = [
    {
        title: "Product & Strategy",
        skills: [
            "Requirement Gathering",
            "PRD/BRD Authoring",
            "Roadmap Prioritization",
            "Stakeholder Management",
            "User Segmentation",
            "A/B Testing",
            "Agile/Scrum"
        ]
    },
    {
        title: "Analytics & Data",
        skills: ["SQL", "Excel", "Power BI", "Tableau", "AWS QuickSight", "Data Studio", "PostHog"]
    },
    {
        title: "Technical Fluency",
        skills: ["Python", "JavaScript", "TypeScript", "REST APIs", "Next.js", "AWS", "GCP"]
    },
    {
        title: "AI & Automation",
        skills: ["Prompt Engineering", "AI Agents", "LLM Applications", "n8n Workflow Automation"]
    },
    {
        title: "Tools",
        skills: ["Jira", "Confluence", "Notion", "ClickUp", "Hotjar", "Miro", "Git", "GitHub", "Postman"]
    },
    {
        title: "Soft Skills",
        skills: [
            "Stakeholder Communication",
            "Cross-functional Collaboration",
            "Analytical Thinking",
            "Prioritization",
            "Leadership"
        ]
    }
]

export function Skills() {
    return (
        <section id="skills" className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <FadeIn>
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Skills</h2>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {skillCategories.map((category, index) => (
                        <SlideUp key={index} delay={index * 0.1}>
                            <div className="h-full p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-colors shadow-sm">
                                <h3 className="text-lg font-semibold mb-4 text-primary">{category.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-md font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </SlideUp>
                    ))}
                </div>
            </div>
        </section>
    )
}
