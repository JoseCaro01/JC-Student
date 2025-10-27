import { CommonModule, Location } from '@angular/common';
import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { ErrorModalComponent } from '../../../../../shared';
import { StudentFormComponent, StudentFormSkeletonComponent } from '../../components';
import { TranslateModule } from '@ngx-translate/core';
import { Student, StudentRepository } from '../../../domain';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-edit-student-page',
  imports: [CommonModule, TranslateModule, StudentFormComponent, StudentFormSkeletonComponent],
  templateUrl: './edit-student-page.html',
  styleUrl: './edit-student-page.scss'
})
export class EditStudentPage implements OnInit {

  private studentId!: number;
  student: WritableSignal<Student | undefined> = signal(undefined);
  loading: WritableSignal<boolean> = signal(false);


  constructor(public location: Location, private activatedRoute: ActivatedRoute, private studentRepository: StudentRepository, private modalService: ModalService) {

  }
  ngOnInit(): void {
    this.studentId = this.activatedRoute.snapshot.params['id'];
    this.getStudent(this.studentId);
  }

  getStudent(id: number) {
    this.studentRepository.getStudent(id).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.student.set(result.value);
    })

  }

  onEditStudent(student: Student) {
    this.loading.set(true);
    this.studentRepository.updateStudent(this.studentId, student).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.location.back();
    })
  }

}
