import type { PillPropsType } from "../types/PillTypes";

function Pill({ label, style = "default", showDot = false }: PillPropsType) {
  function getStyles() {
    switch (style) {
      case "neutral":
        return "border-white/25 text-white";
      default:
        return "border-[#8dbf38] text-[#dde9b8]";
    }
  }

  return (
    <div
      className={`py-1 px-3 text-sm rounded-full h-fit border w-fit ${getStyles()}`}
    >
      <p>
        {showDot && (
          <span
            className={`${style === "neutral" ? "text-gray-400" : "text-[#c8f65d]"} animate-pulse`}
          >
            ●
          </span>
        )}{" "}
        {label}
      </p>
    </div>
  );
}

export default Pill;
