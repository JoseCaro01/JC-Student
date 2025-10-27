import { AfterViewInit, Component, computed, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { ModalService, ThemeService } from '../../../../../core';
import { Course, CourseRepository } from '../../../domain';
import { first } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Modal } from 'bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { CourseListSkeletonComponent } from '../../components';
import { DeleteModal, ErrorModalComponent } from '../../../../../shared';

@Component({
  selector: 'app-course-list-page',
  imports: [CommonModule, TranslateModule, RouterLink, CourseListSkeletonComponent],
  templateUrl: './course-list-page.html',
  styleUrl: './course-list-page.scss'
})
export class CourseListPage implements OnInit {

  selectedCourse?: Course;
  loading: WritableSignal<boolean> = signal(true);
  courses = signal<Course[]>([]);

  constructor(private courseRepository: CourseRepository, private modalService: ModalService) {

  }

  ngOnInit(): void {
    this.getAllCourses();
  }


  getAllCourses() {
    this.courseRepository.getAllCourses().pipe(first()).subscribe((result) => {
      this.loading.set(false);

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      this.courses.set(result.value);
    })
  }

  openDeleteModal(course: Course): void {
    this.selectedCourse = course;
    this.modalService.showDeleteModal(() => { this.selectedCourse = undefined }, this.onDeleteCourse.bind(this));
  }

  onDeleteCourse(): void {
    if (this.selectedCourse) {
      this.courseRepository.deleteCourse(this.selectedCourse?.id).pipe(first()).subscribe((result) => {

        if (result.isFailure()) {
          this.modalService.showErrorModal(result.error, () => { })
          return;
        }
        this.courses.set(this.courses().filter((course) => course.id != this.selectedCourse?.id));
      })
    }
  }


}
