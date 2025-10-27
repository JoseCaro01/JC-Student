import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { Course, CourseRepository } from '../../../domain';
import { first } from 'rxjs';
import { Modal } from 'bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-course-selector-component',
  imports: [TranslateModule],
  templateUrl: './course-selector-component.html',
  styleUrl: './course-selector-component.scss'
})
export class CourseSelectorComponent implements OnInit {


  @Input()
  selectedCourseId: number = -1;
  @Output()
  onChangeSelectedCourse: EventEmitter<number | null> = new EventEmitter();

  courses: WritableSignal<Course[]> = signal([]);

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
    })
  }

  onChangeCourse($event: any) {
    this.onChangeSelectedCourse.emit($event.target.value >= 1 ? $event.target.value : null)
  }

}
