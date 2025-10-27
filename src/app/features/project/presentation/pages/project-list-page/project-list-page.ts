import { AfterViewInit, Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Modal } from 'bootstrap';
import { Project, ProjectRepository } from '../../../domain';
import { Router, RouterLink } from '@angular/router';
import { first } from 'rxjs';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ProjectListComponent, ProjectListSkeletonComponent } from '../../components';
import { CourseSelectorComponent } from '../../../../course/presentation';
import { ModalService } from '../../../../../core';

@Component({
  selector: 'app-project-list-page',
  imports: [CommonModule, TranslateModule, RouterLink, CourseSelectorComponent, ProjectListSkeletonComponent, ProjectListComponent],
  templateUrl: './project-list-page.html',
  styleUrl: './project-list-page.scss'
})
export class ProjectListPage implements OnInit {


  selectedProject?: Project;
  loading: WritableSignal<boolean> = signal(true);
  projects = signal<Project[]>([]);



  constructor(public router: Router, private projectRepository: ProjectRepository, private modalService: ModalService) {

  }

  ngOnInit(): void {
    this.getAllProject(null);

  }


  getAllProject(courseId: number | null) {
    this.projectRepository.getAllProjects(courseId).pipe(first()).subscribe((result) => {
      this.loading.set(false);

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });

        return;
      }
      this.projects.set(result.value);
    })
  }



  openDeleteModal(assignment: Project) {
    this.selectedProject = assignment;
    this.modalService.showDeleteModal(() => { }, this.onDeleteProject.bind(this));
  }

  onDeleteProject() {
    if (!this.selectedProject) {
      return;
    }
    this.projectRepository.deleteProject(this.selectedProject?.id).pipe(first()).subscribe((result) => {

      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });

        return;
      }
      this.projects.set(this.projects().filter((project) => project.id != this.selectedProject?.id));
    })

  }


}
