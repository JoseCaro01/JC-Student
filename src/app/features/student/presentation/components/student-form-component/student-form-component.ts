import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Student } from '../../../domain';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ProgressCircularIndicatorComponent } from '../../../../../shared';
import { Course } from '../../../../course/domain';
import { CourseMultipleSelectorComponent } from "../../../../course/presentation/components/course-multiple-selector-component/course-multiple-selector-component";

@Component({
  selector: 'app-student-form-component',
  imports: [FormsModule, ReactiveFormsModule, TranslateModule, ProgressCircularIndicatorComponent, CourseMultipleSelectorComponent],
  templateUrl: './student-form-component.html',
  styleUrl: './student-form-component.scss'
})
export class StudentFormComponent implements OnInit {


  @Input()
  student?: Student;
  @Input()
  isLoading: boolean = false;
  @Output()
  onCancel: EventEmitter<void> = new EventEmitter();
  @Output()
  onCreatedOrUpdateStudent: EventEmitter<Student> = new EventEmitter();
  courses!: Course[];
  createOrUpdateStudent!: FormGroup;



  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.courses = this.student?.courses ?? [];
    this.createOrUpdateStudent = this.fb.group({
      name: new FormControl(this.student?.name ?? '', [Validators.required]),
      email: new FormControl(this.student?.email ?? '', [Validators.required, Validators.email]),
      course: new FormControl(this.courses.length > 0, [Validators.requiredTrue])
    })
  }

  onSubmit() {
    const data: Partial<Student> = this.createOrUpdateStudent.value;
    if (data.name && data.email && this.courses.length > 0) {
      const student: Student = { id: this.student?.id ?? -1, name: data.name, email: data.email, courses: this.courses };
      this.onCreatedOrUpdateStudent.emit(student)
    }
  }

  getCoursesId(): number[] {
    return this.courses.map<number>((course) => course.id);
  }

  onUpdateCourses(newCourses: Course[]) {
    this.courses = newCourses;
    this.createOrUpdateStudent.get('course')?.setValue(this.courses.length > 0);
  }

}