import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Student, StudentAssignment, StudentProject, StudentRepository } from '../../../../student/domain';
import { first } from 'rxjs';
import { Assignment } from '../../../../assignment/domain';
import { Project } from '../../../../project/domain';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalService, ScoreEnumUtils, ScoreFullNamePipe } from '../../../../../core';

@Component({
  selector: 'app-assign-score-modal',
  imports: [CommonModule, TranslateModule, FormsModule, ReactiveFormsModule, ScoreFullNamePipe],
  templateUrl: './assign-score-modal.html',
  styleUrl: './assign-score-modal.scss'
})
export class AssignScoreModal {



  @Input()
  studentId!: number;
  @Input()
  courseId!: number;
  @Output()
  onSave: EventEmitter<{ assignments: StudentAssignment[], project: StudentProject }> = new EventEmitter();
  student: WritableSignal<Student | undefined> = signal(undefined);
  loading: WritableSignal<boolean> = signal(true);
  scores = ScoreEnumUtils.values;

  assignmentScoreChanges: StudentAssignment[] = []
  projectScoreChange!: StudentProject;




  constructor(private studentRepository: StudentRepository, private modalService: ModalService) {

  }


  getDetailedStudent() {

    this.loading.set(true);
    this.studentRepository.getDetailedStudent(this.studentId, this.courseId).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { });
        return;
      }
      this.student.set(result.value);
      this.assignmentScoreChanges = result.value.studentAssignment ?? []
      this.projectScoreChange = (result.value.studentProject ?? [])[0] ?? {
        id: -1,
        projectId: result.value.detailedCourse?.projects[0].id,
        studentId: this.studentId,
        codeQuality: undefined,
        functionality: undefined,
        security: undefined,
        extra: undefined,
        deployment: undefined,
        documentation: undefined,
      };
    })
  }



  onChangeAssignmentScore(event: any, assignment: Assignment) {
    const score = this.scores[event.target.value];
    if (score >= 0 && score <= 3) {
      const index = this.assignmentScoreChanges.findIndex((score) => score.assignmentId == assignment.id && this.studentId == score.studentId);
      if (index == -1) {
        const studentAssignment = { id: -1, assignmentId: assignment.id, studentId: this.studentId, score: score };
        this.assignmentScoreChanges.push(studentAssignment)
      } else {
        this.assignmentScoreChanges[index].score = score
      }
    }
  }

  onChangeProjectScore(event: any, property: 'codeQuality' | 'functionality' | 'security' | 'extra' | 'deployment' | 'documentation') {
    const score = this.scores[event.target.value];
    if (score >= 0 && score <= 3) {
      const studentProject: StudentProject = this.projectScoreChange!;
      studentProject[property] = score;
      this.projectScoreChange = studentProject;
    }
  }

  getScoreByAssignment(assignment: Assignment): number {
    return this.student()!.studentAssignment?.find((value) => value.assignmentId === assignment.id)?.score ?? -1
  }


  onSaveChanges() {
    this.onSave.emit({ assignments: this.assignmentScoreChanges, project: this.projectScoreChange })
  }

  downloadAssignmentsPDF() {
    this.studentRepository.generateAssignmentsPDF(this.studentId, this.courseId).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      let downloadURL = window.URL.createObjectURL(result.value);
      let link = document.createElement('a');
      link.href = downloadURL;
      link.download = this.student()?.name + ".pdf";
      link.click();
    })

  }

  downloadProjectPDF() {
    this.studentRepository.generateProjectPDF(this.studentId, this.courseId).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      let downloadURL = window.URL.createObjectURL(result.value);
      let link = document.createElement('a');
      link.href = downloadURL;
      link.download = this.student()?.name + ".pdf";
      link.click();
    })
  }

  sendAssignmentsPDF() {
    this.studentRepository.sendAssignmentsPDF(this.studentId, this.courseId).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      this.modalService.showInfoModal('sendedEmailAssignments', () => { })
    })
  }

  sendProjectPDF() {
    this.studentRepository.sendProjectPDF(this.studentId, this.courseId).pipe(first()).subscribe((result) => {
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error, () => { })
        return;
      }
      this.modalService.showInfoModal('sendedEmailProject', () => { })
    })
  }



}
