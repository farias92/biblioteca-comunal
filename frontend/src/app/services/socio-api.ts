import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Socio } from '../models/socio';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SocioApi {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/socios`;

  listar(): Observable<Socio[]> {
    return this.http.get<Socio[]>(this.url);
  }

}