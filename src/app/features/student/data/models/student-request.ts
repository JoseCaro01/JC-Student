/**
 * DTO for creating or updating a Student.
 * Mirrors the API request payload used in the backend.
 */
export interface StudentRequest {
    id?:number
    name: string
    email: string
    coursesId: number[]

}