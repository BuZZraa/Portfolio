import type { ProjectDetailPropsType } from "../../types/ProjectTypes";
import { CodeBlock } from "../CodeBlock";

function ProjectDetail({
  project,
  totalProjects,
  onProjectChange,
}: ProjectDetailPropsType) {
  function previousPage() {
    if (!project) return;
    const prevIndex = project.selectedProjectIndex - 1;

    if (prevIndex >= 0) {
      onProjectChange({
        ...totalProjects[prevIndex],
        selectedProjectIndex: prevIndex,
      });
    }
  }

  function nextPage() {
    if (!project) return;
    const nextIndex = project.selectedProjectIndex + 1;

    if (nextIndex < totalProjects.length) {
      onProjectChange({
        ...totalProjects[nextIndex],
        selectedProjectIndex: nextIndex,
      });
    }
  }

  return (
    <>
      {project && (
        <div className="p-4 flex flex-col w-full min-w-0 max-lg:border-t border-white/11">
          <div className="p-2 text-sm rounded-t-lg border border-b-0 border-white/11 bg-white/5 text-[#D4FF3F] font-mono flex gap-2 max-w-full sm:w-fit min-w-0">
            <svg
            className="shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              width="1.25em"
              height="1.25em"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M4.25 5A2.75 2.75 0 0 1 7 2.25h7.987a1.75 1.75 0 0 1 1.422.73l3.013 4.197c.213.298.328.655.328 1.02V19A2.75 2.75 0 0 1 17 21.75H7A2.75 2.75 0 0 1 4.25 19zM7 3.75c-.69 0-1.25.56-1.25 1.25v14c0 .69.56 1.25 1.25 1.25h10c.69 0 1.25-.56 1.25-1.25V8.897H15a.75.75 0 0 1-.75-.75V3.75z"
                clipRule="evenodd"
              ></path>
            </svg>
            <p className="truncate">{project?.fileName}</p>
            <button
              className="text-white/70 cursor-pointer hover:text-white"
              onClick={() => onProjectChange(undefined)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.25em"
                height="1.25em"
                viewBox="0 0 24 24"
              >
                <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
                  <path d="M5.47 5.47a.75.75 0 0 1 1.06 0l12 12a.75.75 0 1 1-1.06 1.06l-12-12a.75.75 0 0 1 0-1.06"></path>
                  <path d="M18.53 5.47a.75.75 0 0 1 0 1.06l-12 12a.75.75 0 0 1-1.06-1.06l12-12a.75.75 0 0 1 1.06 0"></path>
                </g>
              </svg>
            </button>
          </div>
          <div
            className="border-y border-white/11 overflow-y-auto overflow-x-auto max-h-[60dvh]
            [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:rounded-full
            [&::-webkit-scrollbar-thumb]:bg-white/20"
          ><CodeBlock code={project.code}/></div>
          <div className="flex flex-col gap-4 justify-between items-center w-full p-4 sm:justify-between sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-[#D4FF3F]">&gt;</span>
              <a
                className="font-mono cursor-pointer flex gap-2 items-center transition duration-300 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
                href={project?.link}
              >
                <p>View Project</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                  >
                    <path d="M4 20 20 4" />
                    <path d="M10 4h10v10" />
                  </g>
                </svg>
              </a>
            </div>

            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <p className="font-extralight font-mono text-lg">
                <span>
                  {project.selectedProjectIndex + 1 < 10 ? 0 : ""}
                  {project.selectedProjectIndex + 1}
                </span>{" "}
                /{" "}
                <span className="text-white/60">
                  {totalProjects?.length < 10 ? 0 : ""}
                  {totalProjects?.length}
                </span>
              </p>
              {totalProjects?.length > 1 && (
                <div className="flex gap-4">
                  <button
                    className="py-2 px-4 rounded-[18px] border border-white/11 cursor-pointer transition duration-300 enabled:hover:-translate-x-1 enabled:hover:border-gray-500 disabled:hover:text-red-400 disabled:hover:border-red-400 disabled:cursor-not-allowed"
                    disabled={project.selectedProjectIndex === 0}
                    onClick={previousPage}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="1.5em"
                      height="1.5em"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="m11 5l-7 7l7 7m-7-7h16"
                      ></path>
                    </svg>
                  </button>
                  <button
                    className="py-2 px-4 rounded-[18px] border border-white/11 cursor-pointer transition duration-300 enabled:hover:translate-x-1 enabled:hover:border-gray-500 disabled:hover:text-red-400 disabled:hover:border-red-400 disabled:cursor-not-allowed"
                    disabled={
                      project.selectedProjectIndex === totalProjects?.length - 1
                    }
                    onClick={nextPage}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="1.5em"
                      height="1.5em"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 12h16m-7-7l7 7l-7 7"
                      ></path>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectDetail;
