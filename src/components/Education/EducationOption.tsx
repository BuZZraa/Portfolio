import type { EducationOptionPropsType } from "../../types/EducationType";

function EducationOption({
  educationDetail,
  selectedEducationOption,
  onOptionSelect,
}: EducationOptionPropsType) {
  return (
    <button
      className={`flex flex-col gap-0.5 text-lg items-start rounded-[18px] border ${selectedEducationOption === educationDetail?.id ? "border-[#C8F65D]" : "border-white/20 hover:border-white"} px-6 py-2 hover:cursor-pointer transition duration-300 hover:-translate-y-1`}
      onClick={onOptionSelect}
    >
      <p>{educationDetail?.degree}</p>
      <p className="font-mono uppercase text-xs font-normal text-[#9A9AA3]">
        [{educationDetail?.startDate} - {educationDetail?.endDate}]
      </p>
    </button>
  );
}

export default EducationOption;
