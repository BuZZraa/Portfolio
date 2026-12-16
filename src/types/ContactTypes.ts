import type { SVGProps } from "react";

export type ContactType = {
  id: string;
  label: string;
  link: string;
  icon: React.ReactElement<SVGProps<SVGSVGElement>>;
};

export type ContactLinkPropsType = {
  icon: React.ReactElement<SVGProps<SVGSVGElement>>;
  label: string;
  link: string;
};
