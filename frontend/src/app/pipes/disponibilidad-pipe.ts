import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'disponibilidad',
})
export class DisponibilidadPipe implements PipeTransform {
  transform(disponible: boolean): string {
    return disponible ? 'Disponible' : 'No disponible';
  }
}
