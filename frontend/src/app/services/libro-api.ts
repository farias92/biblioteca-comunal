import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro';

@Injectable({
  providedIn: 'root'
})
export class LibroApi {

  private http = inject(HttpClient);
  private url = 'http://localhost:3000/libros';

  listar(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.url);
  }

  obtener(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.url}/${id}`);
  }

  crear(libro: Omit<Libro, 'id'>): Observable<Libro> {
    return this.http.post<Libro>(this.url, libro);
  }

  actualizar(id: number, libro: Omit<Libro, 'id'>): Observable<Libro> {
    return this.http.put<Libro>(`${this.url}/${id}`, libro);
  }

  eliminar(id: number): Observable<void> {
  return this.http.delete<void>(`${this.url}/${id}`);
}
}