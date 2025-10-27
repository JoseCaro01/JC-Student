import { forwardRef, Injectable } from "@angular/core";
import { AuthRepositoryImpl, LoginRequest } from "../../data";
import { AuthToken, User } from "../entities";
import { Result } from "../../../../core";
import { Observable } from "rxjs";

/**
 * Abstract repository defining authentication operations.
 * <p>
 * This is part of the Domain layer and declares the contract for authentication-related actions.
 * The actual implementation is provided by the Data layer (`AuthRepositoryImpl`).
 */
@Injectable({ providedIn: 'root', useClass: forwardRef(() => AuthRepositoryImpl) })
export abstract class AuthRepository {

  /**
   * Authenticates a user using email and password.
   * <p>
   * Should return an {@link AuthToken} on successful login or an error message if authentication fails.
   *
   * @param credentials The login credentials containing email and password.
   * @returns Observable of {@link Result} containing {@link AuthToken} on success or a string error message.
   */
  abstract login(credentials: LoginRequest): Observable<Result<AuthToken, string>>;

  /**
   * Retrieves the currently authenticated user's information.
   * <p>
   * Uses the stored authentication context (e.g., token) to fetch the user details.
   *
   * @returns Observable of {@link Result} containing {@link User} on success or a string error message.
   */
  abstract getUser(): Observable<Result<User, string>>;

  /**
   * Registers a new user in the system.
   * <p>
   * Accepts a {@link User} domain object and creates it via the backend API.
   *
   * @param user The {@link User} domain object to create.
   * @returns Observable of {@link Result} containing the created {@link User} on success or a string error message.
   */
  abstract createUser(user: User): Observable<Result<User, string>>;

  /**
 * Logs out the currently authenticated user.
 * <p>
 * Clears any stored authentication context (e.g., token) and invalidates the session on the backend if needed.
 *
 * @returns Observable of {@link Result} containing `true` on successful logout or a string error message.
 */
abstract logout(): Observable<Result<boolean, string>>;
}
