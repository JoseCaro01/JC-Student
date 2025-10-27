import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, of, switchMap } from 'rxjs';
import { Course, CourseRepository } from '../../domain';
import { CourseRequest } from '../models';
import { environment } from '../../../../../enviroments/enviroment';
import { Result } from '../../../../core';


/**
 * Concrete implementation of CourseRepository that uses HttpClient
 * to communicate with the backend REST API.
 */
@Injectable({
  providedIn: 'root',
})
export class CourseRepositoryImpl implements CourseRepository {
  private readonly apiUrl = environment.apiUrl + '/courses';

  constructor(private http: HttpClient) {
  }


  createCourse(request: Course): Observable<Result<Course, string>> {
    const body: CourseRequest = { id: request.id == -1 ? undefined : request.id, name: request.name, programmingLanguage: request.programmingLanguage }
    return this.http.post<Course>(this.apiUrl, body).pipe(
      switchMap(course => of(Result.success<Course, string>(course))),
      catchError(err => of(Result.failure<Course, string>(err.error.message ?? 'Something goes wrong in the server')))
    );
  }

  updateCourse(id: number, request: Course): Observable<Result<Course, string>> {
    const body: CourseRequest = { id: request.id == -1 ? undefined : request.id, name: request.name, programmingLanguage: request.programmingLanguage }

    return this.http.put<Course>(`${this.apiUrl}/${id}`, body).pipe(
      switchMap(course => of(Result.success<Course, string>(course))),
      catchError(err => of(Result.failure<Course, string>(err.error.message ?? 'Something goes wrong in the server')))
    );
  }

  getAllCourses(): Observable<Result<Course[], string>> {
    return this.http.get<Course[]>(this.apiUrl).pipe(
      switchMap(courses => of(Result.success<Course[], string>(courses))),
      catchError(err => {
        console.log(err)
        return of(Result.failure<Course[], string>(err.error.message));
      })
    );
  }

  getCourse(id: number): Observable<Result<Course, string>> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`).pipe(
      switchMap(course => of(Result.success<Course, string>(course))),
      catchError(err => of(Result.failure<Course, string>(err.error.message ?? 'Something goes wrong in the server')))
    );
  }

  getDetailedCourse(id: number): Observable<Result<Course, string>> {
    return this.http.get<Course>(`${this.apiUrl}/${id}/detail`).pipe(
      switchMap(course => of(Result.success<Course, string>(course))),
      catchError(err => of(Result.failure<Course, string>(err.error.message ?? 'Something goes wrong in the server')))
    );
  }

  deleteCourse(id: number): Observable<Result<void, string>> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      switchMap(() => of(Result.success<void, string>(undefined))),
      catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
    );
  }

  
}
