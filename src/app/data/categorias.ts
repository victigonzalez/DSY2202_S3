import { Categoria } from '../models/categoria';

/**
 * Datos estáticos de las categorías de la tienda.
 * Se usan en el Home (con *ngFor) y para los títulos de la página de productos.
 */
export const CATEGORIAS: Categoria[] = [
  {
    slug: 'estrategia',
    nombre: 'Estrategia',
    descripcion: 'Juegos que desafían tu mente y planificación táctica.',
    icono: '🧠'
  },
  {
    slug: 'familiares',
    nombre: 'Familiares',
    descripcion: 'Diversión para toda la familia, de todas las edades.',
    icono: '👨‍👩‍👧‍👦'
  },
  {
    slug: 'cooperativos',
    nombre: 'Cooperativos',
    descripcion: 'Trabaja en equipo para superar los desafíos juntos.',
    icono: '🤝'
  },
  {
    slug: 'party',
    nombre: 'Party Games',
    descripcion: 'Risas garantizadas en reuniones y celebraciones.',
    icono: '🎉'
  }
];
