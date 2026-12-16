import type { EducationOptionDetailPropsType } from "../../types/EducationType";

function EducationOptionDetail({
  educationDetail,
}: EducationOptionDetailPropsType) {
  return (
    <div className="flex flex-col gap-6 w-full rounded-[18px] section-card p-6 fade-up motion-reduce:animate-none">
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl font-medium">{educationDetail?.course}</h3>
        <p className="text-[#C8F65D]">{educationDetail?.collegeName}</p>
      </div>
        {educationDetail?.learnings?.length > 0 && (
          <ul className="text-white/60 text-sm flex flex-col gap-2">
            {educationDetail?.learnings.map((learning) => (
              <li key={learning}> - {learning}</li>
            ))}
          </ul>
        )}
    </div>
  );
}

export default EducationOptionDetail;
