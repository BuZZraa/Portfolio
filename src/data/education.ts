import type { EducationType } from "../types/EducationType";

export const education: EducationType[] = [
  {
    id: "undergraduate",
    degree: "Undergraduate",
    course: "BSc. (Hons) Computing",
    startDate: "2021",
    endDate: "2024",
    collegeName: "The British College",
    learnings: [
      "Graduated with First Class Honours in BSc (Hons) Computing.",
      "Built a strong foundation in software development, databases, networking, and problem solving.",
      "Gained hands-on experience delivering real-world projects.",
      "Strengthened my technical and analytical skills through practical, project-based learning.",
    ],
  },
  {
    id: "postgraduate",
    degree: "Postgraduate",
    course: "MSc.IT with Specialization in DevOps Engineering",
    startDate: "2026",
    endDate: "Current",
    collegeName: "Islington College",
    learnings: [
      "Pursuing a Master's degree focused on cloud infrastructure, containerization, and automated CI/CD workflows.",
      "Applying DevSecOps practices, Linux administration, and network architecture concepts through hands-on lab environments.",
      "Bridging full-stack software development with scalable deployment pipelines and modern orchestration tools.",
      "Developing operational troubleshooting and infrastructure-as-code skills aimed at production cloud reliability.",
    ],
  },
];
