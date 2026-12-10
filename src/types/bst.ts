export type TraversalType = 'in-order' | 'pre-order' | 'post-order';

export type ComparisonDirection = 'left' | 'right' | 'found' | 'duplicate' | 'inserted';

export interface OperationStep {
  nodeValue: number;
  comparedWith: number;
  direction: ComparisonDirection;
  message: string;
}

export interface OperationResult {
  success: boolean;
  value: number;
  comparisons: number;
  steps: OperationStep[];
}

export interface SerializedBSTNode {
  value: number;
  left: SerializedBSTNode | null;
  right: SerializedBSTNode | null;
}