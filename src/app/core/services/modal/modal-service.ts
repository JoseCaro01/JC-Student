// modal.service.ts
import { Injectable, signal, Signal } from '@angular/core';

// --- Signal State Interfaces ---

// The base type for any modal state.
type ModalType = 'info' | 'delete' | 'error' | null;

/**
 * Defines the contract for all possible modal states, including the active type and its callbacks.
 */
interface ModalState {
  type: ModalType;
  message?: string;
  // Callbacks are optional because the modal might be closed (type: null)
  onAccept?: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
}

// --- Service Implementation ---

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  // 1. The central state signal, initialized to closed (type: null)
  private modalState = signal<ModalState>({ type: null });

  // 2. Public read-only signal for components to access the state
  public readonly currentModalState: Signal<ModalState> = this.modalState.asReadonly();

  // IDs of the modals for reference (remains the same)
  public readonly infoModalId = 'infoModal';
  public readonly deleteModalId = 'deleteModal';
  public readonly errorModalId = 'errorModal';

  // -------------------------------------------------------------------
  // Methods to show the modals
  // -------------------------------------------------------------------

  /**
   * Shows the info modal and sets the onAccept callback.
   * @param message message to the user.
   * @param onAccept Callback function that executes upon accepting the modal.
   */
  public showInfoModal(message: string, onAccept: () => void): void {
    this.modalState.set({
      type: 'info',
      message: message,
      onAccept: onAccept
    });
  }

  /**
   * Shows the delete modal and sets the onCancel and onDelete callbacks.
   * @param onCancel Callback function that executes upon canceling the delete action.
   * @param onDelete Callback function that executes upon confirming the delete action.
   */
  public showDeleteModal(onCancel: () => void, onDelete: () => void): void {
    this.modalState.set({
      type: 'delete',
      onCancel: onCancel,
      onDelete: onDelete
    });
  }

  /**
   * Shows the error modal and sets the onAccept callback.
   * @param message message to the user.
   * @param onAccept Callback function that executes upon accepting the modal.
   */
  public showErrorModal(message: string, onAccept: () => void): void {
    this.modalState.set({
      type: 'error',
      message: message,
      onAccept: onAccept
    });
  }

  // -------------------------------------------------------------------
  // Method to close all modals
  // -------------------------------------------------------------------

  /**
   * Closes the currently open modal by resetting the state.
   * This should be called by the modal component after a button is clicked.
   */
  public closeModals(): void {
    this.modalState.set({ type: null });
  }
}