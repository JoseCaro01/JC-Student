import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Assignment } from '../../../domain';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ProgressCircularIndicatorComponent } from '../../../../../shared';
import { CourseSelectorComponent } from "../../../../course/presentation/components/course-selector-component/course-selector-component";

@Component({
  selector: 'app-assigment-form-component',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TranslateModule, ProgressCircularIndicatorComponent, CourseSelectorComponent],
  templateUrl: './assigment-form-component.html',
  styleUrl: './assigment-form-component.scss'
})
export class AssigmentFormComponent implements OnInit {


  @Input()
  assignment?: Assignment;
  @Input()
  isLoading: boolean = false;
  @Output()
  onCancel: EventEmitter<void> = new EventEmitter();
  @Output()
  onCreatedOrUpdateAssignment: EventEmitter<Assignment> = new EventEmitter();
  createOrUpdateAssignment!: FormGroup;



  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.createOrUpdateAssignment = this.fb.group({
      name: new FormControl(this.assignment?.name ?? '', [Validators.required]),
      description: new FormControl(this.assignment?.description ?? '', [Validators.required,]),
      obligatory: new FormControl(this.assignment?.obligatory ?? '', []),
      courseId: new FormControl(this.assignment?.courseId ?? '', [Validators.required])
    })
  }

  onSubmit() {
    const data: Partial<Assignment> = this.createOrUpdateAssignment.value;
    if (data.name && data.description && data.courseId) {
      const assignment: Assignment = { id: this.assignment?.id ?? -1, name: data.name, description: data.description, obligatory: data.obligatory ?? false, courseId: data.courseId };
      this.onCreatedOrUpdateAssignment.emit(assignment)
    }
  }


  onUpdateCourses(newCourse: number | null) {
    this.createOrUpdateAssignment.get('courseId')?.setValue(newCourse);
  }

}
