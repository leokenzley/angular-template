import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';           // ← obrigatório para *ngIf, *ngFor, etc.
import { TableModule } from 'primeng/table';              // se estiver usando p-table
import { ButtonModule } from 'primeng/button';            // se usar p-button
import { TbSystem } from './tb-system/tb-system';
import { ModalFormSystem } from './modal-form-system/modal-form-system';
import { SystemPageInterface } from './interface/system-page-interface';
import { DialogDeleteSystem } from './dialog-delete-system/dialog-delete-system';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { SystemService } from '@/services/system-service';

@Component({
  selector: 'app-system',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    TbSystem,
    ModalFormSystem,
    DialogDeleteSystem,
    ConfirmDialogModule,
    ToastModule
  ],
  providers: [
    ConfirmationService,
    MessageService,
    SystemService
  ],
  templateUrl: './system.html',
  styleUrl: './system.scss',
})
export class System {
  pageTile = 'System Page';
  showEditModalForm = false;
  system!: SystemPageInterface;

  showDeleteDialog = false;

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private _systemService: SystemService
  ) { }

  onEditSystem(system: SystemPageInterface): void {
    this.system = system;
    this.showEditModalForm = true;
  }

  onDeleteSystem(system: SystemPageInterface) {
    this.confirmationService.confirm({
      header: 'Confirmação',
      message: `Deseja realmente excluir o sistema ${system.name}?`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Yes',
      rejectLabel: 'No',

      accept: () => {
        this.deleteSystem(system);
      },

      reject: () => {
        // opcional
      }
    });
  }

  private deleteSystem(system: SystemPageInterface) {
    // chamada de API
    this._systemService.deleteSystemById(system.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Sistema excluído com sucesso',
        });
        // talvez recarregar a tabela de sistemas aqui
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: 'Erro ao excluir sistema: ' + err.message,
        });
      }
    });
    // service.delete(system.id).subscribe(...)

    this.messageService.add({
      severity: 'success',
      summary: 'Sucesso',
      detail: 'Delete system ' + system.name + ' successfully',
    });
  }

  onCloseModal(): void {
    this.showEditModalForm = false;
    this.system = null as any;
  }
}