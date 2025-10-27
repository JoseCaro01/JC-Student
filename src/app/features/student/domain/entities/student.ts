import { Course } from "../../../course/domain";
import { StudentAssignment } from "./student-assignment";
import { StudentProject } from "./student-project";

/**
 * Domain model representing a Student in the academic system.
 * Pure model without concerns of API structure.
 */
export interface Student {
    id: number;
    name: string;
    email: string;
    courses: Course[]
    //Detailed
    detailedCourse?:Course
    studentAssignment?:StudentAssignment[]
    studentProject?:StudentProject[]
}
