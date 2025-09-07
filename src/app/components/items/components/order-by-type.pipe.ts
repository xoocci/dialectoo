import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orderByType'
})
export class OrderByTypePipe implements PipeTransform {
  transform(items: any[]): any[] {
    if (!items) {
      return [];
    }

    // Ordenar los elementos por tipo de artículo
    items.sort((a, b) => {
      // 'Préstamo' primero, luego 'Asignación'
      return a.tipo === 'Préstamo' ? -1 : 1;
    });

    return items;
  }
}
