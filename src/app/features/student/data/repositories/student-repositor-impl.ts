import { catchError, Observable, of, switchMap } from "rxjs";
import { Result } from "../../../../core";
import { Student, StudentAssignment, StudentProject, StudentRepository } from "../../domain";
import { StudentAssignmentRequest, StudentProjectRequest, StudentRequest } from "../models";
import { environment } from "../../../../../enviroments/enviroment";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root', })
export class StudentRepositoryImpl implements StudentRepository {

    private readonly apiUrl = environment.apiUrl + '/students';

    constructor(private http: HttpClient) {
    }



    createStudent(request: Student): Observable<Result<Student, string>> {
        const body: StudentRequest = { id: request.id == -1 ? undefined : request.id, name: request.name, email: request.email, coursesId: request.courses.map((course) => course.id) }
        return this.http.post<Student>(this.apiUrl, body).pipe(
            switchMap(student => of(Result.success<Student, string>(student))),
            catchError(err => of(Result.failure<Student, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }
    updateStudent(id: number, request: Student): Observable<Result<Student, string>> {
        const body: StudentRequest = { id: id, name: request.name, email: request.email, coursesId: request.courses.map((course) => course.id) }

        return this.http.put<Student>(`${this.apiUrl}/${id}`, body).pipe(
            switchMap(student => of(Result.success<Student, string>(student))),
            catchError(err => of(Result.failure<Student, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }
    getAllStudents(courseId: number | null): Observable<Result<Student[], string>> {
        let params: Record<string, string> = {}
        if (courseId !== null) {
            params = { 'courseId': courseId.toString() }
        }
        return this.http.get<Student[]>(this.apiUrl, { params: params }).pipe(
            switchMap(courses => of(Result.success<Student[], string>(courses))),
            catchError(err => {
                return of(Result.failure<Student[], string>(err.error.message ?? 'Something goes wrong in the server'));
            })
        );
    }
    getStudent(id: number): Observable<Result<Student, string>> {

        return this.http.get<Student>(`${this.apiUrl}/${id}`,).pipe(
            switchMap(student => of(Result.success<Student, string>(student))),
            catchError(err => of(Result.failure<Student, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    getDetailedStudent(id: number, courseId: number): Observable<Result<Student, string>> {

        return this.http.get<Student>(`${this.apiUrl}/${id}/${courseId}/detail`,).pipe(
            switchMap(student => of(Result.success<Student, string>(student))),
            catchError(err => of(Result.failure<Student, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    deleteStudent(id: number): Observable<Result<void, string>> {

        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    evaluateAssignments(id: number, studentAssignments: StudentAssignment[]): Observable<Result<void, string>> {
        const body = studentAssignments.map<StudentAssignmentRequest>((value) => ({ assignmentId: value.assignmentId, score: value.score }))
        return this.http.post<void>(`${this.apiUrl}/${id}/assignments/evaluate`, body).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }

    evaluateProject(studentProject: StudentProject): Observable<Result<void, string>> {
        const body: StudentProjectRequest = { codeQuality: studentProject.codeQuality, functionality: studentProject.functionality, deployment: studentProject.deployment, documentation: studentProject.documentation, extra: studentProject.extra, security: studentProject.security };
        return this.http.post<void>(`${this.apiUrl}/${studentProject.studentId}/projects/${studentProject.projectId}/evaluate`, body).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );
    }


    sendAssignmentsPDF(id: number, courseId: number): Observable<Result<void, string>> {
        return this.http.post<void>(`${this.apiUrl}/${id}/${courseId}/send-score-pdf`,{}).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );

    }

    sendProjectPDF(id: number, courseId: number): Observable<Result<void, string>> {
        return this.http.post<void>(`${this.apiUrl}/${id}/${courseId}/project-send-score-pdf`,{}).pipe(
            switchMap(() => of(Result.success<void, string>(undefined))),
            catchError(err => of(Result.failure<void, string>(err.error.message ?? 'Something goes wrong in the server')))
        );

    }

    generateAssignmentsPDF(id: number, courseId: number): Observable<Result<any, string>> {
        return this.http.get(`${this.apiUrl}/${id}/${courseId}/score-pdf`, { headers: new HttpHeaders({ 'Content-Type': 'application/pdf' }), responseType: 'blob' as 'json' }).pipe(
            switchMap((value) => of(Result.success<any, string>(value))),
            catchError(err => of(Result.failure<any, string>(err.error.message ?? 'Something goes wrong in the server')))
        );

    }

    generateProjectPDF(id: number, courseId: number): Observable<Result<any, string>> {
        return this.http.get(`${this.apiUrl}/${id}/${courseId}/project-score-pdf`, { headers: new HttpHeaders({ 'Content-Type': 'application/pdf' }), responseType: 'blob' as 'json' }).pipe(
            switchMap((value) => of(Result.success<any, string>(value))),
            catchError(err => of(Result.failure<any, string>(err.error.message ?? 'Something goes wrong in the server')))
        );

    }



}