import type { AboutCardPropsType } from "../../types/AboutTypes";

function AboutCard({ highlight }: AboutCardPropsType) {
  return (
    <div className="flex flex-col gap-4 p-6 section-card">
      <p className="text-4xl">{highlight.title}</p>
      <p className="text-sm text-white/60">{highlight.description}</p>
    </div>
  );
}

export default AboutCard;
