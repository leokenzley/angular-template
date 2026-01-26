import { Page } from '@/interface/page-interface';
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SystemResponseInterface } from '@/pages/system/interface/system-response-interface';
import { SystemRequestInterface } from '@/pages/system/interface/system-request-interface';

@Injectable({
  providedIn: 'root',
})
export class SystemService {
  private http = inject(HttpClient);
  private apiUrl = environment.api.baseUrl + '/v1/systems';

  getPaginated(page = 0, size = 10, sort = 'name,DESC') {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', sort);
    return this.http.get<Page<SystemResponseInterface>>(this.apiUrl + "/paginated", { params });
  }

  findById(id: number): Observable<SystemResponseInterface> {
    return this.http.get<SystemResponseInterface>(`${this.apiUrl}/${id}`);
  }

  updateSystem(systemRequest: SystemRequestInterface, id: number): Observable<SystemResponseInterface> {
    return this.http.put<SystemResponseInterface>(`${this.apiUrl}/${id}`, systemRequest);
  }

  deleteSystemById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}