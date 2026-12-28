export interface SectionCommand {
  name: string;
  description: string;
  example?: string;
  slots?: Record<string, string>;
}

export interface SectionContent {
  id: string;
  label: string;
  repoUrl: string;
  intro: string;
  principle?: string;
  groupLabels?: {
    install?: string;
    skills?: string;
    usage?: string;
  };
  install: SectionCommand[];
  skills: SectionCommand[];
  usage: SectionCommand[];
}
