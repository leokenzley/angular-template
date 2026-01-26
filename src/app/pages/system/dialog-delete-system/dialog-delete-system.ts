import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { SystemPageInterface } from '../interface/system-page-interface';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dialog-delete-system',
  standalone: true,
  providers: [ConfirmationService],
  templateUrl: './dialog-delete-system.html',
  imports: [
    CommonModule,
    DialogModule,
    ButtonModule,
    ConfirmDialogModule
  ]
})
export class DialogDeleteSystem {

  @Input() visible = false;
  @Input() system!: SystemPageInterface;

  @Output() close = new EventEmitter<void>();

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) { }

  ngOnChanges() {
    if (this.visible && this.system) {
      this.openConfirm();
    }
  }

  openConfirm() {
    this.confirmationService.confirm({
      message: `Deseja realmente excluir o sistema ${this.system.name}?`,
      header: 'Confirmação',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.confirmDelete(),
      reject: () => this.close.emit(),
    });
  }

  confirmDelete() {
    // chamada de API
    this.messageService.add({
      severity: 'success',
      summary: 'Sucesso',
      detail: 'Sistema excluído com sucesso',
    });

    this.close.emit();
  }
}
