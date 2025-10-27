import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { first } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { Assignment, AssignmentRepository } from '../../../domain';
import { TranslateModule } from '@ngx-translate/core';
import { AssigmentFormComponent, AssigmentFormSkeletonComponent } from '../../components';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-edit-assignment-page',
  imports: [CommonModule, TranslateModule, AssigmentFormComponent, AssigmentFormSkeletonComponent],
  templateUrl: './edit-assignment-page.html',
  styleUrl: './edit-assignment-page.scss'
})
export class EditAssignmentPage implements OnInit {

  private assignmentId!: number;
  assignment: WritableSignal<Assignment | undefined> = signal(undefined);
  loading: WritableSignal<boolean> = signal(false);


  constructor(public location: Location, private activatedRoute: ActivatedRoute, private assignmentRepository: AssignmentRepository, private modalService: ModalService) {

  }
  ngOnInit(): void {
    this.assignmentId = this.activatedRoute.snapshot.params['id'];
    this.getAssignment(this.assignmentId);
  }

  getAssignment(id: number) {
    this.assignmentRepository.getAssignment(id).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }

      this.assignment.set(result.value);
    })

  }

  onEditAssignment(assignment: Assignment) {
    this.loading.set(true);
    this.assignmentRepository.updateAssignment(this.assignmentId, assignment).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.location.back();

    })
  }

}
