export type CertificationType = {
  id: string;
  title: string;
  instructor: string;
  completionDate: string;
  link: string;
  logo: string;
  completed: boolean;
};

export type CertificationCardPropsType = {
  certificationData: CertificationType; 
}