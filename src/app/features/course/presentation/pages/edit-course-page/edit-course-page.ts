import { AfterViewInit, Component, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Course, CourseRepository } from '../../../domain';
import { first } from 'rxjs';
import { CourseFormComponent, CourseFormSkeletonComponent } from '../../components';
import { ErrorModalComponent } from '../../../../../shared';
import { TranslateModule } from '@ngx-translate/core';
import { Modal } from 'bootstrap';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-edit-course-page',
  imports: [TranslateModule, CourseFormComponent, CourseFormSkeletonComponent],
  templateUrl: './edit-course-page.html',
  styleUrl: './edit-course-page.scss'
})
export class EditCoursePage implements OnInit {

  private courseId!: number;
  course: WritableSignal<Course | undefined> = signal(undefined);
  initialLoading: WritableSignal<boolean> = signal(true);
  loading: WritableSignal<boolean> = signal(false);


  constructor(private router: Router, private activatedRoute: ActivatedRoute, private courseRepository: CourseRepository, private modalService: ModalService) {

  }
  ngOnInit(): void {
    this.courseId = this.activatedRoute.snapshot.params['id'];
    this.getCourse(this.courseId);
  }


  getCourse(id: number) {
    this.courseRepository.getCourse(id).pipe(first()).subscribe((result) => {
      this.initialLoading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }

      this.course.set(result.value);

    })
  }


  onUpdateCourse(course: Course) {
    this.loading.set(true);
    this.courseRepository.updateCourse(this.courseId!, course).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      this.router.navigate(['/courses'])

    })
  }

}
