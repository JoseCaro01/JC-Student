import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Project } from '../../../domain';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ProgressCircularIndicatorComponent } from '../../../../../shared';
import { CourseSelectorComponent } from '../../../../course/presentation';

@Component({
  selector: 'app-project-form-component',
  imports: [CommonModule, TranslateModule, FormsModule, ReactiveFormsModule, CourseSelectorComponent, ProgressCircularIndicatorComponent],
  templateUrl: './project-form-component.html',
  styleUrl: './project-form-component.scss'
})
export class ProjectFormComponent {


  @Input()
  project?: Project;
  @Input()
  isLoading: boolean = false;
  @Output()
  onCancel: EventEmitter<void> = new EventEmitter();
  @Output()
  onCreatedOrUpdateProject: EventEmitter<Project> = new EventEmitter();
  createOrUpdateProject!: FormGroup;



  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.createOrUpdateProject = this.fb.group({
      name: new FormControl(this.project?.name ?? '', [Validators.required]),
      description: new FormControl(this.project?.description ?? '', [Validators.required,]),
      courseId: new FormControl(this.project?.courseId ?? '', [Validators.required])
    })
  }

  onSubmit() {
    const data: Partial<Project> = this.createOrUpdateProject.value;
    if (data.name && data.description && data.courseId) {
      const project: Project = { id: this.project?.id ?? -1, name: data.name, description: data.description, courseId: data.courseId };
      this.onCreatedOrUpdateProject.emit(project)
    }
  }


  onUpdateCourses(newCourse: number | null) {
    this.createOrUpdateProject.get('courseId')?.setValue(newCourse);
  }


}
