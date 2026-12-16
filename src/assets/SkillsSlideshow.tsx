import { technologies } from "../types/Technologies"

function SkillsSlideshow() {
  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-[#0d0d0f]">
        <div className="flex w-max animate-marquee">
        {[...technologies, ...technologies].map((tech, index) => (
            <div key={index} className="flex items-center gap-8 px-8 py-4">
              <span className="whitespace-nowrap text-xs font-medium text-neutral-400">
                {tech}
              </span>

              <span className="text-sm text-lime-400">/</span>
            </div>
          ))}
        </div>
      </div>
  )
}

export default SkillsSlideshow