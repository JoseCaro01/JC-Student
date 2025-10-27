import { Observable } from 'rxjs';
import { CourseRepositoryImpl, CourseRequest } from '../../data';
import { Course } from '../entities';
import { Result } from '../../../../core';
import { forwardRef, Injectable } from '@angular/core';

/**
 * Abstract repository defining the operations available for Course.
 * Belongs to the Domain layer to ensure the application is decoupled
 * from any concrete implementation (e.g., Http, mock, etc.).
 */
@Injectable({ providedIn: 'root', useClass: forwardRef(() => CourseRepositoryImpl) })
export abstract class CourseRepository {
  /**
 * Creates a new course.
 * @param request The course data to create.
 * @returns Observable<Result<Course, string>> containing the created course or an error message.
 */
  abstract createCourse(request: Course): Observable<Result<Course, string>>;

  /**
 * Updates an existing course.
 * @param id The ID of the course to update.
 * @param request The updated course data.
 * @returns Observable<Result<Course, string>> containing the updated course or an error message.
 */

  abstract updateCourse(id: number, request: Course): Observable<Result<Course, string>>;
  /**
   * Retrieves all courses.
   * @returns Observable<Result<Course[], string>> containing the list of courses or an error message.
   */

  abstract getAllCourses(): Observable<Result<Course[], string>>;


  /**
  * Retrieves course.
  * @returns Observable<Result<Course, string>> containing the course or an error message.
  */

  abstract getCourse(id: number): Observable<Result<Course, string>>;

  /**
  * Retrieves course detailed.
  * @returns Observable<Result<Course, string>> containing the course detailed or an error message.
  */

  abstract getDetailedCourse(id: number): Observable<Result<Course, string>>;

  /**
 * Deletes a course by ID.
 * @param id The ID of the course to delete.
 * @returns Observable<Result<void, string>> indicating success or containing an error message.
 */
  abstract deleteCourse(id: number): Observable<Result<void, string>>;
}
