import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Assignment, AssignmentRepository } from '../../../domain';

import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-assigment-list-component',
  imports: [CommonModule, TranslateModule,],
  templateUrl: './assigment-list-component.html',
  styleUrl: './assigment-list-component.scss'
})
export class AssigmentListComponent {

  @Input()
  assignments: Assignment[] = [];
  @Input()
  isSelectable: boolean = false;
  @Input()
  assignmentSelected?: Assignment;
  @Output()
  onAssignmentSelected: EventEmitter<Assignment> = new EventEmitter();
  @Output()
  onTapEdit: EventEmitter<Assignment> = new EventEmitter();
  @Output()
  onTapDelete: EventEmitter<Assignment> = new EventEmitter();









}
