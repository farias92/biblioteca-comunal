import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prestamo } from '../models/prestamo';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PrestamoApi {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/prestamos`;

  listar(): Observable<Prestamo[]> {
    return this.http.get<Prestamo[]>(this.url);
  }

}