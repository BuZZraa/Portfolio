export type EducationType = {
  id: string;
  degree: string;
  course: string;
  startDate: string;
  endDate: string;
  collegeName: string;
  learnings: string[];
};

export type EducationOptionPropsType = {
  educationDetail: EducationType;
  selectedEducationOption: string;
  onOptionSelect: () => void;
};

export type EducationOptionDetailPropsType = {
  educationDetail: EducationType;
};
