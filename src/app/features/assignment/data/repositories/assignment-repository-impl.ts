import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, of, switchMap } from 'rxjs';
import { Assignment, AssignmentRepository } from '../../domain';
import { environment } from '../../../../../enviroments/enviroment';
import { Result } from '../../../../core';


/**
 * Concrete implementation of AssignmentRepository that uses HttpClient
 * to communicate with the backend REST API.
 */
@Injectable({
    providedIn: 'root',
})
export class AssignmentRepositoryImpl implements AssignmentRepository {
    private readonly apiUrl = environment.apiUrl + '/assignments';

    constructor(private http: HttpClient) {
    }

    createAssignment(request: Assignment): Observable<Result<Assignment, string>> {
        return this.http.post<Assignment>(this.apiUrl, request).pipe(
            switchMap(assignment => of(Result.success<Assignment, string>(assignment))),
            catchError(err => of(Result.failure<Assignment, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    updateAssignment(id: number, request: Assignment): Observable<Result<Assignment, string>> {

        return this.http.put<Assignment>(`${this.apiUrl}/${id}`, request).pipe(
            switchMap(assignment => of(Result.success<Assignment, string>(assignment))),
            catchError(err => of(Result.failure<Assignment, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    getAllAssignments(courseId: number | null): Observable<Result<Assignment[], string>> {
        let params: Record<string, string> = {}
        if (courseId !== null) {
            params = { 'courseId': courseId.toString() }
        }
        return this.http.get<Assignment[]>(this.apiUrl, { params: params }).pipe(
            switchMap(assignments => of(Result.success<Assignment[], string>(assignments))),
            catchError(err => of(Result.failure<Assignment[], string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    getAssignment(id: number): Observable<Result<Assignment, string>> {
        return this.http.get<Assignment>(`${this.apiUrl}/${id}`).pipe(
            switchMap(assignment => of(Result.success<Assignment, string>(assignment))),
            catchError(err => of(Result.failure<Assignment, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    deleteAssignment(id: number): Observable<Result<void, string>> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }
}
