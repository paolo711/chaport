import SRMImg from "../assets/cha.png";
import TCSImg from "../assets/tcs.svg";
import WissenImg from "../assets/wissen.png"
import PortfolioImg from "../assets/davoice.png";
import TasteTroopImg from "../assets/ani.png";
import ReactIcon from "../assets/React.svg";
import JavaScriptIcon from "../assets/JavaScript.svg";
import JavaIcon from "../assets/Java.svg";
import SpringBootIcon from "../assets/Spring.svg";
import TailwindIcon from "../assets/Tailwind CSS.svg";
import ExpressIcon from "../assets/Express.svg";
import MongoDBIcon from "../assets/MongoDB.svg";
import TypeScriptIcon from "../assets/TypeScript.svg";
import GitIcon from "../assets/Git.svg";
import NextJsIcon from "../assets/Next.js.svg";
import NodeJsIcon from "../assets/Node.js.svg";

export const userData = {
  name: "Charles Castillano",
  location: "Philippines",
  role: "Web Developer",
  role_desc:
    "Hello! I'm Charles Castillano, A software developer who specializes in Front End developing also a UX Researcher and has familiarity in Back End.",
  socials: {
    linkedin: "https://www.linkedin.com/feed/",
    github: "https://github.com/charles-cast",
    email: "https://mail.google.com/mail/u/0/#inbox",
  },
  skillsData: {
    title: "My Tech Stack",
    desc: "I'm mainly shines in front end developing but also interested in some other areas.",
    technologies: [
      // Programming Languages
      {
        id: 1,
        name: "JavaScript",
        type: "Programming Language",
        image: JavaScriptIcon,
      },
      
      

      // Libraries and Frameworks
      {
        id: 4,
        name: "React",
        type: "JavaScript Library",
        image: ReactIcon,
      },
      {
        id: 5,
        name: "Next.js",
        type: "React Framework",
        image: NextJsIcon,
      },
     

      // Styling and CSS Frameworks
      {
        id: 7,
        name: "Tailwind CSS",
        type: "CSS Framework",
        image: TailwindIcon,
      },

      // Backend and Databases
      {
        id: 8,
        name: "Node.js",
        type: "JavaScript Runtime",
        image: NodeJsIcon,
      },
      {
        id: 9,
        name: "Express",
        type: "Web Framework",
        image: ExpressIcon,
      },
      {
        id: 10,
        name: "MongoDB",
        type: "Database",
        image: MongoDBIcon,
      },

      // Tools and Version Control
      {
        id: 11,
        name: "Git",
        type: "Version Control",
        image: GitIcon,
      },
    ],
  },
  experienceData: {
    title: "Education",
    desc: "A glimpse into my academic experience, shaping my growth in the tech world.",
    exp: [],
    edu: [
      {
        id: 1,
        degree: "Bachelor of Science in Information Technology",
        institution: "Western Institute of Technology",
        year: "June 2023 -  2026(expected)",
        image: SRMImg,
      },
    ],
  },
  projectsData: {
    title: "Personal/Team Projects",
    desc: "Code-Powered Designs in Action",
    projects: [
      {
        id: 1,
        name: "ANISAVE",
        description:
          "A agriculture products real time tracker to help farmers sell their goods.",
        techStack: [
          "JavaScript",
          "React",
          "Supabase",
          "Tailwind CSS",
          "Figma",
          ,
        ],
        image: TasteTroopImg,
   
        website: "https://anisave.vercel.app/landing",
      },
      {
        id: 2,
        name: "DAVOICE",
        description: "A school feedback system that allows student and staffs to voice out their concerns.",
        techStack: ["Figma"],
        image: PortfolioImg,
        website: "https://www.figma.com/design/IVKCZ14HB71CIGtx8yDybR/Davoice?node-id=21-2&p=f&t=u8AfTrdeOciAb0c6-0",
      },
    ],
  },
  contactData: {
    salutation: "Hi There",
    title: "Send me a message",
    subTitle: "Let's code your vision together.",
    emailDesc: "Mail me at",
    linkedin: "Linkedin",
    github: "Github",
  },
};
