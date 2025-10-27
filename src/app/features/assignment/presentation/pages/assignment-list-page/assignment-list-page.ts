import { CommonModule } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { first } from 'rxjs';
import { Assignment, AssignmentRepository } from '../../../domain';
import { CourseSelectorComponent } from '../../../../course/presentation';
import { AssigmentListComponent, AssigmentListSkeletonComponent } from '../../components';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-assignment-list-page',
  imports: [CommonModule, TranslateModule, RouterLink, CourseSelectorComponent, AssigmentListComponent, AssigmentListSkeletonComponent],
  templateUrl: './assignment-list-page.html',
  styleUrl: './assignment-list-page.scss'
})
export class AssignmentListPage {

  selectedAssignment?: Assignment;
  loading: WritableSignal<boolean> = signal(true);
  assignments = signal<Assignment[]>([]);



  constructor(public router: Router, private assignmentRepository: AssignmentRepository, private modalService: ModalService) {

  }

  ngOnInit(): void {
    this.getAllAssignment(null);

  }



  getAllAssignment(courseId: number | null) {
    this.assignmentRepository.getAllAssignments(courseId).pipe(first()).subscribe((result) => {
      this.loading.set(false);

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.assignments.set(result.value);
    })
  }



  openDeleteModal(assignment: Assignment) {
    this.selectedAssignment = assignment;
    this.modalService.showDeleteModal(() => { }, this.onDeleteAssignment.bind(this));
  }

  onDeleteAssignment() {
    if (!this.selectedAssignment) {
      return;
    }
    this.assignmentRepository.deleteAssignment(this.selectedAssignment?.id).pipe(first()).subscribe((result) => {

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });

        return;
      }
      this.assignments.set(this.assignments().filter((assignment) => assignment.id != this.selectedAssignment?.id));
    })

  }


}
