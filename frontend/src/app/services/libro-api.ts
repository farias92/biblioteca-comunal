import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class LibroApi {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/libros`;

  listar(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.url);
  }

  obtener(id: string): Observable<Libro> {
    return this.http.get<Libro>(`${this.url}/${id}`);
  }

  crear(libro: Omit<Libro, 'id'>): Observable<Libro> {
    return this.http.post<Libro>(this.url, libro);
  }

  actualizar(id: string, libro: Omit<Libro, 'id'>): Observable<Libro> {
    return this.http.put<Libro>(`${this.url}/${id}`, libro);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}