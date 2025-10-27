import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, delay, Observable, of, switchMap } from 'rxjs';
import { Project, ProjectRepository } from '../../domain';
import { environment } from '../../../../../enviroments/enviroment';
import { Result } from '../../../../core';


/**
 * Concrete implementation of ProjectRepository that uses HttpClient
 * to communicate with the backend REST API.
 */
@Injectable({
    providedIn: 'root',
})
export class ProjectRepositoryImpl implements ProjectRepository {
    private readonly apiUrl = environment.apiUrl + '/projects';

    constructor(private http: HttpClient) {
    }

    createProject(request: Project): Observable<Result<Project, string>> {
        return this.http.post<Project>(this.apiUrl, request).pipe(
            switchMap(Project => of(Result.success<Project, string>(Project))),
            catchError(err => of(Result.failure<Project, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    updateProject(id: number, request: Project): Observable<Result<Project, string>> {

        return this.http.put<Project>(`${this.apiUrl}/${id}`, request).pipe(
            switchMap(Project => of(Result.success<Project, string>(Project))),
            catchError(err => of(Result.failure<Project, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    getAllProjects(courseId: number | null): Observable<Result<Project[], string>> {
        let params: Record<string, string> = {}
        if (courseId !== null) {
            params = { 'courseId': courseId.toString() }
        }
        return this.http.get<Project[]>(this.apiUrl, { params: params }).pipe(
            switchMap(Projects => of(Result.success<Project[], string>(Projects))),
            catchError(err => of(Result.failure<Project[], string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    getProject(id: number): Observable<Result<Project, string>> {
        return this.http.get<Project>(`${this.apiUrl}/${id}`).pipe(
            switchMap(Project => of(Result.success<Project, string>(Project))),
            catchError(err => of(Result.failure<Project, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    deleteProject(id: number): Observable<Result<void, string>> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }
}
