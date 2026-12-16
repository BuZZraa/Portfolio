import { highlights } from "../../data/about";
import AboutCard from "./AboutCard";

function About() {
  return (
    <div
      className="flex flex-col gap-8 p-6 justify-between items-start lg:px-20 lg:flex-row"
      id="about"
    >
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col self-start gap-4 w-full">
          <p className="uppercase mono-label">01 / About</p>
          <h2 className="font-medium text-4xl">About Me</h2>
        </div>
        <div className="w-full">
          <p className="text-lg text-white/60">
            Hi! I'm Prashant Bajracharya, a full stack developer passionate
            about building modern, scalable, and user friendly web applications.
            I enjoy turning ideas into functional digital solutions and creating
            seamless experiences through clean and efficient code.
            <br />
            <br />I enjoy collaborating with teams, sharing ideas, and solving
            complex problems. Beyond web development, I'm expanding my expertise
            into cloud computing, exploring cloud technologies, infrastructure,
            and scalable solutions to build and deploy applications more
            efficiently.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-6 w-full">
        {highlights.map((highlight) => (
          <AboutCard key={highlight.id} highlight={highlight} />
        ))}
      </div>
    </div>
  );
}

export default About;
