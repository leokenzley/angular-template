import { Component, EventEmitter, OnInit, Output, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { Page } from '@/interface/page-interface';
import { SystemService } from '@/services/system-service';
import { SystemPageInterface } from '../interface/system-page-interface';
import { TableLazyLoadEvent } from 'primeng/table';
import { DefaultStatusComponent } from '@/layout/component/default-status-component/default-status-component';
import { StatusEnum } from '@/enumerations/status-enum';

@Component({
  selector: 'app-tb-system',
  imports: [
    TableModule,
    ButtonModule,

    // componentes
    DefaultStatusComponent
  ],
  templateUrl: './tb-system.html',
  styleUrl: './tb-system.scss',
})
export class TbSystem implements OnInit {

  private _systemService = inject(SystemService);
  systemId = signal<number | null>(null);
  status: StatusEnum = StatusEnum.A;

  system: SystemPageInterface | null = null;


  systemsPage = signal<Page<SystemPageInterface> | null>(null);
  systems = signal<SystemPageInterface[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  first: number = 0;
  rows: number = 10;

  @Output()
  editSystem = new EventEmitter<SystemPageInterface>();
  @Output()
  deleteSystem = new EventEmitter<SystemPageInterface>();

  showDeleteDialog = false;

  constructor() { }

  ngOnInit() {
    this.loadSystems();
  }

  loadSystems(event?: TableLazyLoadEvent) {
    const page = event?.first
      ? event.first / (event.rows ?? 10)
      : 0;

    const size = event?.rows ?? 10;

    const sortField = event?.sortField ?? 'name';
    const sortOrder = event?.sortOrder === 1 ? 'ASC' : 'DESC';

    const sort = `${sortField},${sortOrder}`;

    console.log('loadSystems chamado com:', { page, size, sort });

    this.loading.set(true);
    this.error.set(null);

    this._systemService.getPaginated(page, size, sort).subscribe({
      next: (pageData) => {
        this.systemsPage.set(pageData);
        this.systems.set(pageData?.content ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erro na requisição:', err);
        this.error.set('Falha ao carregar os dados');
        this.loading.set(false);
      }
    });
  }

  reload() {
    this.loadSystems();
  }

  next() {
    this.first = this.first + this.rows;
  }

  prev() {
    this.first = this.first - this.rows;
  }

  reset() {
    this.first = 0;
  }

  pageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }

  isLastPage(): boolean {
    return this.systems ? this.first + this.rows >= this.systems.length : true;
  }

  isFirstPage(): boolean {
    return this.systems != null && this.systems.length == 0 ? this.first === 0 : true;
  }

  onEdit(system: SystemPageInterface): void {
    this.editSystem.emit(system);
  }

  onDelete(system: SystemPageInterface): void {
    this.deleteSystem.emit(system);
  }
}
