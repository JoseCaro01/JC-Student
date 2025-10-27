import { ScoreEnum } from "../../../../core/domain";

/**
 * Domain model representing a StudentAssignment in the academic system.
 * Pure model without concerns of API structure.
 */
export interface StudentAssignment {
  id: number;
  studentId: number;
  assignmentId: number;
  score: ScoreEnum; 
}

