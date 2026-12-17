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
            "summary": "A multi-tenant delivery dispatch system. Dispatchers assign and track orders, customers follow their delivery on a public tracking page and drivers work from a mobile app.",
            "scene": "/projects/dispatch.svg",
            "alt": "Replay: a dispatcher publishes order 1043, Celery offers it to online drivers, a driver accepts it and the customer tracks it live",
            "points": [
                "Four apps in one Nx monorepo: an Angular dispatcher console, an Angular public tracking site, a React Native driver app and a FastAPI backend",
                "Shared TypeScript domain types, API contracts and a typed HTTP client used by every app",
                "Background jobs on Redis and Celery, and push notifications to drivers through Firebase Cloud Messaging",
                "A single docker compose up starts PostgreSQL, Redis, the API, migrations and both web apps"
            ],
            "stack": [
                "Angular",
                "React Native",
                "Expo",
                "FastAPI",
                "PostgreSQL",
                "Redis",
                "Celery",
                "Firebase",
                "Nx",
                "Docker"
            ]
        },
        {
            "name": "GuardGo",
            "accent": "#22c55e",
            "summary": "A mobile app for security staffing. Clients request guards, security providers assign them and guards manage their shifts.",
            "scene": "/projects/guardgo.svg",
            "alt": "Replay: a guard checks in inside the site geofence, the client confirms the arrival and the guard starts the shift",
            "points": [
                "Separate flows for clients, providers and guards, each with its own onboarding",
                "Guard requests with schedules, shift tracking and guard reviews",
                "Account verification, with review and blocked states",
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
            "summary": "The iOS and Android app for the Orion Intelligence platform.",
            "scene": "/projects/orion.svg",
            "alt": "Replay: sign-in asks for a two-factor code, the token is saved to the Keychain and refreshed before the 30-minute expiry",
            "points": [
                "Sign-in with two-factor authentication, email verification, password reset and account recovery",
                "Sessions restore at launch and refresh before the 30-minute token expires, with tokens stored in the iOS Keychain and Android Keystore",
                "Only a rejected token signs a user out, so going offline or a server error never does",
                "Role-gated account settings for passwords, two-factor setup and account deletion"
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
            "summary": "A storefront and seller panel for a digital-tools reseller.",
            "scene": "/projects/subkeystore.svg",
            "alt": "Replay: a customer picks a plan and orders on WhatsApp, the server counts the click and redirects, and the seller sees it in the panel",
            "points": [
                "A public catalog where customers place orders through WhatsApp",
                "A private seller panel for suppliers, costs and leads",
                "Custom roles with view, add, edit and delete permissions, plus team invites",
                "Server-rendered with React Router, an Express API and Prisma on PostgreSQL"
            ],
            "stack": [
                "React",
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
            "summary": "A school management system with a staff portal, a student portal and a public landing site, all on one backend.",
            "scene": "/projects/alhamd.svg",
            "alt": "Replay: a teacher marks attendance for ICS 11, Express upserts one Attendance row per student, and the student sees it on their portal",
            "points": [
                "Class attendance for staff to mark each day",
                "Monthly fee challans with due dates and partial payments",
                "Staff salary records",
                "React portals on an Express and Prisma API"
            ],
            "stack": [
                "React",
                "Vite",
                "Express",
                "Prisma",
                "PostgreSQL"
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
