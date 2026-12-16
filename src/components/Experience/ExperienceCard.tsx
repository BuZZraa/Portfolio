import { experiences } from "../../data/experiences";

export default function ExperienceCard() {
  return (
    <div className="relative ml-3 border-l border-zinc-800 space-y-12 py-2">
      {experiences.map((experience) => (
        <div key={experience.id} className="relative pl-8">
          <span
            className={`absolute left-[-6.5px] top-1.5 h-3 w-3 rounded-full ${
              experience.isCurrent
                ? "bg-[#c6ff33] shadow-[0_0_10px_#c6ff33]"
                : "border-2 border-zinc-500 bg-[#0a0a0a]"
            }`}
          />

          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h3 className="text-lg font-semibold text-white tracking-tight">
              {experience.role}
            </h3>
            <span className="font-mono text-xs tracking-widest text-zinc-400 uppercase">
              {experience.startDate} - {experience.endDate}
            </span>
          </div>

          <p className="mt-0.5 text-sm font-medium text-zinc-400">
            {experience.company}
          </p>

          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            {experience.responsibilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-zinc-500 select-none">→</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}