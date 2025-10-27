import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseFormSkeletonComponent } from './course-form-skeleton-component';

describe('CourseFormSkeletonComponent', () => {
  let component: CourseFormSkeletonComponent;
  let fixture: ComponentFixture<CourseFormSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseFormSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseFormSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
