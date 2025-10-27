import { AfterViewInit, Component, computed, effect, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ModalService } from '../../core';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-error-modal',
  imports: [TranslateModule],
  templateUrl: './error-modal.component.html',
  styleUrl: './error-modal.component.scss'
})
export class ErrorModalComponent implements AfterViewInit {


  modalId: string = 'errorModal';
  private modal!: Modal;
  isVisible = computed(() => this.modalService.currentModalState().type === 'error');
  onAcceptCallback = computed(() => this.modalService.currentModalState().onAccept);
  errorMessage = computed(() => {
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
