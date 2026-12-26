export const email = "rubanthanu66@gmail.com";
export const github = "https://github.com/rubanthanu";
export const linkedin = "https://lk.linkedin.com/in/rubanthanu";
export const resume = "/thanaruban-thanugaran-resume.pdf";

export const projects = [
  {
    id: "medsync",
    title: "MedSync",
    type: "University medical centre",
    role: "Backend development and database design · Team project",
    summary: "Students can book a clinic visit, follow the queue and get a prescription online.",
    contribution: [
      "I worked on the database and PHP backend for our university medical centre project. The same appointment looks different to a student, a receptionist and a doctor, so I built role checks into the API.",
      "I separated the request handling, clinic rules and database queries into three layers. I also integrated digital prescriptions and medical certificates that patients can download as PDFs.",
    ],
    stack: ["React", "Bootstrap", "PHP", "MySQL", "Dompdf"],
    source: github + "/medsync",
    demo: "https://uwumedsync.xo.je/",
    alt: "UWU MedSync portal with appointment booking, queue tracking and prescription services",
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    type: "Task management",
    role: "Full-stack development",
    summary: "Switch between a Kanban board and a list to organise tasks and track progress.",
    contribution: [
      "I built the board and list views in Next.js. They share the same tasks, so a status change on the board carries over to the list.",
      "I wrote the Express API and used Prisma to store tasks in PostgreSQL. I added sign-in with HTTP-only cookies, checked task ownership on the server and built a separate dashboard for administrators.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Prisma"],
    source: github + "/taskmanager",
    demo: "https://taskmanager-tan-zeta.vercel.app/",
    alt: "TaskFlow workspace with tasks organised into To Do, In Progress and Done columns",
  },
] as const;

export type Project = (typeof projects)[number];
