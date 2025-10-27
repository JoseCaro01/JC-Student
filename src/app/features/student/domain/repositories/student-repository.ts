import { Observable } from 'rxjs';
import { StudentRepositoryImpl } from '../../data';
import { Result } from '../../../../core';
import { forwardRef, Injectable } from '@angular/core';
import { Student, StudentAssignment, StudentProject } from '../entities';

/**
 * Abstract repository defining the operations available for Course.
 * Belongs to the Domain layer to ensure the application is decoupled
 * from any concrete implementation (e.g., Http, mock, etc.).
 */
@Injectable({ providedIn: 'root', useClass: forwardRef(() => StudentRepositoryImpl) })
export abstract class StudentRepository {
  /**
 * Creates a new student.
 * @param request The Student data to create.
 * @returns Observable<Result<Student, string>> containing the created course or an error message.
 */
  abstract createStudent(request: Student): Observable<Result<Student, string>>;

  /**
 * Updates an existing course.
 * @param id The ID of the student to update.
 * @param request The updated Student data.
 * @returns Observable<Result<Student, string>> containing the updated course or an error message.
 */

  abstract updateStudent(id: number, request: Student): Observable<Result<Student, string>>;

  /**
   * Retrieves all students.
   * @returns Observable<Result<Student[], string>> containing the list of students or an error message.
   */

  abstract getAllStudents(courseId: number | null): Observable<Result<Student[], string>>;

  /**
   * Retrieve the student.
   * @param id The ID of the student to retrieve.
   * @returns Observable<Result<Student, string>> containing the selected Student or an error message.
   */

  abstract getStudent(id: number): Observable<Result<Student, string>>;


  /**
   * Retrieve the student detail.
   * @param id The ID of the student to retrieve.
   * @param courseId The ID of the course to retrieve.
   * @returns Observable<Result<Student, string>> containing the selected Student or an error message.
   */

  abstract getDetailedStudent(id: number, courseId: number): Observable<Result<Student, string>>;


  /**
 * Deletes a course by ID.
 * @param id The ID of the student to delete.
 * @returns Observable<Result<void, string>> indicating success or containing an error message.
 */
  abstract deleteStudent(id: number): Observable<Result<void, string>>;

  /**
* Evaluate a list of assignment.
* @param id The ID of the student to evaluate.
* @param studentAssignments The list of studentAssignment to evaluate
* @returns Observable<Result<void, string>> indicating success or containing an error message.
*/
  abstract evaluateAssignments(id: number, studentAssignments: StudentAssignment[]): Observable<Result<void, string>>;

  /**
* Evaluate a list of assignment.
* @param id The ID of the student to evaluate.
* @param studentProject the studentProject data
* @returns Observable<Result<void, string>> indicating success or containing an error message.
*/
  abstract evaluateProject(studentProject: StudentProject): Observable<Result<void, string>>;


  /**
   * Sends a PDF of assignments for a student in a course.
   * @param id The ID of the student.
   * @param courseId The ID of the course.
   * @returns Observable<Result<void, string>> indicating success or an error message.
   */
  abstract sendAssignmentsPDF(id: number, courseId: number): Observable<Result<void, string>>;

  /**
 * Sends a PDF of the project for a student in a course.
 * @param id The ID of the student.
 * @param courseId The ID of the course.
 * @returns Observable<Result<void, string>> indicating success or an error message.
 */
  abstract sendProjectPDF(id: number, courseId: number): Observable<Result<void, string>>;

  /**
 * Generates a PDF of assignments for a student in a course.
 * @param id The ID of the student.
 * @param courseId The ID of the course.
 * @returns Observable<Result<Course, string>> containing the PDF or an error message.
 */
  abstract generateAssignmentsPDF(id: number, courseId: number): Observable<Result<any, string>>;

  /**
 * Generates a PDF of the project for a student in a course.
 * @param id The ID of the student.
 * @param courseId The ID of the course.
 * @returns Observable<Result<any, string>> containing the PDF or an error message.
 */
  abstract generateProjectPDF(id: number, courseId: number): Observable<Result<any, string>>;

}
