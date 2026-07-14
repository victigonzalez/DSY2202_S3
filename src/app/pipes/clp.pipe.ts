import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe que formatea un número como precio en pesos chilenos.
 * Ejemplo: 25490 -> "$25.490"
 *
 * Uso en plantilla: {{ juego.precio | clp }}
 */
@Pipe({
  name: 'clp',
  standalone: true
})
export class ClpPipe implements PipeTransform {
  transform(valor: number | undefined | null): string {
    if (valor === undefined || valor === null) {
      return '';
    }
    // toLocaleString con 'es-CL' usa el punto como separador de miles.
    return '$' + valor.toLocaleString('es-CL');
  }
}
