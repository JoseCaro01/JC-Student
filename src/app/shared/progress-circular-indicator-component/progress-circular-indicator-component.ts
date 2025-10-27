import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-circular-indicator-component',
  imports: [CommonModule],
  templateUrl: './progress-circular-indicator-component.html',
  styleUrl: './progress-circular-indicator-component.scss'
})
export class ProgressCircularIndicatorComponent {

  @Input() size: number = 3; // tamaño del spinner: 1,2,3, etc.
  @Input() color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
}
