/**
 * Auto-generated TypeScript types from JSON schemas.
 *
 * DO NOT EDIT MANUALLY - Changes will be overwritten.
 * Run `npm run generate:types` to regenerate.
 */

/**
 * Current state of the multi-node consensus process
 */
export interface ConsensusState {
  /**
   * Array of LLM nodes participating in consensus
   */
  nodes: {
    /**
     * Unique node identifier
     */
    nodeId: string;
    /**
     * 2D PCA-reduced position for visualization
     */
    position: {
      x: number;
      y: number;
      [k: string]: unknown;
    };
    /**
     * Current node status
     */
    status: 'thinking' | 'converged' | 'diverged' | 'slashed';
    [k: string]: unknown;
  }[];
  /**
   * Whether consensus has been reached
   */
  consensusReached: boolean;
  /**
   * Current consensus iteration
   */
  iteration: number;
}

/**
 * A natural language contract submission request
 */
export interface ContractRequest {
  /**
   * The natural language contract to be evaluated
   */
  contractText: string;
  /**
   * User identifier submitting the contract
   */
  userId: string;
  /**
   * Submission timestamp
   */
  timestamp: string;
}

/**
 * Final verdict output from the consensus engine
 */
export interface VerdictReceipt {
  /**
   * Final consensus decision
   */
  verdict: 'approved' | 'rejected' | 'ambiguous';
  /**
   * Confidence score (0-1) based on vector coherence
   */
  confidence: number;
  /**
   * Natural language explanation of the verdict
   */
  reasoning: string;
  /**
   * Verdict completion timestamp
   */
  processedAt: string;
  /**
   * Number of consensus iterations required
   */
  iterations: number;
}

