export enum TechnologyStatus {
  AVAILABLE = 'AVAILABLE',
  IN_USE = 'IN_USE',
  UNDER_MAINTENANCE = 'UNDER_MAINTENANCE',
  UNAVAILABLE = 'UNAVAILABLE',
}

export type NapneTechnology = {
  id: string;
  name: string;
  description: string;
  type: string;
  quantity: number;
  availableQuantity: number;
  status: TechnologyStatus;
  campusId: string;
  createdAt: Date;
  updatedAt: Date;
};
