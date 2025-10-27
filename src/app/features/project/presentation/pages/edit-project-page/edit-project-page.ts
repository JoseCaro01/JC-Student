import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Project, ProjectRepository } from '../../../domain';
import { ActivatedRoute } from '@angular/router';
import { first } from 'rxjs';
import { CommonModule, Location } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ProjectFormComponent, ProjectFormSkeletonComponent } from '../../components';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-edit-project-page',
  imports: [CommonModule, TranslateModule, ProjectFormSkeletonComponent, ProjectFormComponent],
  templateUrl: './edit-project-page.html',
  styleUrl: './edit-project-page.scss'
})
export class EditProjectPage implements OnInit {

  private projectId!: number;
  project: WritableSignal<Project | undefined> = signal(undefined);
  loading: WritableSignal<boolean> = signal(false);


  constructor(public location: Location, private activatedRoute: ActivatedRoute, private projectRepository: ProjectRepository, private modalService: ModalService) {

  }
  ngOnInit(): void {
    this.projectId = this.activatedRoute.snapshot.params['id'];
    this.getProject(this.projectId);
  }

  getProject(id: number) {
    this.projectRepository.getProject(id).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }

      this.project.set(result.value);
    })

  }

  onEditProject(student: Project) {
    this.loading.set(true);
    this.projectRepository.updateProject(this.projectId, student).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.location.back();
    })
  }


}
