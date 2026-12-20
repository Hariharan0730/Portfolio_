
import {
    FiCode,
    FiServer,
    FiDatabase,
    FiTool
} from "react-icons/fi";

import {
    SiHtml5,
    SiJavascript,
    SiReact,
    SiTailwindcss,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiGit,
    SiGithub,
    SiPostman,
    SiVite,
    SiCloudinary
} from "react-icons/si";

const skillGroups = [
    {
        number: "01",
        title: "Frontend Development",
        icon: FiCode,
        skills: [
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: FiCode },
            { name: "JavaScript", icon: SiJavascript },
            { name: "React.js", icon: SiReact },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "Vite", icon: SiVite }
        ]
    },
    {
        number: "02",
        title: "Backend Development",
        icon: FiServer,
        skills: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express.js", icon: SiExpress },
            { name: "REST API", icon: FiServer }
        ]
    },
    {
        number: "03",
        title: "Database",
        icon: FiDatabase,
        skills: [
            { name: "MongoDB", icon: SiMongodb },
            { name: "MySQL", icon: SiMysql }
        ]
    },
    {
        number: "04",
        title: "Tools & Technologies",
        icon: FiTool,
        skills: [
            { name: "Git", icon: SiGit },
            { name: "GitHub", icon: SiGithub },
            { name: "Postman", icon: SiPostman },
            { name: "Cloudinary", icon: SiCloudinary }
        ]
    }
];

export default skillGroups;
