import { Assignment } from "../../../assignment/domain";
import { Project } from "../../../project/domain";
import { Student } from "../../../student/domain";

/**
 * Domain model representing a Course in the academic system.
 * Pure model without concerns of API structure.
 */
export interface Course {
  id: number;
  name: string;
  programmingLanguage: string;
  //Detailed
  students:Student[],
  assignments:Assignment[],
  projects:Project[],
}
