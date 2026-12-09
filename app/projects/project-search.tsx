"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <div className="mt-4">
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search projects..."
        className="w-full max-w-md rounded-md border border-gray-300 bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2"
      />

      {filteredProjects.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="underline">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4" role="status">
          No projects found.
        </p>
      )}
    </div>
  );
}