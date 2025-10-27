/**
 * DTO for creating or updating a Course.
 * Mirrors the API request payload used in the backend.
 */
export interface CourseRequest {
  id?:number
  name: string;
  programmingLanguage: string;
}
