import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-botones-libro',
  styleUrl: './botones-libro.css',
  templateUrl: './botones-libro.html',
})
export class BotonesLibro {

  id = input.required<string>();
  mostrarDetalle = output<string>();
  editarLibro = output<string>();
  eliminarLibro = output<string>();
  
}
