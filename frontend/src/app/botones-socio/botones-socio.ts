import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-botones-socio',
  styleUrl: './botones-socio.css',
  templateUrl: './botones-socio.html',
})
export class BotonesSocio {

  id = input.required<string>();
  mostrarDetalle = output<string>();
  editarSocio = output<string>();
  eliminarSocio = output<string>();
  
}
