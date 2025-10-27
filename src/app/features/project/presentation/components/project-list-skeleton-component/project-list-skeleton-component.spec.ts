import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectListSkeletonComponent } from './project-list-skeleton-component';

describe('ProjectListSkeletonComponent', () => {
  let component: ProjectListSkeletonComponent;
  let fixture: ComponentFixture<ProjectListSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectListSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectListSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
