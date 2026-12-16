import ExperienceCard from "./ExperienceCard";

function Experience() {
  return (
    <div className="flex flex-col gap-8 p-6 justify-between items-start lg:px-20 md:flex-row" id="experience">
      <div className="flex flex-col gap-4">
        <p className="uppercase mono-label">03 / Experience</p>
        <h2 className="font-medium text-4xl">Experience</h2>
      </div>
      <div>
        <ExperienceCard />
      </div>
    </div>
  );
}

export default Experience;
