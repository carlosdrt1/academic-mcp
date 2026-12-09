import { NapneTechnology } from './technology.types.js';

export enum RequestPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum RequestStatus {
  OPEN = 'OPEN',
  UNDER_REVIEW = 'UNDER_REVIEW',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export type NapneFollowUp = {
  id: string;
  description: string;
  outcome?: string | null;
  date: Date;
  responsibleId?: string | null;
  status: string;
  requestId: string;
  createdAt: Date;
};

export type NapneRequest = {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: RequestPriority;
  status: RequestStatus;
  campusId: string;
  requesterId?: string | null;
  technologyId?: string | null;
  technology?: NapneTechnology | null;
  createdAt: Date;
  updatedAt: Date;
};

export type NapneRequestWithFollowUps = NapneRequest & {
  followUps: NapneFollowUp[];
};
