/**
 * Fecha «de almanaque» de la cabecera: «Lunes 7 de diciembre de 2026».
 * La web es estática, así que la fecha es la del build. El despliegue nocturno
 * (deploy.yml) la mantiene al día. Ver docs/decisiones.md.
 */
export const ZONA_HORARIA = 'Europe/Madrid';

export function fechaAlmanaque(fecha: Date, zona: string = ZONA_HORARIA): string {
  const texto = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: zona,
  }).format(fecha);
  // Intl devuelve «lunes, 7 de diciembre de 2026»: quitamos la coma y ponemos mayúscula inicial.
  const sinComa = texto.replace(',', '');
  return sinComa.charAt(0).toLocaleUpperCase('es-ES') + sinComa.slice(1);
}

/** Fecha ISO (AAAA-MM-DD) en la zona de la revista, para el atributo datetime. */
export function fechaIso(fecha: Date, zona: string = ZONA_HORARIA): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: zona }).format(fecha);
}
