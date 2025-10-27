import { Observable } from 'rxjs';
import { ProjectRepositoryImpl } from '../../data';
import { Project } from '../entities';
import { Result } from '../../../../core';
import { forwardRef, Injectable } from '@angular/core';

/**
 * Abstract repository defining the operations available for project.
 * Belongs to the Domain layer to ensure the application is decoupled
 * from any concrete implementation (e.g., Http, mock, etc.).
 */
@Injectable({ providedIn: 'root', useClass: forwardRef(() => ProjectRepositoryImpl) })
export abstract class ProjectRepository {

  /**
 * Creates a new project.
 * @param request The project data to create.
 * @returns Observable<Result<Project, string>> containing the created project or an error message.
 */
  abstract createProject(request: Project): Observable<Result<Project, string>>;

  /**
 * Updates an existing project.
 * @param id The ID of the project to update.
 * @param request The updated project data.
 * @returns Observable<Result<Project, string>> containing the updated project or an error message.
 */

  abstract updateProject(id: number, request: Project): Observable<Result<Project, string>>;
  /**
   * Retrieves all projects.
   * @returns Observable<Result<Project[], string>> containing the list of projects or an error message.
   */

  abstract getAllProjects(courseId: number | null): Observable<Result<Project[], string>>;


  /**
  * Retrieves project.
  * @returns Observable<Result<Project, string>> containing the project or an error message.
  */

  abstract getProject(id: number): Observable<Result<Project, string>>;


  /**
 * Deletes a project by ID.
 * @param id The ID of the project to delete.
 * @returns Observable<Result<void, string>> indicating success or containing an error message.
 */
  abstract deleteProject(id: number): Observable<Result<void, string>>;
}
