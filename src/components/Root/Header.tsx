import { useState } from "react";
import { navLinks } from "../../data/header";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex flex-col gap-6 justify-between items-center p-6 lg:py-10 sm:px-20 lg:px-40 xl:flex-row">
      <div className="flex justify-between w-full md:w-fit">
        <div className="shrink-0">
          <img src="/headerLogo.svg" className="w-24" alt="Logo" />
        </div>

        <button
          type="button"
          className="md:hidden hover:bg-neutral-secondary-soft rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
          aria-controls="navbar"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="h-8 w-8"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              d={isOpen ? "M6 6l12 12M18 6L6 18" : "M5 7h14M5 12h14M5 17h14"}
            />
          </svg>
        </button>
      </div>

      <nav
        id="navbar"
        className={`${isOpen ? "flex" : "hidden"} justify-center w-full md:flex md:flex-1`}
      >
        <ul className="flex flex-col gap-1 p-2 rounded-[18px] md:flex-row items-start w-full bg-white/20 justify-center md:w-fit">
          {navLinks.map((navLink) => (
            <li
              key={navLink.label}
              className="py-2 px-4 rounded-[18px] transition duration-300 hover:bg-white/40 hover:-translate-y-0.5"
            >
              <a href={navLink.link}>{navLink.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
