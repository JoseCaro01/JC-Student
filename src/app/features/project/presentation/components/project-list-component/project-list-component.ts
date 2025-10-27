import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Project } from '../../../domain';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-project-list-component',
  imports: [TranslateModule],
  templateUrl: './project-list-component.html',
  styleUrl: './project-list-component.scss'
})
export class ProjectListComponent {

  @Input()
  projects: Project[] = [];
  @Output()
  onTapEdit: EventEmitter<Project> = new EventEmitter();
  @Output()
  onTapDelete: EventEmitter<Project> = new EventEmitter();


}
