/**
 * Represents a User in the domain layer.
 * Immutable and does not depend on Angular services or HTTP.
 */
export interface User {
  id: number | null;
  name: string;
  lastName: string;
  email: string;
  password: string;
  roles: string[]; // e.g., ['ROLE_ADMIN']
  creationDate?: Date;
}
