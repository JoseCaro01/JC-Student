import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentListSkeletonComponent } from './student-list-skeleton-component';

describe('StudentListSkeletonComponent', () => {
  let component: StudentListSkeletonComponent;
  let fixture: ComponentFixture<StudentListSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentListSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentListSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
