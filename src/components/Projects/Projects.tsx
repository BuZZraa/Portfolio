import { useState } from "react";
import ProjectDetail from "./ProjectDetail";
import { projects } from "../../data/projects";
import type { SelectedProjectType } from "../../types/ProjectTypes";

function Projects() {
  const [selectedProject, setSelectedProject] = useState<SelectedProjectType>();

  return (
    <div
      className="flex flex-col gap-8 p-6 justify-between items-start lg:px-20"
      id="projects"
    >
      <div className="flex flex-col gap-4">
        <p className="uppercase mono-label">05 / Projects</p>
        <h2 className="font-medium text-4xl">Projects</h2>
      </div>
      <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0d0d0f]/90 backdrop-blur-md shadow-2xl w-full">
        <div className="flex items-center gap-4 border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>
        </div>

        <div className="p-4 w-full min-w-0 flex flex-col lg:flex-row ">
          <div
            className={`${selectedProject ? "lg:border-r" : ""} border-white/10 p-6 overflow-y-auto overflow-x-hidden w-full sm:w-max shrink-0 sm:max-h-[70dvh] [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:rounded-full
            [&::-webkit-scrollbar-thumb]:bg-white/20
            hover:[&::-webkit-scrollbar-thumb]:bg-[#D4FF3F]"`}
          >
            <p className="flex items-center gap-2 font-mono text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.5em"
                height="1.5em"
                viewBox="0 0 1024 1024"
              >
                <path
                  fill="currentColor"
                  d="M880 298.4H521L403.7 186.2a8.15 8.15 0 0 0-5.5-2.2H144c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V330.4c0-17.7-14.3-32-32-32M840 768H184V256h188.5l119.6 114.4H840z"
                ></path>
              </svg>
              <span>projects</span>
            </p>

            <ul className="relative ml-3 mt-3 flex flex-col min-w-0 items-start gap-1 pl-4 font-mono text-white/70">
              {projects.map((project, index) => (
                <li
                  key={project?.id}
                  className={`max-w-full min-w-0 relative
          before:absolute before:-left-4 before:top-1/2 before:h-px before:w-3 before:bg-white/15
          after:absolute after:-left-4 after:top-0 after:w-px after:bg-white/15
          ${index === projects.length - 1 ? "after:h-1/2" : "after:h-full after:-bottom-1"}`}
                >
                  <button
                    className={`min-w-0 flex w-full items-center gap-2 rounded-lg p-2 transition duration-300 ${selectedProject?.id === project?.id ? "bg-[#212816] text-[#D4FF3F]" : "hover:bg-white/10"} cursor-pointer text-sm`}
                    onClick={() =>
                      setSelectedProject({
                        ...project,
                        selectedProjectIndex: index,
                      })
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="1.25em"
                      height="1.25em"
                      viewBox="0 0 24 24"
                      className="shrink-0"
                    >
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M4.25 5A2.75 2.75 0 0 1 7 2.25h7.987a1.75 1.75 0 0 1 1.422.73l3.013 4.197c.213.298.328.655.328 1.02V19A2.75 2.75 0 0 1 17 21.75H7A2.75 2.75 0 0 1 4.25 19zM7 3.75c-.69 0-1.25.56-1.25 1.25v14c0 .69.56 1.25 1.25 1.25h10c.69 0 1.25-.56 1.25-1.25V8.897H15a.75.75 0 0 1-.75-.75V3.75z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                    <span className="truncate">{project?.fileName}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <ProjectDetail
            project={selectedProject}
            onProjectChange={setSelectedProject}
            totalProjects={projects}
          />
        </div>
      </div>
    </div>
  );
}

export default Projects;
