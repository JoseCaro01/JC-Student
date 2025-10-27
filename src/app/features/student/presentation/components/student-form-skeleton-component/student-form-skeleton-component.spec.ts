import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentFormSkeletonComponent } from './student-form-skeleton-component';

describe('StudentFormSkeletonComponent', () => {
  let component: StudentFormSkeletonComponent;
  let fixture: ComponentFixture<StudentFormSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFormSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentFormSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
