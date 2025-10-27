/**
 * Represents an authentication token returned from the backend.
 */
export interface AuthToken {
  accessToken: string;  // JWT token
  tokenType: 'Bearer';  // Siempre 'Bearer'
  expiresIn: number;   // Opcional, segundos hasta expiración
}
