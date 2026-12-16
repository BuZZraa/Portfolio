import About from "../components/About/About";
import ContactUs from "../components/Contact/ContactUs";
import Education from "../components/Education/Education";
import Experience from "../components/Experience/Experience";
import Hero from "../components/Hero/Hero";
import Projects from "../components/Projects/Projects";
import SkillsAndCertifications from "../components/SkillsAndCertifications/SkillsAndCertifications";

function Homepage() {

  return (
    <div className="flex flex-col gap-12 sm:p-20">
      <Hero />
      <About />
      <SkillsAndCertifications />
      <Experience />
      <Education />
      <Projects />
      <ContactUs />
    </div>
  );
}

export default Homepage;
