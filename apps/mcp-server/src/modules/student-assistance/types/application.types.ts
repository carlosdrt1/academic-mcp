import { AidCall } from './aid-call.types.js';

export enum ApplicationStatus {
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export type Application = {
  id: string;
  callId: string;
  studentId: string;
  status: ApplicationStatus;
  submittedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  aidCall?: AidCall;
};
