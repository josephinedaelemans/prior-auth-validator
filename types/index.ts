/**
 * Represents a payer-specific rule for a CPT code, including
 * the payer name, CPT code, and associated requirements.
 */
export interface PayerRule {
  /** The name or identifier of the insurance payer */
  payer: string;
  /** The CPT (Current Procedural Terminology) code */
  cpt: string;
  /** Array of requirement descriptions that must be met for this payer/CPT combination */
  requirements: string[];
}

/**
 * Represents the result of validating a prior authorization request
 * against payer rules, including compliance status and detailed feedback.
 */
export interface ValidationResult {
  /** Whether the request is compliant with all requirements */
  is_compliant: boolean;
  /** Array of requirement descriptions that are missing or not met */
  missing_requirements: string[];
  /** Confidence score between 0 and 1 indicating the reliability of the validation */
  confidence: number;
  /** Human-readable explanation of the validation result from the LLM */
  reasoning: string;
}

/**
 * Enum representing the current status of a prior authorization job
 * throughout its lifecycle from validation to completion.
 */
export enum JobStatus {
  /** Job is currently being validated against payer rules */
  VALIDATING = 'VALIDATING',
  /** Job is being prepared for submission */
  PREPARING = 'PREPARING',
  /** Job is being submitted to the payer */
  SUBMITTING = 'SUBMITTING',
  /** Job has completed successfully */
  COMPLETED = 'COMPLETED',
  /** Job has failed at some stage */
  FAILED = 'FAILED',
}

/**
 * Enum representing the execution state of an individual step
 * within a job, independent of the job's overall phase.
 */
export enum StepStatus {
  /** Step has not yet started */
  PENDING = 'pending',
  /** Step is currently executing */
  RUNNING = 'running',
  /** Step has completed successfully */
  COMPLETED = 'completed',
  /** Step has failed during execution */
  FAILED = 'failed',
}

/**
 * Represents a single step in the job execution process,
 * tracking its status, timing, and any errors that occurred.
 */
export interface JobStep {
  /** The name or identifier of the step */
  step: string;
  /** Current execution status of the step */
  status: StepStatus;
  /** ISO 8601 formatted timestamp of when this step was last updated */
  timestamp: string;
  /** Optional error message if the step failed */
  error?: string;
}

/**
 * Represents a complete prior authorization job, tracking its
 * progress, validation results, execution steps, and metadata.
 */
export interface Job {
  /** Unique identifier for the job */
  id: string;
  /** Current status of the job */
  status: JobStatus;
  /** ISO 8601 formatted timestamp of when the job was created */
  created_at: string;
  /** ISO 8601 formatted timestamp of when the job completed, or null if not yet completed */
  completed_at: string | null;
  /** Validation result from checking against payer rules, or null if validation hasn't completed */
  validation_result: ValidationResult | null;
  /** Array of steps executed during the job lifecycle */
  steps: JobStep[];
  /** Number of times this job has been retried */
  retry_count: number;
  /** Error message if the job failed, or null if no error occurred */
  error: string | null;
  /** Array of base64-encoded screenshot image strings captured during the process */
  screenshots: string[];
}

