// DATA ACCESS LAYER (DAL)
// Only dynamic data: skills, projects, resume
// Static personal identity is hardcoded in HTML

export const skillsData = [
    {
        category: "Programming Languages",
        items: [
            { name: "Python",           level: 80 },
            { name: "C# (.NET)",        level: 75 },
            { name: "Kotlin",           level: 72 },
            { name: "JavaScript",       level: 85 },
            { name: "SQL",              level: 78 }
        ]
    },
    {
        category: "Frameworks & Ecosystems",
        items: [
            { name: "Jetpack Compose",   level: 70 },
            { name: "Entity Framework",  level: 68 },
            { name: "Node.js",           level: 80 }
        ]
    },
    {
        category: "Databases & Tools",
        items: [
            { name: "MS Access",         level: 72 },
            { name: "MySQL / Localhost", level: 82 },
            { name: "Git & GitHub",      level: 88 }
        ]
    }
];

export const projectsData = [
    {
        title: "Guardian-Drive",
        subtitle: "Real-Time Driver Drowsiness & Distraction Detection",
        description: "An offline, native Android edge-computing solution engineered to enhance public utility vehicle safety by actively monitoring driver attentiveness.",
        highlights: [
            "Utilizes Google MediaPipe Face Landmarker for real-time 3D spatial kinematics tracking.",
            "Implements edge processing models (1D-CNN) to compute Ear Aspect Ratio (EAR) and Head Pose Estimation.",
            "Engineered intelligent processing logic: keeps drowsiness tracking continuously active while dynamically gating distraction alerts at lower speeds.",
            "Features face recognition and a local database to log trip performance and profile registers directly on localhost."
        ],
        tags: ["Kotlin", "Jetpack Compose", "MediaPipe", "1D-CNN", "Localhost DB"]
    },
    {
        title: "Salon Reservation Platform",
        subtitle: "Agile-Driven Client Management System",
        description: "A tailored, responsive web reservation framework built to digitalize appointment bookings and workflow scheduling for a local salon business.",
        highlights: [
            "Designed and executed using structured Agile/Scrum development methodologies.",
            "Features real-time booking adjustments, calendar allocation algorithms, and client validation safety gates.",
            "Maintains a clear relational data schema mapping clients, services, and time slots."
        ],
        tags: ["JavaScript", "CSS3", "HTML5", "Relational DB"]
    }
];

export const educationData = [
    {
        degree: "Bachelor of Science in Computer Science",
        school: "ICI College, Santa Maria, Bulacan",
        timeline: "2023 — Present",
        details: "Currently in third year, focusing on computer science foundations, architectural design logic, database manipulation, and systems engineering. Building standalone applications that target real-world user performance."
    }
];

export const contactData = {
    email: "kevsdlcruz1012@gmail.com",
    phone: "097618899852",
    socials: [
        { name: "LinkedIn", link: "https://www.linkedin.com/in/kevin-angel-dela-cruz-68b524409/" },
        { name: "GitHub",   link: "https://github.com/kevin120i" },
        { name: "Facebook", link: "https://facebook.com/kevin012k" }
    ]
};