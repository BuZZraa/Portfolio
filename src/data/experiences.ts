
import type { ExperienceType } from "../types/ExperienceTypes";

export const experiences: ExperienceType[] = [
  {
    id: "experience-2",
    role: "Full Stack Developer",
    company: "Codeyard",
    startDate: "Jan 2026",
    endDate: "Current",
    responsibilities: [
      "Develop and maintain custom Wix and Shopify applications, taking features from initial architecture to production deployment.",
      "Build scalable Wix applications using Wix CLI, Wix Blocks, Wix SDK, React, TypeScript, Astro, and Zustand.",
      "Develop Shopify apps using Shopify CLI, Polaris, App Bridge, Admin GraphQL API, and webhooks.",
      "Manage end-to-end app development, including feature implementation, testing, debugging, and platform compliance."
    ],
    isCurrent: true,
  },
  {
    id: "experience-1",
    role: "MERN Intern",
    company: "Codeyard",
    startDate: "Jul 2025",
    endDate: "Dec 2025",
    responsibilities: [
      "Contributed to the development of Wix and Shopify applications, building practical experience in platform-specific app development.",
      "Developed responsive application interfaces using React, TypeScript, Wix SDKs, and Shopify Polaris.",
      "Worked with platform APIs and SDKs to implement merchant-focused features and application integrations.",
      "Performed application testing, debugging, and optimization while addressing platform requirements and compatibility issues."
    ],
    isCurrent: false,
  },
];
