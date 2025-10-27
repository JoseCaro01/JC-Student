import { Observable } from 'rxjs';
import { AssignmentRepositoryImpl } from '../../data';
import { Assignment } from '../entities';
import { Result } from '../../../../core';
import { forwardRef, Injectable } from '@angular/core';

/**
 * Abstract repository defining the operations available for assignment.
 * Belongs to the Domain layer to ensure the application is decoupled
 * from any concrete implementation (e.g., Http, mock, etc.).
 */
@Injectable({ providedIn: 'root', useClass: forwardRef(() => AssignmentRepositoryImpl) })
export abstract class AssignmentRepository {

  /**
 * Creates a new assignment.
 * @param request The assignment data to create.
 * @returns Observable<Result<Assignment, string>> containing the created assignment or an error message.
 */
  abstract createAssignment(request: Assignment): Observable<Result<Assignment, string>>;

  /**
 * Updates an existing assignment.
 * @param id The ID of the assignment to update.
 * @param request The updated assignment data.
 * @returns Observable<Result<Assignment, string>> containing the updated assignment or an error message.
 */

  abstract updateAssignment(id: number, request: Assignment): Observable<Result<Assignment, string>>;
  /**
   * Retrieves all assignments.
   * @returns Observable<Result<Assignment[], string>> containing the list of assignments or an error message.
   */

  abstract getAllAssignments(courseId: number | null): Observable<Result<Assignment[], string>>;


  /**
  * Retrieves assignment.
  * @returns Observable<Result<Assignment, string>> containing the assignment or an error message.
  */

  abstract getAssignment(id: number): Observable<Result<Assignment, string>>;


  /**
 * Deletes a assignment by ID.
 * @param id The ID of the assignment to delete.
 * @returns Observable<Result<void, string>> indicating success or containing an error message.
 */
  abstract deleteAssignment(id: number): Observable<Result<void, string>>;
}
