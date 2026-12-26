import type { Project } from "../profile";

type Detail = { title: string; text: string };
type CaseStudy = {
  intro: string;
  problem: string;
  walkthrough: string;
  steps: Detail[];
  decisions: Detail[];
  outcome: string;
};

export const studies: Record<Project["id"], CaseStudy> = {
  medsync: {
    intro: "A university clinic portal that connects appointment booking, the live queue and prescriptions in a single visit.",
    problem: "A student wants to know when to come in. Reception needs to fit walk-ins around existing bookings. Doctors need to call the next patient and issue documents. Our team had to keep all three views in sync while giving each person access to the right part of the visit.",
    walkthrough: "Following a clinic visit",
    steps: [
      { title: "Book a time", text: "An administrator opens a booking window for a doctor and sets its capacity. A student chooses a window and receives a queue number." },
      { title: "Track the queue", text: "Reception can add a walk-in to the queue. As the doctor calls patients and marks consultations complete, students can check their position online." },
      { title: "Collect the paperwork", text: "After the consultation, the doctor can issue a prescription. A student can return to the portal to download it or check the status of a medical certificate request." },
    ],
    decisions: [
      { title: "Check permissions in the API", text: "I used PHP sessions to identify the person making each request and checked their role on the server. This lets reception handle a booking while reserving actions such as issuing a prescription for the doctor." },
      { title: "Keep clinic rules separate from SQL", text: "I split the PHP API into controllers for HTTP requests, services for clinic rules and repositories for MySQL queries. A change to a booking rule belongs in the service, while a change to how appointments are stored belongs in the repository." },
      { title: "Make documents available after the visit", text: "I integrated digital prescriptions and used Dompdf for medical certificates. The doctor can issue a document during the consultation and the patient can retrieve it from their own account later." },
    ],
    outcome: "The working portal connects a student’s booking to a queue entry and a consultation. My contribution was the backend and database work that supports those handoffs, including the role checks and document generation.",
  },
  taskflow: {
    intro: "A task manager that lets people switch between a Kanban board and a list without losing their progress.",
    problem: "A board makes it easy to see where work is piling up. A list is faster when you need to find one task by name. I wanted people to be able to use either view without maintaining two copies of the same work.",
    walkthrough: "Following a task",
    steps: [
      { title: "Create a task", text: "A signed-in user adds a title and description. The app stores the task with its owner and displays it in the To Do column." },
      { title: "Start the work", text: "Changing the status to In Progress moves the task on the board. Switching to the list shows the same task with the updated status." },
      { title: "Find it again", text: "The user can search by keyword, filter by status and mark the task as Done. Completed tasks remain available in both views." },
    ],
    decisions: [
      { title: "Use one record for both views", text: "I built the interface in Next.js and kept task status on the task itself. The board groups tasks by status and the list displays it alongside each title. That keeps the presentation separate from the underlying data." },
      { title: "Check ownership on the server", text: "I wrote the Express API with Prisma and PostgreSQL. The server uses the signed-in user’s identity to verify ownership before an edit or deletion, even when a request comes directly to the API." },
      { title: "Separate account access from admin access", text: "I used bcrypt to hash passwords and stored the sign-in token in an HTTP-only cookie. A separate role check controls the administrator dashboard, where admins can review users and their tasks." },
    ],
    outcome: "A user can start a task on the board and finish it in the list. The public demo also has a sample board where visitors can try a status change before creating an account.",
  },
};
