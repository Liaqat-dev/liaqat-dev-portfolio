import {
    SiJavascript,
    SiTypescript,
    SiPython,
    SiNodedotjs,
    SiExpress,
    SiFastapi,
    SiReact,
    SiNextdotjs,
    SiAngular,
    SiMongodb,
    SiPostgresql,
    SiRedis,
    SiTailwindcss,
    SiGit,
    SiDocker,
    SiPostman,
} from "react-icons/si";

export const resume = {
    skills: [
        {name: "JavaScript", icon: SiJavascript, color: "#f7df1e"},
        {name: "TypeScript", icon: SiTypescript, color: "#3178c6"},
        {name: "Python", icon: SiPython, color: "#3776ab"},
        {name: "Node.js", icon: SiNodedotjs, color: "#68a063"},
        {name: "Express.js", icon: SiExpress, color: "#ffffff"},
        {name: "FastAPI", icon: SiFastapi, color: "#009688"},
        {name: "React", icon: SiReact, color: "#61dafb"},
        {name: "Next.js", icon: SiNextdotjs, color: "#ffffff"},
        {name: "Angular", icon: SiAngular, color: "#dd0031"},
        {name: "React Native", icon: SiReact, color: "#61dafb"},
        {name: "MongoDB", icon: SiMongodb, color: "#4db33d"},
        {name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1"},
        {name: "Redis", icon: SiRedis, color: "#ff4438"},
        {name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8"},
        {name: "Git", icon: SiGit, color: "#f1502f"},
        {name: "Docker", icon: SiDocker, color: "#2496ed"},
        {name: "Postman", icon: SiPostman, color: "#ff6c37"},
    ],

    projects: [
        {
            "name": "Dispatch Engine",
            "accent": "#f97316",
            "summary": "A multi-tenant delivery dispatch platform. Dispatchers price, publish and assign orders from a web console, drivers accept and complete them in a mobile app, and customers follow the delivery on a public tracking page.",
            "scene": "/projects/dispatch.svg",
            "alt": "Replay: a dispatcher publishes order 1043, Celery offers it to online drivers, a driver accepts it and the customer tracks it live",
            "points": [
                "Four apps in one Nx monorepo: an Angular dispatcher console, an Angular public tracking site, a React Native driver app and a FastAPI backend, sharing TypeScript domain types, API contracts and a typed HTTP client",
                "Delivery quotes built from zones, package categories and partner rates, with surcharges, after-hours and special-occasion pricing, and Canadian GST and PST",
                "Live driver positions in Redis, flushed in batches to a TimescaleDB location history with a configurable retention period",
                "Order offers and updates in real time over Pusher, plus Firebase push notifications sent by Celery workers",
                "Onboarding with document review, driver payment groups and payouts, proof of delivery and incident reports",
                "Unit and integration tests for the API, and one docker compose up to start the database, Redis, API, workers and both web apps"
            ],
            "stack": [
                "Angular",
                "React Native",
                "Expo",
                "FastAPI",
                "PostgreSQL",
                "TimescaleDB",
                "Redis",
                "Celery",
                "Pusher",
                "Firebase",
                "Nx",
                "Docker"
            ]
        },
        {
            "name": "GuardGo",
            "accent": "#22c55e",
            "summary": "A mobile app for security staffing that covers a job from request to invoice. Clients request guards for their sites, security providers staff the work, and guards accept offers and run their shifts from their phone.",
            "scene": "/projects/guardgo.svg",
            "alt": "Replay: a guard checks in inside the site geofence, the client confirms the arrival and the guard starts the shift",
            "points": [
                "Separate areas for clients, providers, guards and platform admins, each with its own dashboard and navigation",
                "Multi-step onboarding for each role, covering sites, licences, training, insurance and document uploads, followed by account review",
                "Location-based check-in against a geofence set for each site, then arrival confirmation, shift start and check-out",
                "Shift planning with a calendar, rosters that copy to upcoming shifts, and time zones set per shift plan",
                "Job offers that guards accept or decline, guard invites and coverage areas for providers, and invoices",
                "Push notifications, light and dark themes that match the web client, and signed Android release builds"
            ],
            "stack": [
                "React Native",
                "Expo",
                "Tailwind CSS",
                "Firebase",
                "TypeScript"
            ]
        },
        {
            "name": "Orion Intelligence Mobile",
            "accent": "#3b82f6",
            "status": "In development",
            "summary": "The iOS and Android companion to the Orion Intelligence web platform. Security analysts use it to search threat intelligence, such as data breaches, exploits and threat actors, and read full reports from their phone.",
            "scene": "/projects/orion.svg",
            "alt": "Replay: sign-in asks for a two-factor code, the token is saved to the Keychain and refreshed before the 30-minute expiry",
            "points": [
                "Deep Search across every intelligence module at once, and a separate indicator search for domains, emails, IP addresses and usernames with its own query builder",
                "Nine intelligence modules, including data breaches, exploits, social, and actors and malware, each with its own search and filters",
                "Full reports with AI summaries and export to PDF, CSV or STIX JSON",
                "Sign-in with two-factor authentication, email verification, password reset and account recovery",
                "Sessions that refresh before the 30-minute token expires, with tokens in the iOS Keychain and Android Keystore. Going offline or a server error never signs a user out",
                "Modules that follow the user's licences, and account settings that follow their role"
            ],
            "stack": [
                "React Native",
                "Expo",
                "Tailwind CSS",
                "TypeScript"
            ]
        },
        {
            "name": "SubKeyStore",
            "accent": "#14b8a6",
            "summary": "A storefront and private back office for a digital-tools reseller. Customers browse plans and order through WhatsApp, while the seller manages products, suppliers, costs and leads in one panel.",
            "scene": "/projects/subkeystore.svg",
            "alt": "Replay: a customer picks a plan and orders on WhatsApp, the server counts the click and redirects, and the seller sees it in the panel",
            "points": [
                "A server-rendered catalog with product variants, offers, categories and WhatsApp ordering that works without JavaScript",
                "Supplier costs tracked per variant, so the panel shows the margin on each product",
                "An order ledger with payouts and funds, and leads captured from contact and restock requests",
                "Guides written in Markdown, with scheduling, an RSS feed, structured data, and view and click counts",
                "Custom roles with view, add, edit and delete permissions, email invites and a permission check on every API route",
                "React Router and Express running as one Node app, with Prisma on PostgreSQL and unit tests for the core logic"
            ],
            "stack": [
                "React",
                "React Router",
                "Express",
                "Prisma",
                "PostgreSQL",
                "Tailwind CSS",
                "TypeScript"
            ]
        },
        {
            "name": "Al-Hamd CMS",
            "accent": "#e5484d",
            "summary": "A college management system for attendance, fees, exams and salaries. Staff and students each get their own portal, and the public website is built from the same database.",
            "scene": "/projects/alhamd.svg",
            "alt": "Replay: a teacher marks attendance for ICS 11, Express upserts one Attendance row per student, and the student sees it on their portal",
            "points": [
                "Daily attendance for students and teachers, with class registers and reports",
                "Monthly fee challans generated per student or for a whole class, with PDF downloads, partial payments and overdue tracking",
                "Exams, marks and monthly report cards, which students can view and download as PDFs",
                "Teacher salary calculation and payment records, timetables, announcements and student documents",
                "Role-based permissions for staff, and a student portal laid out like an app on mobile",
                "A public landing site that staff edit and redeploy from the admin panel"
            ],
            "stack": [
                "React",
                "Vite",
                "Express",
                "Prisma",
                "PostgreSQL",
                "Tailwind CSS"
            ]
        }
    ],

    openSource: [
        {
            "name": "ResuCraft",
            "note": "Resume builder with its own client and API server",
            "href": "https://resucraft-client.vercel.app",
            "stack": "TypeScript, Node.js"
        },
        {
            "name": "Apex Plus",
            "note": "Static website, live on Vercel",
            "href": "https://apex-plus.vercel.app",
            "stack": "HTML, CSS"
        },
        {
            "name": "RISEBLOG",
            "note": "Blogging platform",
            "href": "https://github.com/Liaqat-dev/RISEBLOG",
            "stack": "TypeScript"
        },
        {
            "name": "ImgToWebp",
            "note": "Converts images to WebP",
            "href": "https://github.com/Liaqat-dev/ImgToWebp",
            "stack": "JavaScript"
        },
        {
            "name": "Portfolio",
            "note": "This site",
            "href": "https://github.com/Liaqat-dev/liaqat-dev-portfolio",
            "stack": "TypeScript"
        }
    ],
}
