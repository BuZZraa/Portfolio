import SkillsSlideshow from "../../assets/SkillsSlideshow";
import { useTypewriter } from "../../hooks/useTypeWriter";
import Pill from "../Pill";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Hero() {
  const role = useTypewriter([
    "Full-Stack App Developer",
    "Learning Cloud & DevOps",
    "Building for the Cloud",
  ]);

  const codeTheme = {
    'code[class*="language-"]': {
      color: "#D4D4D8",
      background: "transparent",
      fontFamily: "monospace",
      fontSize: "12px",
      lineHeight: "1.8",
    },
    'pre[class*="language-"]': {
      color: "#D4D4D8",
      background: "transparent",
    },
    keyword: { color: "#5DDCFF" },
    string: { color: "#C3E88D" },
    property: { color: "#F78FB3" },
    punctuation: { color: "#A1A1AA" },
    operator: { color: "#89DDFF" },
    number: { color: "#F78C6C" },
    boolean: { color: "#FF9CAC" },
    function: { color: "#82AAFF" },
    comment: { color: "#676E7A", fontStyle: "italic" },
  };

  return (
    <div className="flex flex-col gap-16 min-h-[70dvh]">
      <div className="flex flex-col items-start gap-8 p-6 justify-between lg:px-20 lg:flex-row">
        <div className="flex flex-col gap-8 lg:w-1/2">
          <Pill label="Open to work · Shifting to Cloud" showDot />
          <div className="flex flex-col gap-2">
            <h1 className="text-white/60 uppercase font-mono tracking-widest text-xl font-extralight">
              Prashant Bajracharya
            </h1>
            <p className="font-medium text-4xl sm:text-6xl">
              {role}
              <span
                aria-hidden="true"
                className="text-[#D4FF3F]"
              >
                _
              </span>
            </p>{" "}
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-white/60">
              I build user-friendly MERN stack applications and I'm now shifting
              to the cloud, focusing on deploying, scaling, and running them in
              production.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="flex items-center gap-2 py-3 px-6 bg-white text-black rounded-xl text-sm transition duration-300 cursor-pointer active:scale-95 hover:-translate-y-0.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1.25em"
                  height="1.25em"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M22 19V9a2 2 0 0 0-2-2h-6.764a2 2 0 0 1-1.789-1.106l-.894-1.788A2 2 0 0 0 8.763 3H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2"
                  ></path>
                </svg>
                <span>View Projects</span>
              </button>
              <button className="flex items-center gap-2 py-3 px-6 bg-black border border-white/40 rounded-xl text-sm transition duration-300 cursor-pointer active:scale-95 hover:-translate-y-0.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1.25em"
                  height="1.25em"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.877a2 2 0 0 0 1.94-1.515L22 17"
                  ></path>
                </svg>
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0d0d0f]/90 backdrop-blur-md shadow-2xl lg:w-1/2 ">
          <div className="flex items-center gap-4 border-b border-white/10 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>
            <span className="font-mono text-xs tracking-wide text-neutral-400">
              prashant.config.js
            </span>
          </div>

          <div className="p-6 w-full">
            <SyntaxHighlighter
              language="javascript"
              style={codeTheme}
              wrapLongLines={true}
              customStyle={{
                background: "transparent",
                padding: 0,
                margin: 0,
                overflow: "hidden",
                whiteSpace: "pre-wrap",
                wordBreak: "normal",
              }}
              codeTagProps={{
                style: {
                  fontFamily: "inherit",
                },
              }}
            >
              {`const developer = {
  name: "Prashant Bajracharya",
  role: "Full-Stack Developer",
  stack: ["MongoDB", "ExpressJS", "ReactJS", "NodeJS", "TypeScript"],
  learning: "Cloud & DevOps",
  lookingFor: "Junior Cloud Engineer / Junior DevOps Engineer",
  status: "Available"
};`}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
      <div className="p-6 lg:px-20">
        <SkillsSlideshow />
      </div>
    </div>
  );
}

export default Hero;
