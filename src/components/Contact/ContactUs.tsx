import { contacts } from "../../data/contacts";
import type { ContactType } from "../../types/ContactTypes";
import ContactLink from "./ContactLink";

function ContactUs() {
  return (
    <div className="p-6 lg:px-20 ">
      <div
        className="flex flex-col gap-8 p-6 justify-between items-center section-card md:flex-row lg:p-12"
        id="contact"
      >
        <div className="flex flex-col gap-8 w-full">
          <div className="flex flex-col gap-4">
            <p className="uppercase mono-label">06 / Contact</p>
            <h2 className="text-4xl font-medium break-all lg:text-6xl">
              Let's build <br />
              something<span className="text-[#C8F65D]">.</span>
            </h2>
          </div>
          <p className="text-[#A8A8B1] text-xs md:text-sm">
            Have a project, opportunity, or just want to say hi? Feel free to
            reach out!
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full">
          {contacts.map((contact: ContactType) => (
            <ContactLink
              key={contact.id}
              icon={contact.icon}
              label={contact.label}
              link={contact.link}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
