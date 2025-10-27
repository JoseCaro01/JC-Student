import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Course } from '../../../domain';
import { ProgressCircularIndicatorComponent } from '../../../../../shared';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-course-form-component',
  imports: [CommonModule, TranslateModule, RouterLink, FormsModule, ReactiveFormsModule, ProgressCircularIndicatorComponent],
  templateUrl: './course-form-component.html',
  styleUrl: './course-form-component.scss'
})
export class CourseFormComponent implements OnInit {

  @Input()
  course?: Course;
  @Input()
  isLoading: boolean = false;
  @Output()
  onCreatedOrUpdateCourse: EventEmitter<Course> = new EventEmitter();
  createOrUpdateCourse!: FormGroup;

  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.createOrUpdateCourse = this.fb.group({
      name: new FormControl(this.course?.name ?? '', [Validators.required]),
      programmingLanguage: new FormControl(this.course?.programmingLanguage ?? '', [Validators.required])
    })
  }

  onSubmit() {
    const data: { name: string, programmingLanguage: string } = this.createOrUpdateCourse.value;
    if (data.name && data.programmingLanguage) {
      const course: Course = { id: this.course?.id ?? -1, name: data.name, programmingLanguage: data.programmingLanguage, assignments: [], projects: [], students: [] };
      this.onCreatedOrUpdateCourse.emit(course)
    }
  }



}
