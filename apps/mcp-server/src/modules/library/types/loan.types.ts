import { LibraryMaterial } from './material.types.js';

export enum LoanStatus {
  ACTIVE = 'ACTIVE',
  RETURNED = 'RETURNED',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

export type LibraryLoan = {
  id: string;
  userId: string;
  loanDate: Date;
  dueDate: Date;
  returnedAt?: Date | null;
  status: LoanStatus;
  materialId: string;
  material?: LibraryMaterial | null;
  campusId: string;
  createdAt: Date;
  updatedAt: Date;
};
