import type { ContactLinkPropsType } from "../../types/ContactTypes";

function ContactLink({ label, link, icon }: ContactLinkPropsType) {
  return (
    <a
      className="p-4 border text-xs shrink-0 break-all border-white/20 rounded-[18px] flex justify-between items-center transition duration-300 hover:cursor-pointer hover:scale-105 hover:-translate-0.5 hover:bg-white/40 md:text-sm"
      rel="noopener noreferrer"
      href={link}
      target="_blank"
    >
      <div className="flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        className="shrink-0"
      >
        <path d="M0 0h24v24H0z" fill="none" />
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        >
          <path d="M4 20 20 4" />
          <path d="M10 4h10v10" />
        </g>
      </svg>
    </a>
  );
}

export default ContactLink;
