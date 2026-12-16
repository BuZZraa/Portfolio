export type ProjectType = {
  id: string;
  fileName: string;
  code: string;
  link: string;
};

export type SelectedProjectType =
  | (ProjectType & {
      selectedProjectIndex: number;
    })
  | undefined;

export type ProjectDetailPropsType = {
  project?: SelectedProjectType;
  totalProjects: ProjectType[];
  onProjectChange: React.Dispatch<React.SetStateAction<SelectedProjectType>>;
};
