export type LibraryMaterial = {
  id: string;
  title: string;
  author?: string | null;
  category: string;
  type?: string | null;
  description?: string | null;
  accessibleFormat?: string | null;
  totalQuantity: number;
  availableQuantity: number;
  campusId: string;
  createdAt: Date;
  updatedAt: Date;
};
