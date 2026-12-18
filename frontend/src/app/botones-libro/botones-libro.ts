import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-botones-libro',
  styleUrl: './botones-libro.css',
  templateUrl: './botones-libro.html',
})
export class BotonesLibro {

  id = input.required<number>();
  mostrarDetalle = output<number>();
  editarLibro = output<number>();
  eliminarLibro = output<number>();
  
}
