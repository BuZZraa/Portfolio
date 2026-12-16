import type { ContactType } from "../types/ContactTypes";

export const contacts: ContactType[] = [
  {
    id: "gmail",
    label: "prashantbajracharya88@gmail.com",
    link: "mailto:prashantbajracharya88@gmail.com",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1.3em"
        height="1.3em"
        viewBox="0 0 512 512"
        className="shrink-0"
      >
        <path
          fill="#fff"
          d="m512 157.3l-53 39.8l-53 39.8V98.3l30.8-23c14.6-10.9 33-12.6 49.3-4.5s26 23.9 26 42.1v44.4zm-106.1 96.2v192.8h77c16.1 0 29.1-13.1 29.1-29.1V174l-53 39.8zM0 417.4c0 16 13.1 29 29.1 29h77V253.5L0 174zm0-304.6v44.5l106.1 79.5V98.3L75.3 75.2c-14.6-11-33-12.6-49.3-4.5C9.7 78.9 0 94.6 0 112.8m256 97.9L119.4 108.3v138.5L256 349.3l136.6-102.4V108.3z"
        ></path>
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "linkedin.com/PrashantBajracharya",
    link: "https://www.linkedin.com/in/prashant-bajracharya-432a19282",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1.3em"
        height="1.3em"
        viewBox="0 0 24 24"
        className="shrink-0"
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M1 2.838A1.84 1.84 0 0 1 2.838 1H21.16A1.837 1.837 0 0 1 23 2.838V21.16A1.84 1.84 0 0 1 21.161 23H2.838A1.84 1.84 0 0 1 1 21.161zm8.708 6.55h2.979v1.496c.43-.86 1.53-1.634 3.183-1.634c3.169 0 3.92 1.713 3.92 4.856v5.822h-3.207v-5.106c0-1.79-.43-2.8-1.522-2.8c-1.515 0-2.145 1.089-2.145 2.8v5.106H9.708zm-5.5 10.403h3.208V9.25H4.208zM7.875 5.812a2.063 2.063 0 1 1-4.125 0a2.063 2.063 0 0 1 4.125 0"
          clipRule="evenodd"
        ></path>
      </svg>
    ),
  },
  {
    id: "github",
    label: "github.com/BuZZraa",
    link: "https://github.com/buzzraa",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1.3em"
        height="1.3em"
        viewBox="0 0 1536 1504"
        className="shrink-0"
      >
        <path
          fill="currentColor"
          d="M768 0q209 0 385.5 103T1433 382.5T1536 768q0 251-146.5 451.5T1011 1497q-27 5-40-7t-13-30q0-3 .5-76.5t.5-134.5q0-97-52-142q57-6 102.5-18t94-39t81-66.5t53-105T1258 728q0-119-79-206q37-91-8-204q-28-9-81 11t-92 44l-38 24q-93-26-192-26t-192 26q-16-11-42.5-27T450 331.5T365 318q-45 113-8 204q-79 87-79 206q0 85 20.5 150T351 983t80.5 67t94 39t102.5 18q-39 36-49 103q-21 10-45 15t-57 5t-65.5-21.5T356 1146q-19-32-48.5-52t-49.5-24l-20-3q-21 0-29 4.5t-5 11.5t9 14t13 12l7 5q22 10 43.5 38t31.5 51l10 23q13 38 44 61.5t67 30t69.5 7t55.5-3.5l23-4q0 38 .5 88.5t.5 54.5q0 18-13 30t-40 7q-232-77-378.5-277.5T0 768q0-209 103-385.5T382.5 103T768 0M291 1103q3-7-7-12q-10-3-13 2q-3 7 7 12q9 6 13-2m31 34q7-5-2-16q-10-9-16-3q-7 5 2 16q10 10 16 3m30 45q9-7 0-19q-8-13-17-6q-9 5 0 18t17 7m42 42q8-8-4-19q-12-12-20-3q-9 8 4 19q12 12 20 3m57 25q3-11-13-16q-15-4-19 7t13 15q15 6 19-6m63 5q0-13-17-11q-16 0-16 11q0 13 17 11q16 0 16-11m58-10q-2-11-18-9q-16 3-14 15t18 8t14-14"
        ></path>
      </svg>
    ),
  },
];
