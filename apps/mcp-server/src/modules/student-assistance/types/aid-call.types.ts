export enum CallStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
  SUSPENDED = 'SUSPENDED',
}

export type AidCall = {
  id: string;
  title: string;
  modality: string;
  status: CallStatus;
  openAt: Date;
  closesAt: Date;
  createdAt: Date;
  updatedAt: Date;
};
