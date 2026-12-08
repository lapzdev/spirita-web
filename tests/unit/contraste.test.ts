// Comprueba que la paleta del código coincide con la guía y que todos los pares pasan AA.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PALETA, PARES } from '@/lib/tema/paleta';
import { hexARgb, minimoAA, ratioContraste } from '@/lib/tema/contraste';

describe('ratioContraste', () => {
  it('da 21:1 entre blanco y negro y 1:1 entre colores iguales', () => {
    expect(ratioContraste('#ffffff', '#000000')).toBeCloseTo(21, 5);
    expect(ratioContraste('#17152b', '#17152b')).toBe(1);
  });

  it('acepta el formato corto #rgb y rechaza colores no válidos', () => {
    expect(hexARgb('#fff')).toEqual([255, 255, 255]);
    expect(() => hexARgb('oro')).toThrow();
  });
});

describe('Pares de la guía visual (DIRECCION-ARTISTICA.md §2.2)', () => {
  for (const par of PARES) {
    it(`${par.nombre} cumple AA (${par.uso})`, () => {
      const ratio = ratioContraste(par.texto, par.fondo);
      expect(ratio).toBeGreaterThanOrEqual(minimoAA(par.uso));
      // Si alguien cambia un color, la guía debe actualizarse a la vez.
      expect(Math.abs(ratio - par.ratioGuia)).toBeLessThan(0.02);
    });
  }
});

describe('tokens.css', () => {
  const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');

  for (const [nombre, valor] of Object.entries(PALETA)) {
    it(`declara --${nombre}: ${valor}`, () => {
      expect(css).toMatch(new RegExp(`--${nombre}:\\s*${valor};`, 'i'));
    });
  }

  it('los bordes de campo son los de la guía en los dos modos', () => {
    expect(css).toContain('--borde-campo: #6f6890');
    expect(css).toContain('--borde-campo: #8c8371');
  });
});
