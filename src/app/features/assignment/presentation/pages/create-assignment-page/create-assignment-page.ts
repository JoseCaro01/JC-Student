import { Component, signal, WritableSignal } from '@angular/core';
import { first } from 'rxjs';
import { Assignment, AssignmentRepository } from '../../../domain';
import { CommonModule, Location } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { AssigmentFormComponent } from '../../components';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-create-assignment-page',
  imports: [CommonModule, TranslateModule, AssigmentFormComponent],
  templateUrl: './create-assignment-page.html',
  styleUrl: './create-assignment-page.scss'
})
export class CreateAssignmentPage {


  loading: WritableSignal<boolean> = signal(false);

  constructor(public location: Location, private assignmentRepository: AssignmentRepository, private modalService: ModalService) { }

  onCreateAssignment(assignment: Assignment) {
    this.loading.set(true);
    this.assignmentRepository.createAssignment(assignment).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.location.back();
    })
  }


}
