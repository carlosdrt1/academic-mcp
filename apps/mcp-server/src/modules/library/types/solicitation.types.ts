export enum SolicitationStatus {
  OPEN = 'OPEN',
  UNDER_REVIEW = 'UNDER_REVIEW',
  FULFILLED = 'FULFILLED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export type LibrarySolicitation = {
  id: string;
  title: string;
  description: string;
  requestingSector: string;
  requesterId?: string | null;
  status: SolicitationStatus;
  campusId: string;
  createdAt: Date;
  updatedAt: Date;
};
