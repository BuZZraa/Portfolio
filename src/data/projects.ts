import type { ProjectType } from "../types/ProjectTypes";

export const projects: ProjectType[] = [
  {
    id: "project-1",
    fileName: "01-reservedd.yaml",
    code: `project:
  name: Reservedd
  description:
    A full-stack event discovery and reservation platform designed to make
    discovering and booking experiences seamless. Built with a focus on
    scalable backend architecture, asynchronous job processing, efficient
    state management, and hardened API security including JWT/Google OAuth,
    RBAC, rate limiting, CSRF/XSS protection, and account lockout mechanisms.
  technologies:
    - React
    - TypeScript
    - Node.js
    - Express.js
    - PostgreSQL
    - Redis
    - BullMQ
    - Docker
  status: In Progress`,
    link: "https://github.com/BuZZraa/Reservedd",
  },
  {
    id: "project-2",
    fileName: "02-cleckcart.yaml",
    code: `project:
  name: CleckCart
  description:
    A full-stack multi-vendor e-commerce marketplace developed in a six-member
    Agile team. Supports trader onboarding and verification, product catalog
    management, shopping cart workflows, order processing, and PayPal payment
    integration backed by a normalized relational database schema.
  technologies:
    - Oracle APEX
    - PHP
    - SQL
    - JavaScript
    - HTML
    - CSS
    - PayPal API
  status: Completed`,
    link: "https://github.com/BuZZraa/CleckCart_Website",
  },
  {
    id: "project-3",
    fileName: "03-notefy.yaml",
    code: `project:
  name: Notefy
  description:
    A full-stack collaborative note-taking platform built as my Final Year
    Project. Enables users to create, organize, search, and co-edit notes in
    real time through a responsive interface, featuring secure authentication,
    RESTful API design, and Web Speech API integration for voice-to-text note
    creation.
  technologies:
    - MongoDB
    - Express.js
    - React
    - Node.js
    - Web Speech API
  status: Completed`,
    link: "https://github.com/PrashantBajracharya/Notefy",
  },
  {
    id: "project-4",
    fileName: "04-graphical-programming-language.yaml",
    code: `project:
  name: Graphical Programming Language
  description:
    A desktop graphical programming language interpreter built with C# and the
    .NET Framework for an undergraduate assessment. Parses and executes user
    commands to render geometric shapes on an interactive canvas, applying
    Object-Oriented Programming (OOP), multithreading for concurrent execution,
    and structured exception handling.
  technologies:
    - C#
    - .NET Framework
    - Windows Forms
    - Visual Studio Code
  status: Completed`,
    link: "https://github.com/BuZZraa/Graphical-Programming-Language",
  },
];
