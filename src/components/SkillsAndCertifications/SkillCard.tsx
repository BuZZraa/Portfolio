import type { SkillPropsType } from "../../types/SkillTypes";
import Pill from "../Pill";

function SkillCard({ skillData }: SkillPropsType) {
  return (
    <div className="w-full flex flex-col gap-6 p-6 rounded-[18px] section-card transition duration-300">
      <h3 className="text-2xl font-medium">{skillData?.title}</h3>
      <div className="flex gap-3 flex-wrap">
        {skillData?.skills?.map((skill) => (
          <Pill label={skill} style="neutral" key={skill}/>
        ))}
      </div>
    </div> 
  );
}

export default SkillCard;
