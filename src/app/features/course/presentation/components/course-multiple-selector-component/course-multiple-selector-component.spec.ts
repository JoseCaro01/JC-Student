import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseMultipleSelectorComponent } from './course-multiple-selector-component';

describe('CourseMultipleSelectorComponent', () => {
  let component: CourseMultipleSelectorComponent;
  let fixture: ComponentFixture<CourseMultipleSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseMultipleSelectorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseMultipleSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
