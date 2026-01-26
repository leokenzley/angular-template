import { CommonModule } from '@angular/common';
import { StatusEnum } from '@/enumerations/status-enum';
import { Component, Input } from '@angular/core';
import { PrimeIcons, MenuItem } from 'primeng/api';

@Component({
  selector: 'app-default-status-component',
  imports: [CommonModule],
  templateUrl: './default-status-component.html',
  styleUrl: './default-status-component.scss',
  standalone: true,
})
export class DefaultStatusComponent {
  @Input() status: StatusEnum = StatusEnum.A;
  protected readonly StatusEnum = StatusEnum;
}
