export enum DescriptionType {
  CONCISE = 'concise',
  MODERATE = 'moderate',
  DETAILED = 'detailed',
}

export type ToolDescription = {
  concise: string;
  moderate: string;
  detailed: string;
};
