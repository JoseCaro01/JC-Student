import { Component, ElementRef, EventEmitter, Input, Output, signal, ViewChild, WritableSignal } from '@angular/core';
import { Modal } from 'bootstrap';
import { Course, CourseRepository } from '../../../domain';
import { first } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-course-multiple-selector-component',
  imports: [TranslateModule],
  templateUrl: './course-multiple-selector-component.html',
  styleUrl: './course-multiple-selector-component.scss'
})
export class CourseMultipleSelectorComponent {



  @Input()
  initialSelectedCourses: number[] = [];
  @Output()
  onChangeSelectedsCourses: EventEmitter<Course[]> = new EventEmitter();
  @ViewChild('selector')
  selector!: ElementRef<HTMLSelectElement>;

  private errorModalInstance?: Modal;
  courses: WritableSignal<Course[]> = signal([]);
  selectedCourses: WritableSignal<Course[]> = signal([]);
  isDisabledAddButton: WritableSignal<boolean> = signal(true);

  constructor(private courseRepository: CourseRepository, private modalService: ModalService) {

  }

  ngOnInit(): void {
    this.getAllCourses()
  }


  getAllCourses() {
    this.courseRepository.getAllCourses().pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }

      this.courses.set(result.value);
      this.selectedCourses.set(result.value.filter((course) => this.initialSelectedCourses.includes(course.id)))
    })
  }

  canAddSelectedCourse() {
    const course = this.courses().find((course) => course.id.toString() == this.selector.nativeElement.value);
    this.isDisabledAddButton.set(!course || this.selectedCourses().findIndex((selectedCourse) => selectedCourse.id == course.id) != -1);
  }

  onDeleteCourseSelected(course: Course) {
    this.selectedCourses.update((courses) => {
      return courses.filter((selectedCourse) => selectedCourse.id != course.id);
    });
    this.canAddSelectedCourse()

  }

  onAddSelectedsCourses() {
    const course = this.courses().find((course) => course.id.toString() == this.selector.nativeElement.value);

    if (this.isDisabledAddButton()) return;
    this.selectedCourses.update((courses) => {
      courses.push(course!);
      return courses
    });
    this.onChangeSelectedsCourses.emit(this.selectedCourses())
    this.canAddSelectedCourse()

  }



}
