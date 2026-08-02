
export interface Project {
    slug: string;
    title: string;
    description: string;
    tags: string[];
    link?: string;
    github: string;
    problemStatement: string;
    techStack: string[];
    howItWorks: string[];
    gallery: { img: string; title: string }[];
    featured?: boolean;
}

export const projects: Project[] = [
    {
        slug: "transitops",
        title: "TransitOps",
        description:
            "End-to-end transport operations platform that digitizes vehicle, driver, dispatch, maintenance, and expense management with strict business rules and operational analytics.",
        tags: ["MERN", "React 19", "Express 5", "MongoDB", "RBAC", "Product"],
        techStack: [
            "React 19",
            "Vite 8",
            "Tailwind CSS v4",
            "React Router v7",
            "Recharts",
            "Node.js",
            "Express 5",
            "MongoDB",
            "Mongoose 9",
            "JWT",
            "RBAC",
            "bcrypt",
            "Node-cron",
            "GitHub Actions",
            "Docker",
            "Vercel",
            "Render",
            "MongoDB Atlas"
        ],
        link: "https://transitops-han.vercel.app",
        github: "https://github.com/hanvithSai/TransitOps",
        problemStatement:
            "Fleet operators often rely on fragmented spreadsheets and manual processes for vehicles, drivers, dispatch, maintenance, and expenses — leading to compliance gaps, data integrity issues, and limited visibility for fleet managers, safety officers, and finance analysts.",
        howItWorks: [
            "Driver Management: track qualifications, employment status, and automate license expiry tracking for continuous regulatory compliance.",
            "Vehicle Lifecycle Management: manage fleet inventory, capacity, odometer readings, and status — vehicles with history are retired (not hard-deleted) to preserve trip, maintenance, fuel, and expense records.",
            "Trip Dispatch & Tracking: assign drivers and vehicles to trips; monitor cargo weights, planned vs actual distances, fuel consumption, and revenue.",
            "Maintenance Workflow: track repair activities, costs, and vehicle downtime to optimize fleet health and longevity.",
            "Operational Expenses: record fuel purchases, tolls, and general expenses linked directly to specific trips or vehicles.",
            "Dashboard & Analytics: surface fleet utilization, active trips, and critical KPIs for operational decision-making.",
            "Financial Reporting: generate and export operational cost and ROI reports in CSV format for finance analysts.",
            "Shipped MVP Phases 1–8 to production on Vercel + Render + MongoDB Atlas with GitHub Actions CI (8 backend suites / 53 tests) and role-based access for admins, fleet managers, drivers, safety officers, and financial analysts."
        ],
        gallery: [
            { img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957", title: "Fleet Operations Dashboard" },
            { img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d", title: "Trip Dispatch & Tracking" },
            { img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d", title: "Fleet & Logistics Management" }
        ],
        featured: true
    },
    {
        slug: "resumescreener",
        title: "ResumeScreener - Autonomous Resume Evaluator",
        description: "Configurable candidate evaluation framework with modular AI-powered screening workflows using OpenAI, Gemini, and n8n.",
        tags: ["n8n", "OpenAI", "Gemini", "AI Agents", "Product"],
        techStack: ["n8n", "OpenAI", "Gemini", "Python", "Workflow Automation"],
        github: "https://github.com/hanvithSai/resumescreener.git",
        problemStatement:
            "Recruiters spend significant time manually screening resumes, leading to inconsistent evaluations and slow hiring cycles.",
        howItWorks: [
            "Translated recruiter hiring workflows into a configurable candidate evaluation framework for role-specific, explainable resume assessments.",
            "Crafted a modular screening workflow integrating resume parsing, candidate matching, scoring, and feedback generation for auditable evaluations.",
            "Automated AI-powered resume evaluation using OpenAI, Gemini, and n8n, reducing manual screening effort by 75% while processing 100+ resumes per run in approximately 15 seconds each."
        ],
        gallery: [
            { img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4", title: "Screening Workflow" },
            { img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40", title: "Evaluation Dashboard" },
            { img: "https://images.unsplash.com/photo-1521791136064-7986c2920216", title: "Candidate Scoring" }
        ],
        featured: true
    },
    {
        slug: "suma-audience-engagement",
        title: "Suma - Audience Engagement Platform",
        description: "Real-time audience engagement platform for live events with polls, quizzes, Q&A, chat, and AI-powered moderation at scale.",
        tags: ["Next.js", "Product", "Real-time", "AI Moderation"],
        techStack: ["Next.js", "TypeScript", "Supabase", "Ably", "MongoDB", "PostgreSQL"],
        github: "https://github.com/hanvithSai/suma.git",
        problemStatement:
            "Low audience participation is a key challenge in live events, limiting interaction between speakers and attendees.",
        howItWorks: [
            "Identified low audience participation as a key challenge in live events and designed an engagement platform centered around interactive experiences including polls, quizzes, Q&A, and chat.",
            "Defined product requirements balancing user experience, scalability, and real-time responsiveness, supporting up to 1M concurrent users with sub-200 ms latency.",
            "Prioritized AI-powered moderation and anonymous participation over new engagement features, judging trust and safety as prerequisites for adoption at scale."
        ],
        gallery: [
            { img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87", title: "Event Dashboard" },
            { img: "https://images.unsplash.com/photo-1551818255-e6e10975bc17", title: "Live Polls" },
            { img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7", title: "Audience View" }
        ],
        featured: true
    },
    {
        slug: "whimsical-frames",
        title: "Whimsical Frames",
        description: "Implemented a MERN stack web app for novice users to create personalized event stories with templates and live editing.",
        tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
        techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Cloudinary"],
        link: "#",
        github: "https://github.com/hanvithSai/whimsical-frames.git",
        problemStatement: "Creating personalized, visually appealing event stories or invitations usually requires design skills or complex software, which many users lack.",
        howItWorks: [
            "Users sign up and choose an event type (e.g., birthday, wedding).",
            "They select from a library of pre-designed templates.",
            "A live editor allows them to upload images, change text, and adjust layout.",
            "The final story can be published and shared via a link."
        ],
        gallery: [
            { img: 'https://images.unsplash.com/photo-1513151233558-d860c5398176', title: 'Template Selection' },
            { img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8', title: 'Editor' },
            // { img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32', title: 'Preview' }
        ]
    },
    {
        slug: "shrubyvore-gardening-guide",
        title: "Shrubyvore - Gardening Guide Website",
        description: "Designed a gardening guide website for indoor and outdoor plant care with user registration and personalized content.",
        tags: ["React.js", "Node.js", "MongoDB"],
        techStack: ["React.js", "Node.js", "MongoDB", "JWT Auth"],
        link: "#",
        github: "https://github.com/hanvithSai/shrubyvore.git",
        problemStatement: "New plant owners often struggle to find reliable, organized care instructions for their specific plants, leading to poor plant health.",
        howItWorks: [
            "Users browse a database of plants categorized by type (indoor, outdoor, etc.).",
            "They can register an account to save their favorite plants.",
            "Detailed guides provide watering schedules, sunlight requirements, and troubleshooting tips.",
            "Users can track the growth and health of their own garden."
        ],
        gallery: [
            { img: 'https://images.unsplash.com/photo-1416879895648-51d4970615f4', title: 'Plant Database' },
            { img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735', title: 'Care Guide' },
            { img: 'https://images.unsplash.com/photo-1520412092551-125434190219', title: 'User Profile' }
        ]
    }
];

export function getAllProjects(): Project[] {
    return projects;
}

export function getFeaturedProjects(): Project[] {
    return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug);
}
