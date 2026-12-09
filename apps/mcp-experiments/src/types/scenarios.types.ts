export type Complexity = 'low' | 'medium' | 'high';

export type Sector = 'neabi' | 'napne' | 'library' | 'student_assistance';

export type ExpectedTools = {
  name: string;
  arguments?: Record<string, unknown>;
  optional?: boolean;
};

export type Scenario = {
  id: string;
  name: string;
  prompt: string;
  expectedTools: ExpectedTools[];
  complexity: Complexity;
  sectors: Sector[];
};
