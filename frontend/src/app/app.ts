import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from './encabezado/encabezado';
import { PiePagina } from './pie-pagina/pie-pagina';

@Component({
  selector: 'app-root',
  imports: [Encabezado, RouterOutlet, PiePagina],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}