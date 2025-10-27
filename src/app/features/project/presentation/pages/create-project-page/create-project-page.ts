import { Component, signal, WritableSignal } from '@angular/core';
import { ProjectFormComponent } from '../../components';
import { TranslateModule } from '@ngx-translate/core';
import { Project, ProjectRepository } from '../../../domain';
import { first } from 'rxjs';
import { Location } from '@angular/common';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-create-project-page',
  imports: [TranslateModule, ProjectFormComponent],
  templateUrl: './create-project-page.html',
  styleUrl: './create-project-page.scss'
})
export class CreateProjectPage {

  loading: WritableSignal<boolean> = signal(false);

  constructor(public location: Location, private projectRepository: ProjectRepository, private modalService: ModalService) { }

  onCreateProject(project: Project) {
    this.loading.set(true);
    this.projectRepository.createProject(project).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });

        return;
      }
      this.location.back()

    })
  }


}
