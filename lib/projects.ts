export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "mdc-map",
    name: "MDC Map",
    description: "Mater Dei College school Map.",
  },
  {
    slug: "id-scanner-attendance",
    name: "ID Scanner Attendance",
    description: "Scan your ID to mark attendance.",
  },
  {
    slug: "lost-and-found",
    name: "Lost and Found",
    description: "A search tool that helps users discover lost items.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
