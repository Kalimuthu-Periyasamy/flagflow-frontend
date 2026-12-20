export interface Flag {
  id: number;
  featureName: string;
  featureKey: string;
  description: string | null;
  enabled: boolean;
  version: number;
  updatedAt: string;
}
export type Draft = Pick<Flag, 'featureName' | 'featureKey' | 'description' | 'enabled'> & Partial<Flag>;
export interface Audit {
  id: number;
  featureKey: string;
  action: string;
  changedAt: string;
  changedBy: string;
  oldValue: Flag | null;
  newValue: Flag | null;
}
