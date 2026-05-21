// DATA ACCESS LAYER (DAL)
// Only dynamic data: skills, projects, resume
// Static personal identity is hardcoded in HTML

export const skillsData = [
    {
        category: "Programming Languages",
        items: [
            { name: "C#",               level: 85 },
            { name: "Python",           level: 80 },
            { name: "Kotlin",           level: 75 },
            { name: "PHP",              level: 70 },
            { name: "Dart",             level: 70 }
        ]
    },
    {
        category: "Frameworks",
        items: [
            { name: "ASP.NET Web API / .NET Core", level: 80 },
            { name: "Flutter",          level: 75 },
            { name: "React Native",     level: 70 },
            { name: "CodeIgniter",      level: 65 }
        ]
    },
    {
        category: "Tools, DB & Concepts",
        items: [
            { name: "MySQL",            level: 85 },
            { name: "Git & GitHub",     level: 80 },
            { name: "RESTful API Design", level: 85 },
            { name: "N-Tier Architecture",level: 80 },
            { name: "Computer Vision / ML",level: 75 }
        ]
    }
];

export const projectsData = [
    {
        title: "Guardian-Drive",
        subtitle: "Real-Time Driver Drowsiness & Distraction Detection System",
        description: "Capstone Project Lead & Mobile Developer. An offline, native Android edge-computing solution engineered to actively monitor driver attentiveness.",
        highlights: [
            "Successfully completed the core offline AI algorithm integrating Google MediaPipe Face Landmarker and 1D-CNN to process 3D spatial kinematics."
        ],
        tags: ["Kotlin", "MediaPipe", "1D-CNN", "3D Kinematics", "Computer Vision"]
    },
    {
        title: "Social Media Application",
        subtitle: "Full-Stack N-Tier Web Application",
        description: "A comprehensive social media platform enabling user posts, real-time threads, direct messages, and a friend network management system.",
        highlights: [
            "Built a full-stack social media platform where users can publish posts, reply to threads, send real-time direct messages, and manage a friend network.",
            "Separated presentation, application logic, and data management layers to ensure modularity, security, and maintainability of the codebase."
        ],
        tags: ["ASP.NET Web API", "C#", "REST API", "N-Tier", "MySQL"]
    },
    {
        title: "Coffee Shop POS",
        subtitle: "Cross-Platform Mobile Point of Sale System",
        description: "A fluid, responsive mobile POS application tailored for café environments, designed to streamline order processing, inventory tracking, and sales analytics.",
        highlights: [
            "Developed a highly responsive tablet and mobile user interface using React Native to ensure seamless cross-platform compatibility.",
            "Integrated secure RESTful APIs to handle dynamic menu configurations, real-time transaction processing, and digital receipt generation."
        ],
        tags: ["React Native", "JavaScript", "REST API", "Mobile UI", "SQL"]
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
        school: "Immaculate Conception I - College, Bulacan",
        timeline: "Expected Graduation: 05/2027",
        details: "Currently focusing on software development, RESTful API integration, mobile development, and machine learning-based applications."
    }
];

export const contactData = {
    email: "kevsdlcruz1012@gmail.com",
    phone: "099761899852",
    socials: [
        { name: "LinkedIn", link: "https://www.linkedin.com/in/kevin-angel-dela-cruz-68b524409/" },
        { name: "GitHub",   link: "https://github.com/kevinl20i" }
    ]
};