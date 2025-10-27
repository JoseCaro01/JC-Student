import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssigmentFormSkeletonComponent } from './assigment-form-skeleton-component';

describe('AssigmentFormSkeletonComponent', () => {
  let component: AssigmentFormSkeletonComponent;
  let fixture: ComponentFixture<AssigmentFormSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssigmentFormSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssigmentFormSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
