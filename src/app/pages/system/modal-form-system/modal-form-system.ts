import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SystemPageInterface } from '../interface/system-page-interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StatusEnum } from '@/enumerations/status-enum';
import { ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { IftaLabelModule } from 'primeng/iftalabel';
import { SystemRequestInterface } from '../interface/system-request-interface';
import { SystemService } from '@/services/system-service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';


@Component({
  selector: 'app-modal-form-system',
  templateUrl: './modal-form-system.html',
  styleUrl: './modal-form-system.scss',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    ButtonModule,
    IftaLabelModule,
    ToastModule
  ],
  providers: [MessageService]
})
export class ModalFormSystem {
  @Input() visible = false;
  @Input() system!: SystemPageInterface;
  titleModal = 'Edit System';
  @Output() close = new EventEmitter<void>();


  form!: FormGroup;

  statusOptions = [
    { label: 'Ativo', value: StatusEnum.A },
    { label: 'Inativo', value: StatusEnum.I }
  ];

  private _systemService = inject(SystemService);
  private _messageService = inject(MessageService);

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  private createForm(): void {
    this.form = this.fb.group({
      id: [{ value: null, disabled: true }],
      name: ['', Validators.required],
      clientId: ['', Validators.required],
      status: [null, Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['system'] && this.system) {
      this.form.patchValue({
        id: this.system.id,
        name: this.system.name,
        clientId: this.system.clientId,
        status: this.system.status
      });
    }
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // id precisa ser recuperado separadamente pois está disabled
    const systemPageInterfaceValue: SystemPageInterface = {
      ...this.form.getRawValue()
    };

    const systemRequestValue: SystemRequestInterface = {
      ...this.form.getRawValue()
    };

    this.updateSystem(systemRequestValue, systemPageInterfaceValue.id);

    this.visible = false;
  }

  updateSystem(systemRequestValue: SystemRequestInterface, id: number) {
    this._systemService.updateSystem(systemRequestValue, id).subscribe({
      next: (response) => {
        this._messageService.add({ severity: 'success', summary: 'Success', detail: 'System updated successfully.' });
        this.onHide();
      },
      error: (error) => {
        this._messageService.add({ severity: 'error', summary: 'Error', detail: 'Error updating system. Please try again.' });
      }
    });
  }

  onHide(): void {
    this.close.emit();
  }
}
