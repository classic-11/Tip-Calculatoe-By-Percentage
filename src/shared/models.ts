export type QualityKey = 'okay' | 'good' | 'excellent';

export interface TipInput {
  serviceCost: number;
  quality: QualityKey;
  roundUp: boolean;
}

export interface TipResult {
  tipAmount: number;
  totalAmount: number;
}
