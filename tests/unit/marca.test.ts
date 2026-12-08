import { describe, expect, it } from 'vitest';
import { PILARES, buscarPilar } from '@/lib/marca/pilares';
import { fechaAlmanaque, fechaIso } from '@/lib/fecha';

describe('Pilares', () => {
  it('son siete, con slugs en minúsculas, sin tildes y únicos', () => {
    expect(PILARES).toHaveLength(7);
    for (const p of PILARES) expect(p.slug).toMatch(/^[a-z-]+$/);
    expect(new Set(PILARES.map((p) => p.slug)).size).toBe(7);
  });

  it('solo Sexualidad lleva aviso de contenido adulto', () => {
    expect(PILARES.filter((p) => p.avisoAdulto).map((p) => p.slug)).toEqual(['sexualidad']);
  });

  it('buscarPilar falla con un slug desconocido', () => {
    expect(buscarPilar('misterio').nombre).toBe('Misterio');
    // @ts-expect-error: comprobamos el error en tiempo de ejecución
    expect(() => buscarPilar('astrologia')).toThrow();
  });
});

describe('Fecha de almanaque', () => {
  it('escribe la fecha larga en español con mayúscula inicial y sin coma', () => {
    expect(fechaAlmanaque(new Date('2026-12-07T12:00:00Z'))).toBe('Lunes 7 de diciembre de 2026');
  });

  it('usa la zona horaria de la revista para el día', () => {
    // 23:30 UTC del 7 ya es día 8 en Madrid.
    expect(fechaIso(new Date('2026-12-07T23:30:00Z'))).toBe('2026-12-08');
  });
});
