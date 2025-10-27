import { Component, signal, WritableSignal } from '@angular/core';
import { StudentFormComponent } from '../../components';
import { Student, StudentRepository } from '../../../domain';
import { first } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ErrorModalComponent } from '../../../../../shared';
import { Location } from '@angular/common';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-create-student-page',
  imports: [TranslateModule, StudentFormComponent,],
  templateUrl: './create-student-page.html',
  styleUrl: './create-student-page.scss'
})
export class CreateStudentPage {

  loading: WritableSignal<boolean> = signal(false);
  error: WritableSignal<string> = signal('');

  constructor(public location: Location, private studentRepository: StudentRepository, private modalService: ModalService) { }

  onCreateStudent(student: Student) {
    this.loading.set(true);
    this.studentRepository.createStudent(student).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.location.back()

    })
  }

}
