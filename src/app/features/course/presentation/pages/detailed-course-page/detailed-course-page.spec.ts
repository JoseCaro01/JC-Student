import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailedCoursePage } from './detailed-course-page';

describe('DetailedCoursePage', () => {
  let component: DetailedCoursePage;
  let fixture: ComponentFixture<DetailedCoursePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailedCoursePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailedCoursePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
