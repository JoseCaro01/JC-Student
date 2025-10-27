import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Student } from '../../../domain';
import { Assignment } from '../../../../assignment/domain';
import { ScoreEnum } from '../../../../../core/domain';

@Component({
  selector: 'app-student-list-component',
  imports: [CommonModule, TranslateModule],
  templateUrl: './student-list-component.html',
  styleUrl: './student-list-component.scss'
})
export class StudentListComponent {

  @Input()
  students: Student[] = [];
  @Input()
  hasDetail:boolean=false;
  @Output()
  onUpdateScore: EventEmitter<ScoreEnum> = new EventEmitter();
  @Output()
  onTapDetailed: EventEmitter<Student> = new EventEmitter();
  @Output()
  onTapEdit: EventEmitter<Student> = new EventEmitter();
  @Output()
  onTapDelete: EventEmitter<Student> = new EventEmitter();


 
}
