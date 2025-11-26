import { z } from "zod";

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  features: string[];
  isLarge?: boolean;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  achievements: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  interactionType: 'circles' | 'glitch' | 'particles' | 'magnetic' | 'pulse';
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const portfolioData = {
  hero: {
    name: "AAYUSH DHAMA",
    role: "BTech CS Engineer / Code Rebel",
    manifesto: [
      "BUILD FEARLESSLY",
      "BREAK CONVENTIONS",
      "SHIP RELENTLESSLY",
      "INNOVATE DANGEROUSLY"
    ]
  },
  
  projects: [
    {
      id: "power-mate",
      title: "POWER MATE",
      description: "ML-powered electricity consumption prediction using historical, seasonal, and weather data. Engineered features and optimized models for accurate forecasting.",
      techStack: ["Python", "Pandas", "TensorFlow", "Machine Learning", "Matplotlib"],
      image: "power_mate_ml_dashboard.png",
      features: [
        "Preprocessed data and engineered features using Python",
        "Evaluated and tuned models with scikit-learn",
        "Visualized insights using Matplotlib and Pandas"
      ],
      isLarge: true
    },
    {
      id: "insurezy",
      title: "INSUREZY",
      description: "Data visualization dashboard for doctors and patients. Maintained SQL database schemas, optimizing query performance and data integrity.",
      techStack: ["React.js", "JavaScript", "Bootstrap", "REST API", "MySQL", "ML"],
      image: "insurezy_healthcare_dashboard.png",
      features: [
        "Developed visualization dashboard for medical data",
        "Optimized SQL database schemas and query performance",
        "Implemented front-end features with React.js and Bootstrap"
      ],
      isLarge: false
    }
  ] as Project[],
  
  internships: [
    {
      id: "pepcoding",
      company: "Pepcoding Education Pvt. Ltd.",
      role: "Software Engineer Intern",
      duration: "APR 2024 – SEP 2024",
      location: "Delhi, India",
      achievements: [
        "Evaluated code to verify compatibility with browsers, devices, and operating systems",
        "Collaborated with team members to develop interactive content and landing pages"
      ]
    },
    {
      id: "ibm",
      company: "IBM SkillBuild",
      role: "Web Development",
      duration: "JUL 2025 – AUG 2025",
      location: "Delhi, India",
      achievements: [
        "Worked on developing responsive web pages and improving website performance",
        "Integrated front-end and back-end components collaboratively"
      ]
    }
  ] as Internship[],
  
  achievements: [
    {
      id: "sih",
      title: "Smart India Hackathon",
      description: "Won the Internal College Hackathon",
      icon: "trophy"
    },
    {
      id: "ibm-cert",
      title: "Web Development Certification",
      description: "IBM SkillBuild",
      icon: "certificate"
    },
    {
      id: "upgrad",
      title: "Data Structures & Algorithms",
      description: "UPGRAD Certification",
      icon: "code"
    },
    {
      id: "iit",
      title: "Web Hacking in Cyber Security",
      description: "IIT Kanpur",
      icon: "shield"
    },
    {
      id: "volleyball",
      title: "Volleyball Gold Medalist",
      description: "Zonal-level Competition",
      icon: "medal"
    }
  ] as Achievement[],
  
  skills: [
    { id: "java", name: "Java", category: "Backend", proficiency: 90, interactionType: 'circles' as const },
    { id: "spring", name: "Spring Boot", category: "Backend", proficiency: 85, interactionType: 'circles' as const },
    { id: "react", name: "React.js", category: "Frontend", proficiency: 88, interactionType: 'glitch' as const },
    { id: "javascript", name: "JavaScript", category: "Frontend", proficiency: 90, interactionType: 'glitch' as const },
    { id: "python", name: "Python", category: "ML/AI", proficiency: 85, interactionType: 'particles' as const },
    { id: "ml", name: "Machine Learning", category: "ML/AI", proficiency: 80, interactionType: 'particles' as const },
    { id: "docker", name: "Docker", category: "DevOps", proficiency: 75, interactionType: 'magnetic' as const },
    { id: "aws", name: "AWS", category: "Cloud", proficiency: 70, interactionType: 'magnetic' as const },
    { id: "sql", name: "SQL", category: "Database", proficiency: 85, interactionType: 'pulse' as const },
    { id: "mysql", name: "MySQL", category: "Database", proficiency: 85, interactionType: 'pulse' as const },
    { id: "nodejs", name: "Node.js", category: "Backend", proficiency: 82, interactionType: 'circles' as const },
    { id: "cpp", name: "C++", category: "Languages", proficiency: 80, interactionType: 'glitch' as const }
  ] as Skill[],
  
  social: {
    linkedin: "https://www.linkedin.com/in/aayush-dhama-462a77255/",
    email: "aayushdhama2908@gmail.com",
    phone: "7042650882"
  }
};
