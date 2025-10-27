import { AfterViewInit, Component, computed, effect, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Modal } from 'bootstrap';
import { ModalService } from '../../core';

@Component({
  selector: 'app-delete-modal',
  imports: [TranslateModule],
  templateUrl: './delete-modal.html',
  styleUrl: './delete-modal.scss'
})
export class DeleteModal implements AfterViewInit {

  modalId: string = 'deleteModal';
  private modal!: Modal;

  isVisible = computed(() => this.modalService.currentModalState().type === 'delete');
  onDeleteCallback = computed(() => this.modalService.currentModalState().onDelete);
  onCancelCallback = computed(() => this.modalService.currentModalState().onCancel);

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
    this.modal = new Modal(document.getElementById('deleteModal')!);
  }


  onDelete(): void {
    const callback = this.onDeleteCallback();

    callback?.();
    this.modalService.closeModals();
  }


  onCancel(): void {
    const callback = this.onCancelCallback();

    callback?.();
    this.modalService.closeModals();
  }
}



