import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressCircularIndicatorComponent } from './progress-circular-indicator-component';

describe('ProgressCircularIndicatorComponent', () => {
  let component: ProgressCircularIndicatorComponent;
  let fixture: ComponentFixture<ProgressCircularIndicatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressCircularIndicatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgressCircularIndicatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
