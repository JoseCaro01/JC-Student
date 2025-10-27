import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignScoreModal } from './assign-score-modal';

describe('AssignScoreModal', () => {
  let component: AssignScoreModal;
  let fixture: ComponentFixture<AssignScoreModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignScoreModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignScoreModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
