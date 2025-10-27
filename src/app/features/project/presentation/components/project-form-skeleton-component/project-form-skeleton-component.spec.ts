import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectFormSkeletonComponent } from './project-form-skeleton-component';

describe('ProjectFormSkeletonComponent', () => {
  let component: ProjectFormSkeletonComponent;
  let fixture: ComponentFixture<ProjectFormSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectFormSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectFormSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
