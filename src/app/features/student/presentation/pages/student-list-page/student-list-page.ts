import { AfterViewInit, Component, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student, StudentRepository } from '../../../domain';
import { TranslateModule } from '@ngx-translate/core';
import { Modal } from 'bootstrap';
import { first } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { CourseSelectorComponent } from '../../../../course/presentation';
import { StudentListComponent, StudentListSkeletonComponent } from '../../components';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-student-list-page',
  imports: [CommonModule, TranslateModule, RouterLink, CourseSelectorComponent, StudentListSkeletonComponent, StudentListComponent],
  templateUrl: './student-list-page.html',
  styleUrl: './student-list-page.scss'
})
export class StudentListPage implements OnInit {

  selectedStudent?: Student;
  loading: WritableSignal<boolean> = signal(true);
  students = signal<Student[]>([]);



  constructor(public router: Router, private studentRepository: StudentRepository, private modalService: ModalService) {

  }

  ngOnInit(): void {
    this.getAllStudent(null);

  }




  getAllStudent(courseId: number | null) {
    this.studentRepository.getAllStudents(courseId).pipe(first()).subscribe((result) => {
      this.loading.set(false);

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.students.set(result.value);
    })
  }



  openDeleteModal(student: Student) {
    this.selectedStudent = student;
    this.modalService.showDeleteModal(() => { }, this.onDeleteStudent.bind(this));
  }

  onDeleteStudent() {
    if (!this.selectedStudent) {
      return;
    }
    this.studentRepository.deleteStudent(this.selectedStudent?.id).pipe(first()).subscribe((result) => {

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.students.set(this.students().filter((student) => student.id != this.selectedStudent?.id));
    })


  }

}
