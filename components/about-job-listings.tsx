"use client";

import JobListingComponent, { type Job, Resend, Supabase, Turso } from "@/components/ui/joblisting-component";

const jobs: Job[] = [
  {
    company: "Supabase",
    title: "UI/UX Designer",
    logo: <Supabase />,
    job_description:
      "We are looking for a creative and driven UI/UX Designer to join our team. You will be responsible for designing and implementing user interfaces for our web and mobile applications.",
    salary: "$85,000 - $95,000",
    location: "San Francisco, CA",
    remote: "No",
    job_time: "Full-time",
  },
  {
    company: "Resend",
    title: "UI Developer",
    logo: <Resend className="fill-black dark:fill-white" />,
    job_description:
      "Seeking an experienced UI Developer to work on our latest project. The ideal candidate will have strong skills in HTML, CSS, and JavaScript, and a keen eye for detail.",
    salary: "$75,000 - $85,000",
    location: "Remote",
    remote: "Yes",
    job_time: "Contract",
  },
  {
    company: "Turso",
    title: "Graphic Designer",
    logo: <Turso />,
    job_description:
      "We are in search of a talented Graphic Designer with UI experience to help create stunning visuals for our clients. This role involves collaboration with the design team and clients to deliver high-quality work.",
    salary: "$60,000 - $70,000",
    location: "New York, NY",
    remote: "Hybrid",
    job_time: "Part-time",
  },
  {
    company: "Northstar Studio",
    title: "Frontend Engineer",
    logo: <span className="text-2xl font-semibold text-violet-600">N</span>,
    job_description:
      "Build responsive, accessible web experiences with React and TypeScript. Collaborate with designers, improve application performance and turn product ideas into polished interfaces.",
    salary: "$90,000 - $110,000",
    location: "Remote",
    remote: "Yes",
    job_time: "Full-time",
  },
  {
    company: "Orbit Labs",
    title: "Product Designer",
    logo: <span className="text-2xl font-semibold text-blue-600">O</span>,
    job_description:
      "Shape digital products through user research, prototyping and thoughtful interaction design. Work with engineers to test ideas and deliver clear, intuitive experiences.",
    salary: "$80,000 - $100,000",
    location: "Austin, TX",
    remote: "Hybrid",
    job_time: "Full-time",
  },
]

export default function AboutJobListings() {
  return <div className="w-full max-w-2xl">
    <p className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Sample opportunities</p>
    <JobListingComponent jobs={jobs} />
  </div>;
}
