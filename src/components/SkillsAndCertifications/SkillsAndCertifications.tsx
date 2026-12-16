import { certification } from "../../data/certifications";
import { skills } from "../../data/skills";
import CertificationCard from "./CertificationCard";
import SkillCard from "./SkillCard";

function SkillsAndCertifications() {
  return (
    <div className="flex flex-col gap-8 p-6 lg:px-20" id="skills">
      <div className="flex flex-col gap-4">
        <p className="uppercase mono-label">02 / Skills & Certifications</p>
        <h2 className="font-medium text-4xl">Skills & Certifications</h2>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skillData={skill}/>
        ))}
      </div>
      <div className="flex flex-col gap-6">
        {certification.map((cert) => (
          <CertificationCard key={cert.id} certificationData={cert} />
        ))}
      </div>
    </div>
  );
}

export default SkillsAndCertifications;
