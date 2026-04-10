interface Experience {
  logo: string;
  dates: string;
  role: string;
  company?: string;  // Made optional since first entry doesn't have it
  description: string;
}

export const experiences: Experience[] = [
  {
    logo: "/assets/images/education/tru.png",
    dates: "Mar 2026 - Apr 2026",
    role: "Student Systems Operations Specialist",
    company: "Thompson Rivers University, Kamloops, BC",
    description: "Supporting university systems operations, ensuring smooth day-to-day functionality of student-facing platforms and infrastructure."
  },
  {
    logo: "/assets/images/experiences/d.ico",
    dates: "Feb 2023 - Mar 2026",
    role: "IT Solutions & Systems Consultant",
    company: "Digitronics, Kamloops, BC",
    description: "Specializing in secure full-stack applications and scalable on-prem/cloud infrastructure for growing businesses."
  },
  {
    logo: "/assets/images/experiences/starbucks.png",
    dates: "Mar 2021 - Nov 2023",
    role: "Barista Supervisor",
    company: "Starbucks Coffee ~ Aramark, Kamloops, BC",
    description: "Directed a 10-person team and managed full-scale inventory/logistics to successfully restore a university Starbucks to 100% service capacity"
  },
  {
    logo: "/assets/images/experiences/hsbc.ico",
    dates: "Jun 2019 - Sep 2020",
    role: "Systems & Data Visualization Analyst - Wealth Management",
    company: "HSBC Holdings plc., Bengaluru, India",
    description: "Developed custom data visualization frameworks and tracking solutions that scaled financial reporting and drove a 25% increase in client engagement."
  },
  {
    logo: "/assets/images/experiences/Axis.ico",
    dates: "Jul 2017 - May 2019",
    role: "Data Analyst - Digital Banking",
    company: "Axis Bank Ltd., Bengaluru, India",
    description: "Collaborated across UX and compliance teams to build data-informed digital banking interfaces and secure cross-border transaction platforms."
  },
  {
    logo: "/assets/images/experiences/t.ico",
    dates: "2016 - 2017",
    role: "Infrastructure & Platform Specialist",
    company: "Techdroid, Bengaluru, India",
    description: "Optimized and secured high-traffic hosting platforms through expert server-side engineering and infrastructure scaling"
  }
] as const;
