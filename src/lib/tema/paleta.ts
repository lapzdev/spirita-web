/**
 * Paleta y pares de contraste de DIRECCION-ARTISTICA.md §2.
 * Las pruebas comprueban que estos valores coinciden con src/styles/tokens.css y que
 * cada par cumple el mínimo WCAG 2.2 AA para su uso. La página /_estilo/ los muestra.
 */
export const PALETA = {
  noche: '#17152b',
  'noche-2': '#211e3a',
  'noche-3': '#2c2850',
  hueso: '#f1ebdd',
  bruma: '#bdb5cc',
  papel: '#f6f1e6',
  'papel-2': '#ece4d3',
  'tinta-2': '#4a4560',
  oro: '#e0ae4b',
  'oro-tinta': '#8a5a00',
  lavanda: '#a99ff0',
  'violeta-tinta': '#5a4cc0',
  coral: '#ec9585',
  'coral-tinta': '#a8442f',
  'verde-tinta': '#2f6b4f',
} as const;

export type NombreColor = keyof typeof PALETA;

/** Mínimos WCAG: 4,5 texto normal · 3 texto grande y componentes de interfaz. */
export type UsoContraste = 'texto' | 'componente';

export interface ParContraste {
  texto: string;
  fondo: string;
  nombre: string;
  uso: UsoContraste;
  /** Ratio que figura en la guía, para detectar si alguien cambia un color sin actualizarla. */
  ratioGuia: number;
  permitido: string;
}

export const PARES: readonly ParContraste[] = [
  { nombre: 'Hueso sobre Noche', texto: PALETA.hueso, fondo: PALETA.noche, uso: 'texto', ratioGuia: 14.99, permitido: 'Todo' },
  { nombre: 'Bruma sobre Noche', texto: PALETA.bruma, fondo: PALETA.noche, uso: 'texto', ratioGuia: 9.03, permitido: 'Texto secundario' },
  { nombre: 'Oro sobre Noche', texto: PALETA.oro, fondo: PALETA.noche, uso: 'texto', ratioGuia: 8.76, permitido: 'Texto, antetítulos, iconos' },
  { nombre: 'Noche sobre Oro (botón)', texto: PALETA.noche, fondo: PALETA.oro, uso: 'texto', ratioGuia: 8.76, permitido: 'Texto de botón' },
  { nombre: 'Lavanda sobre Noche', texto: PALETA.lavanda, fondo: PALETA.noche, uso: 'texto', ratioGuia: 7.56, permitido: 'Enlaces' },
  { nombre: 'Lavanda sobre Noche-2', texto: PALETA.lavanda, fondo: PALETA['noche-2'], uso: 'texto', ratioGuia: 6.79, permitido: 'Enlaces en tarjetas' },
  { nombre: 'Coral sobre Noche', texto: PALETA.coral, fondo: PALETA.noche, uso: 'texto', ratioGuia: 7.81, permitido: 'Errores y avisos' },
  { nombre: 'Oro sobre Noche-3', texto: PALETA.oro, fondo: PALETA['noche-3'], uso: 'texto', ratioGuia: 6.76, permitido: 'Chips' },
  { nombre: 'Noche (tinta) sobre Papel', texto: PALETA.noche, fondo: PALETA.papel, uso: 'texto', ratioGuia: 15.82, permitido: 'Todo' },
  { nombre: 'Tinta-2 sobre Papel', texto: PALETA['tinta-2'], fondo: PALETA.papel, uso: 'texto', ratioGuia: 8.07, permitido: 'Texto secundario' },
  { nombre: 'Violeta tinta sobre Papel', texto: PALETA['violeta-tinta'], fondo: PALETA.papel, uso: 'texto', ratioGuia: 5.77, permitido: 'Enlaces, botón' },
  { nombre: 'Oro tinta sobre Papel', texto: PALETA['oro-tinta'], fondo: PALETA.papel, uso: 'texto', ratioGuia: 5.26, permitido: 'Antetítulos' },
  { nombre: 'Oro tinta sobre Papel-2', texto: PALETA['oro-tinta'], fondo: PALETA['papel-2'], uso: 'texto', ratioGuia: 4.69, permitido: 'Antetítulos en superficies (≥ 14 px, peso 500)' },
  { nombre: 'Coral tinta sobre Papel', texto: PALETA['coral-tinta'], fondo: PALETA.papel, uso: 'texto', ratioGuia: 5.28, permitido: 'Errores' },
  { nombre: 'Borde de campo sobre Noche', texto: '#6f6890', fondo: PALETA.noche, uso: 'componente', ratioGuia: 3.44, permitido: 'Bordes de campos' },
  { nombre: 'Borde de campo sobre Papel', texto: '#8c8371', fondo: PALETA.papel, uso: 'componente', ratioGuia: 3.33, permitido: 'Bordes de campos' },
];
