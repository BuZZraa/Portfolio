import type { CertificationCardPropsType } from "../../types/CertificationTypes";
import Pill from "../Pill";

function CertificationCard({ certificationData }: CertificationCardPropsType) {
  return (
    <a
      className="w-full flex flex-col gap-6 justify-between items-center p-4 rounded-[18px] border border-white/11 bg-white/8 transition duration-300 hover:cursor-pointer hover:-translate-y-1 hover:scale-105 hover:border-[#C8F65D] sm:flex-row sm:gap-0"
      href={certificationData?.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="shrink-0">
          <img src={certificationData?.logo} className="rounded-[18px]" />
        </div>
        <div className="max-sm:text-center">
          <p className="font-medium text-lg">{certificationData?.title}</p>
          <p className="text-white/60 text-sm">{`${certificationData?.instructor} • ${certificationData?.completionDate}`}</p>
        </div>
      </div>
      <Pill label="Certified" />
    </a>
  );
}

export default CertificationCard;
