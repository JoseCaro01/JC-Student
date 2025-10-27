import { ScoreEnum } from "../../../../core/domain";

/**
 * Domain model representing a StudentProject in the academic system.
 * Pure model without concerns of API structure.
 */
export interface StudentProject {
  id: number;
  studentId: number;
  projectId: number;
  codeQuality: ScoreEnum;
  functionality: ScoreEnum;
  security: ScoreEnum;
  documentation: ScoreEnum;
  deployment: ScoreEnum;
  extra: ScoreEnum;
}

