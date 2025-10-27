import { Component, signal, WritableSignal } from '@angular/core';
import { CourseFormComponent } from "../../components/course-form-component/course-form-component";
import { ErrorModalComponent } from '../../../../../shared';
import { Router } from '@angular/router';
import { Course, CourseRepository } from '../../../domain';
import { first } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-create-course-page',
  imports: [TranslateModule,CourseFormComponent],
  templateUrl: './create-course-page.html',
  styleUrl: './create-course-page.scss'
})
export class CreateCoursePage {

  loading: WritableSignal<boolean> = signal(false);

  constructor(private router: Router, private courseRepository: CourseRepository,private modalService:ModalService) { }

  onCreateCourse(course: Course) {
    this.loading.set(true);
    this.courseRepository.createCourse(course).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error,()=>{})
        return;

      }
      this.router.navigate(['/courses'])

    })
  }

}
