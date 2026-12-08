/**
 * Contraste según la fórmula de luminancia relativa de WCAG 2.x.
 * https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
 */
import type { UsoContraste } from './paleta';

/** Convierte «#rrggbb» o «#rgb» en sus tres canales (0–255). */
export function hexARgb(hex: string): [number, number, number] {
  let limpio = hex.trim().replace(/^#/, '');
  if (limpio.length === 3) limpio = [...limpio].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(limpio)) throw new Error(`Color no válido: ${hex}`);
  const n = Number.parseInt(limpio, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Luminancia relativa de un color sRGB. */
export function luminancia(hex: string): number {
  const [r, g, b] = hexARgb(hex).map((canal) => {
    const c = canal / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Ratio de contraste entre dos colores (de 1 a 21). El orden no importa. */
export function ratioContraste(a: string, b: string): number {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number];
  return (claro + 0.05) / (oscuro + 0.05);
}

/** Mínimo AA según el uso: 4,5:1 para texto y 3:1 para componentes de interfaz. */
export function minimoAA(uso: UsoContraste): number {
  return uso === 'texto' ? 4.5 : 3;
}

/** Ratio redondeado a dos decimales con coma decimal, como en la guía. */
export function formatearRatio(ratio: number): string {
  return ratio.toFixed(2).replace('.', ',');
}
