import { AfterViewInit, Component, OnInit, signal, ViewChild, WritableSignal } from '@angular/core';
import { Course, CourseRepository } from '../../../domain';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { first } from 'rxjs';
import { Assignment, AssignmentRepository } from '../../../../assignment/domain';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { Modal } from 'bootstrap';
import { Student, StudentAssignment, StudentProject, StudentRepository } from '../../../../student/domain';
import { StudentListComponent, StudentListSkeletonComponent } from '../../../../student/presentation';
import { AssigmentListComponent, AssigmentListSkeletonComponent } from '../../../../assignment/presentation/components';
import { ProjectListSkeletonComponent } from "../../../../project/presentation/components/project-list-skeleton-component/project-list-skeleton-component";
import { ProjectListComponent } from "../../../../project/presentation/components/project-list-component/project-list-component";
import { Project } from '../../../../project/domain';
import { AssignScoreModal } from "../../components/assign-score-modal/assign-score-modal";
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-detailed-course-page',
  imports: [CommonModule, TranslateModule, RouterModule, AssigmentListComponent, AssigmentListSkeletonComponent, StudentListComponent, StudentListSkeletonComponent, ProjectListSkeletonComponent, ProjectListComponent, AssignScoreModal],
  templateUrl: './detailed-course-page.html',
  styleUrl: './detailed-course-page.scss'
})
export class DetailedCoursePage implements OnInit, AfterViewInit {


  @ViewChild(AssignScoreModal)
  assignScoreModal!: AssignScoreModal;

  private courseId!: number;
  tabs: WritableSignal<'students' | 'assignments' | 'projects'> = signal('students');
  course: WritableSignal<Course | undefined> = signal(undefined);
  loading: WritableSignal<boolean> = signal(true);

  selectedAssignment?: Assignment;
  selectedProject?: Project;
  selectedStudent?: Student;
  assignScoreModalInstance!: Modal;



  constructor(public router: Router, private activatedRoute: ActivatedRoute, private courseRepository: CourseRepository, private assignmentRepository: AssignmentRepository, private studentRepository: StudentRepository, private modalService: ModalService) {

  }

  ngOnInit(): void {
    this.courseId = this.activatedRoute.snapshot.params['id'];
    this.getDetailedCourse(this.courseId);
  }

  ngAfterViewInit(): void {
    this.assignScoreModalInstance = new Modal(document.getElementById('assignScore')!);
  }


  onSelectAssignment($event: Assignment) {
    if ($event.id === this.selectedAssignment?.id) {
      this.selectedAssignment = undefined;
      return;
    }
    this.selectedAssignment = $event;
  }

  openAssignmentDeleteModal(assignment: Assignment) {
    this.selectedAssignment = assignment;
    this.modalService.showDeleteModal(() => { this.selectedAssignment = undefined }, this.onDeleteAssignment.bind(this));
  }

  onDeleteAssignment() {
    if (!this.selectedAssignment) {
      return;
    }
    this.assignmentRepository.deleteAssignment(this.selectedAssignment?.id).pipe(first()).subscribe((result) => {

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      const newCourse: Course = { ...this.course()! }
      newCourse.assignments = newCourse?.assignments.filter((assignment) => assignment.id != this.selectedAssignment?.id) ?? [];
      this.course.set(newCourse);
    })

  }

  openAssignScoreModal(student: Student) {
    this.selectedStudent = student;
    this.assignScoreModalInstance.show()
    this.assignScoreModal.studentId = student.id;
    this.assignScoreModal.getDetailedStudent();
  }

  onSaveScores(event: { assignments: StudentAssignment[], project: StudentProject }) {
    if (!this.selectedStudent) {
      return;
    }

    if (event.project.studentId && event.project.projectId && event.project.codeQuality &&
      event.project.functionality &&
      event.project.security &&
      event.project.extra &&
      event.project.deployment &&
      event.project.documentation) {

      this.studentRepository.evaluateProject(event.project).pipe(first()).subscribe((result) => {

        if (result.isFailure()) {
          this.modalService.showErrorModal(result.error, () => { })

          return;
        }
      })
    }

    if (event.assignments.filter((value) => value.score < 0 || value.score > 3).length == 0) {
      this.studentRepository.evaluateAssignments(this.selectedStudent?.id, event.assignments).pipe(first()).subscribe((result) => {

        if (result.isFailure()) {
          this.modalService.showErrorModal(result.error, () => { })
          return;
        }
      })
    }



    this.assignScoreModalInstance.hide();
  }



  openStudentDeleteModal(student: Student) {
    this.selectedStudent = student;
    this.modalService.showDeleteModal(() => { this.selectedStudent = undefined }, this.onDeleteStudent.bind(this));
  }

  onDeleteStudent() {
    if (!this.selectedStudent) {
      return;
    }
    this.studentRepository.deleteStudent(this.selectedStudent?.id).pipe(first()).subscribe((result) => {

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })

        return;
      }
      const newCourse: Course = { ...this.course()! }
      newCourse.students = newCourse?.students.filter((student) => student.id != this.selectedStudent?.id) ?? [];
      this.course.set(newCourse);
    })

  }


  openProjectDeleteModal(project: Project) {
    this.selectedProject = project;
    this.modalService.showDeleteModal(() => { this.selectedProject = undefined }, this.onDeleteProject.bind(this));
  }

  onDeleteProject() {
    if (!this.selectedProject) {
      return;
    }
    this.assignmentRepository.deleteAssignment(this.selectedProject?.id).pipe(first()).subscribe((result) => {

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })

        return;
      }
      const newCourse: Course = { ...this.course()! }
      newCourse.projects = newCourse?.projects.filter((project) => project.id != this.selectedProject?.id) ?? [];
      this.course.set(newCourse);
    })

  }


  getDetailedCourse(id: number) {
    this.courseRepository.getDetailedCourse(id).pipe(first()).subscribe((result) => {
      this.loading.set(false);

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })

        return;
      }
      this.course.set(result.value);
    })
  }

}
