import { AfterViewInit, Component, computed, effect } from '@angular/core';
import { ModalService } from '../../core';
import { Modal } from 'bootstrap';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-info-modal',
  imports: [CommonModule,TranslateModule],
  templateUrl: './info-modal.html',
  styleUrl: './info-modal.scss'
})
export class InfoModal implements AfterViewInit {

  modalId: string = 'infoModal';
  private modal!: Modal;
  isVisible = computed(() => this.modalService.currentModalState().type === 'info');
  onAcceptCallback = computed(() => this.modalService.currentModalState().onAccept);
  infoMessage = computed(() => {
    return this.modalService.currentModalState().message || 'An unexpected error occurred.';
  });

  constructor(private modalService: ModalService) {
    effect(() => {
      const isVisible = this.isVisible();

      if (this.modal) {
        if (isVisible) {
          this.modal.show();
        } else {
          this.modal.hide();
        }
      }
    });
  }

  ngAfterViewInit(): void {
    this.modal = new Modal(document.getElementById(this.modalId)!);
  }

  onAccept(): void {
    const callback = this.onAcceptCallback();

    callback?.();

    this.modalService.closeModals();
  }

}
