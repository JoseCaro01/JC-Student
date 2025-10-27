import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, from, Observable, of, switchMap } from 'rxjs';
import { LoginRequest } from '../models';
import { AuthRepository, AuthToken, User } from '../../domain';
import { Result } from '../../../../core';
import { environment } from '../../../../../enviroments/enviroment';

/**
 * Repository implementation to interact with Auth-related API endpoints.
 * Provides login, getUser, and createUser methods with consistent error handling.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthRepositoryImpl implements AuthRepository {

  /** Base URL for API calls (configured in Spring Boot as /api) */
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  login(credentials: LoginRequest): Observable<Result<AuthToken, string>> {
    return from(
      this.http
        .get<AuthToken>(`${this.baseUrl}/login`, {
          params: { username: credentials.email, password: credentials.password },
        })
        .pipe(
          switchMap(value => {
            localStorage.setItem('token', JSON.stringify(value))
            return of(Result.success<AuthToken, string>(value))
          }),
          catchError(err => {
            return of(Result.failure<AuthToken, string>(err.error.message ?? 'Something goes wrong in the server'));
          })
        )
    );
  }


  getUser(): Observable<Result<User, string>> {
    return from(
      this.http.get<User>(`${this.baseUrl}/users`).pipe(
        switchMap(user => of(Result.success<User, string>(user))),
        catchError(err => of(Result.failure<User, string>(err.error.message ?? 'Something goes wrong in the server')))
      )
    );
  }


  createUser(user: User): Observable<Result<User, string>> {
    return from(
      this.http.post<User>(`${this.baseUrl}/users`, user).pipe(
        switchMap(createdUser => of(Result.success<User, string>(createdUser))),
        catchError(err => of(Result.failure<User, string>(err.error.message ?? 'Something goes wrong in the server')))
      )
    );
  }


  logout(): Observable<Result<boolean, string>> {
    try {
      localStorage.removeItem('token'); // Clear stored token
      return of(Result.success<boolean, string>(true));
    } catch (err: any) {
      return of(Result.failure<boolean, string>(err.error.message ?? 'Something goes wrong in the server'));
    }
  }

}
