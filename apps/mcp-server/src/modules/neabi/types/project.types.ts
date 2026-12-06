export enum ProjectType {
  RESEARCH = 'RESEARCH',
  EXTENSION = 'EXTENSION',
  TEACHING = 'TEACHING',
  INTEGRATED = 'INTEGRATED',
}

export enum ProjectStatus {
  PLANNING = 'PLANNING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  SUSPENDED = 'SUSPENDED',
  CANCELLED = 'CANCELLED',
}

export type NeabiProject = {
  id: string;
  title: string;
  description: string;
  type: ProjectType;
  status: ProjectStatus;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
};
