import { useState } from "react";
import { education } from "../../data/education";
import type { EducationType } from "../../types/EducationType";
import EducationOption from "./EducationOption";
import EducationOptionDetail from "./EducationOptionDetail";

function Education() {
  const [activeEducationOption, setActiveEducationOption] =
    useState<EducationType>(education[0]);

  return (
    <div className="flex flex-col gap-8 p-6 justify-between items-start bg-transparent lg:px-20 md:flex-row lg:items-center" id="education">
      <div className="flex flex-col gap-8 w-full">
        <div className="flex flex-col gap-4">
          <p className="uppercase mono-label">04 / Education</p>
          <h2 className="font-medium text-4xl">Education</h2>
        </div>
        <div className="flex flex-col gap-4">
          {education.map((edu: EducationType) => (
            <EducationOption
              key={edu.id}
              educationDetail={edu}
              selectedEducationOption={activeEducationOption?.id}
              onOptionSelect={() => setActiveEducationOption(edu)}
            />
          ))}
        </div>
      </div>
      {activeEducationOption && (
        <EducationOptionDetail educationDetail={activeEducationOption} />
      )}
    </div>
  );
}

export default Education;
