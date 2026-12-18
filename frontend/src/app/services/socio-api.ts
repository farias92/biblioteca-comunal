import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Socio } from '../models/socio';

@Injectable({
  providedIn: 'root'
})
export class SocioApi {

  private http = inject(HttpClient);
  private url = 'http://localhost:3000/socios';

  listar(): Observable<Socio[]> {
    return this.http.get<Socio[]>(this.url);
  }

}