import { Routes } from '@angular/router';
import { CourseListPage, CreateCoursePage, EditCoursePage } from './features/course/presentation';
import { LoginPage } from './features/auth/presentation';
import { authGuard, loginGuard } from './core';
import { CreateStudentPage, EditStudentPage, StudentListPage } from './features/student/presentation';
import { DetailedCoursePage } from './features/course/presentation/pages';
import { AssignmentListPage, CreateAssignmentPage, EditAssignmentPage } from './features/assignment/presentation';
import { CreateProjectPage, EditProjectPage, ProjectListPage } from './features/project/presentation';

export const routes: Routes = [
    { path: 'auth/login', component: LoginPage, canActivate: [loginGuard] },
    {
        path: '', canActivateChild: [authGuard], children: [
            { path: 'courses', component: CourseListPage, },
            { path: 'courses/create', component: CreateCoursePage, },
            { path: 'courses/:id/edit', component: EditCoursePage, },
            { path: 'courses/:id/detail', component: DetailedCoursePage, },

            { path: 'students', component: StudentListPage, },
            { path: 'students/create', component: CreateStudentPage, },
            { path: 'students/:id/edit', component: EditStudentPage, },

            { path: 'assignments', component: AssignmentListPage, },
            { path: 'assignments/create', component: CreateAssignmentPage, },
            { path: 'assignments/:id/edit', component: EditAssignmentPage, },

            { path: 'projects', component: ProjectListPage, },
            { path: 'projects/create', component: CreateProjectPage, },
            { path: 'projects/:id/edit', component: EditProjectPage, },
            { path: '**', redirectTo: 'courses' }
        ]
    },
    { path: '**', redirectTo: '' }
];
