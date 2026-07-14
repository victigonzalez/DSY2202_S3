import { Juego } from '../models/juego';

/**
 * Datos estáticos de los juegos de la tienda.
 * Antes teníamos un HTML por categoría con las fichas escritas a mano.
 * Ahora los datos viven aquí y la interfaz se genera de forma dinámica
 * con *ngFor, evitando repetir HTML.
 */
export const JUEGOS: Juego[] = [
  // ---------- ESTRATEGIA ----------
  {
    id: 1,
    nombre: 'Catan',
    categoria: 'estrategia',
    descripcion: 'Coloniza una isla, recolecta recursos y comercia con otros jugadores para construir el asentamiento más próspero. Un clásico de la estrategia moderna.',
    precio: 25490,
    precioAnterior: 29990,
    descuento: 15,
    jugadores: '3-4',
    duracion: '60-120 min',
    imagen: 'assets/img/84360172201000-8-11479.png'
  },
  {
    id: 2,
    nombre: 'Ticket to Ride',
    categoria: 'estrategia',
    descripcion: 'Construye rutas ferroviarias a lo largo del mapa, conecta ciudades y completa tus destinos antes que tus rivales bloqueen el camino.',
    precio: 32990,
    jugadores: '2-5',
    duracion: '30-60 min',
    imagen: 'assets/img/ticket_to_ride.webp'
  },
  {
    id: 3,
    nombre: 'Risk',
    categoria: 'estrategia',
    descripcion: 'Domina el mundo en este clásico juego de conquista militar. Despliega tus ejércitos, forma alianzas y traiciona a tus aliados en el momento justo.',
    precio: 19990,
    precioAnterior: 24990,
    descuento: 20,
    jugadores: '2-6',
    duracion: '120+ min',
    imagen: 'assets/img/risk.webp'
  },

  // ---------- FAMILIARES ----------
  {
    id: 4,
    nombre: 'Monopoly',
    categoria: 'familiares',
    descripcion: 'El juego de bienes raíces más famoso del mundo. Compra propiedades, construye casas y hoteles, y lleva a la bancarrota a tus rivales.',
    precio: 17990,
    precioAnterior: 19990,
    descuento: 10,
    jugadores: '2-8',
    duracion: '60-180 min',
    imagen: 'assets/img/monopoly.jpg'
  },
  {
    id: 5,
    nombre: 'Clue (Cluedo)',
    categoria: 'familiares',
    descripcion: '¿Quién cometió el crimen? Investiga pistas, descarta sospechosos y sé el primero en resolver el misterio en esta mansión llena de secretos.',
    precio: 15990,
    jugadores: '2-6',
    duracion: '45-60 min',
    imagen: 'assets/img/clue.webp'
  },
  {
    id: 6,
    nombre: 'Game of Life',
    categoria: 'familiares',
    descripcion: 'Recorre el camino de la vida: elige carrera, forma una familia y toma decisiones que determinarán tu futuro. ¿Llegarás a la jubilación millonario?',
    precio: 14990,
    precioAnterior: 19990,
    descuento: 25,
    jugadores: '2-4',
    duracion: '60 min',
    imagen: 'assets/img/gof.webp'
  },

  // ---------- COOPERATIVOS ----------
  {
    id: 7,
    nombre: 'Pandemic',
    categoria: 'cooperativos',
    descripcion: 'Cuatro enfermedades mortales amenazan al mundo. Tu equipo de especialistas debe encontrar las curas antes de que sea demasiado tarde. ¿Podrán salvar a la humanidad?',
    precio: 27990,
    jugadores: '2-4',
    duracion: '45-60 min',
    imagen: 'assets/img/pandemic-resena-juego-mesa.jpg'
  },
  {
    id: 8,
    nombre: 'La Isla Prohibida',
    categoria: 'cooperativos',
    descripcion: 'Una isla misteriosa se hunde lentamente. Recupera los tesoros legendarios y escapa en helicóptero antes de que todo desaparezca bajo las aguas.',
    precio: 13990,
    precioAnterior: 19990,
    descuento: 30,
    jugadores: '2-4',
    duracion: '30 min',
    imagen: 'assets/img/forbidden_island.jpg'
  },
  {
    id: 9,
    nombre: 'Spirit Island',
    categoria: 'cooperativos',
    descripcion: 'Encarna espíritus ancestrales de la naturaleza y defiende tu isla sagrada de los colonizadores invasores. Usa poderes elementales para proteger tu hogar.',
    precio: 45990,
    jugadores: '1-4',
    duracion: '90-120 min',
    imagen: 'assets/img/spirit_island.webp'
  },

  // ---------- PARTY GAMES ----------
  {
    id: 10,
    nombre: 'Dixit',
    categoria: 'party',
    descripcion: 'Un juego de imaginación y creatividad. Da pistas con palabras o frases para que adivinen tu carta ilustrada, pero sin ser demasiado obvio ni demasiado críptico.',
    precio: 21240,
    precioAnterior: 24990,
    descuento: 15,
    jugadores: '3-8',
    duracion: '30 min',
    imagen: 'assets/img/dixit.webp'
  },
  {
    id: 11,
    nombre: 'Código Secreto',
    categoria: 'party',
    descripcion: 'Dos equipos compiten por contactar a sus agentes secretos. Los jefes de espía dan pistas de una sola palabra para guiar a su equipo. ¡Cuidado con el asesino!',
    precio: 16990,
    jugadores: '4-8',
    duracion: '15-30 min',
    imagen: 'assets/img/codigo_secreto.webp'
  },
  {
    id: 12,
    nombre: 'Dobble (Spot It!)',
    categoria: 'party',
    descripcion: 'Velocidad y reflejos al máximo. Encuentra el símbolo en común entre dos cartas antes que los demás. Simple de aprender, imposible de dejar de jugar.',
    precio: 9590,
    precioAnterior: 11990,
    descuento: 20,
    jugadores: '2-8',
    duracion: '15 min',
    imagen: 'assets/img/dobble.webp'
  }
];
