import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssigmentListSkeletonComponent } from './assigment-list-skeleton-component';

describe('AssigmentListSkeletonComponent', () => {
  let component: AssigmentListSkeletonComponent;
  let fixture: ComponentFixture<AssigmentListSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssigmentListSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssigmentListSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
