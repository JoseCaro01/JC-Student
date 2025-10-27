import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseListSkeletonComponent } from './course-list-skeleton-component';

describe('CourseListSkeletonComponent', () => {
  let component: CourseListSkeletonComponent;
  let fixture: ComponentFixture<CourseListSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseListSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseListSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
