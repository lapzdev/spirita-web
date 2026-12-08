/**
 * Contenido de MUESTRA para la página /_estilo/ (fase 0).
 * Son los artículos de la web estática actual, con el pilar propuesto en BUILD.md §2.
 * El tipo de pieza es provisional. En la fase 1 todo esto se lee de Supabase.
 */
import type { ImageMetadata } from 'astro';
import type { SlugPilar, TipoDePieza } from './marca/pilares';
import casualizacion from '@/assets/muestras/casualizacion.webp';
import leyDeLaAtraccion from '@/assets/muestras/ley-de-la-atraccion.webp';
import tarot from '@/assets/muestras/tarot.webp';
import horoscopo from '@/assets/muestras/horoscopo.webp';
import yoga from '@/assets/muestras/yoga.webp';
import sexualidad from '@/assets/muestras/sexualidad-consciente.webp';

export interface ArticuloMuestra {
  slug: string;
  pilar: SlugPilar;
  tipo: TipoDePieza;
  titulo: string;
  entradilla: string;
  autor: string;
  minutos: number;
  imagen: ImageMetadata;
  alt: string;
  credito: string;
  creditoUrl: string;
}

export const ARTICULOS_MUESTRA: ArticuloMuestra[] = [
  {
    slug: 'tarot',
    pilar: 'misterio',
    tipo: 'Guía',
    titulo: 'Aprender a mirar una carta',
    entradilla: 'Una guía para leer los símbolos sin prisa y elegir tu primer mazo con criterio propio.',
    autor: 'Redacción Spirita',
    minutos: 8,
    imagen: tarot,
    alt: 'Manos sosteniendo un mazo de tarot con una carta ilustrada a la vista',
    credito: 'Mariia Sabadash en Pexels',
    creditoUrl: 'https://www.pexels.com/photo/close-up-of-a-woman-holding-a-deck-of-tarot-cards-20343053/',
  },
  {
    slug: 'casualizacion',
    pilar: 'filosofia',
    tipo: 'Ensayo',
    titulo: 'Lo que hacemos con una coincidencia',
    entradilla: 'Qué propone José Luis Parise y qué podemos aprender al examinar su método paso a paso.',
    autor: 'Redacción Spirita',
    minutos: 9,
    imagen: casualizacion,
    alt: 'Manos tomando notas junto a un libro abierto',
    credito: 'Fiona Murray en Pexels',
    creditoUrl: 'https://www.pexels.com/photo/woman-hands-writing-on-notepad-17556502/',
  },
  {
    slug: 'ley-de-la-atraccion',
    pilar: 'espiritualidad',
    tipo: 'Ensayo',
    titulo: 'Antes de pedirle al universo',
    entradilla: 'Una lectura de la manifestación y un ejercicio para llevar una intención a la práctica.',
    autor: 'Redacción Spirita',
    minutos: 8,
    imagen: leyDeLaAtraccion,
    alt: 'Persona con un cuaderno junto a una ventana',
    credito: 'Mikhail Nilov en Pexels',
    creditoUrl: 'https://www.pexels.com/photo/a-woman-holding-a-pen-and-a-notebook-9159661/',
  },
  {
    slug: 'horoscopo',
    pilar: 'misterio',
    tipo: 'Ensayo',
    titulo: 'Lo que leemos en los astros',
    entradilla: 'Por qué un texto breve se siente personal y cómo leerlo con espíritu crítico.',
    autor: 'Redacción Spirita',
    minutos: 7,
    imagen: horoscopo,
    alt: 'Luna parcialmente iluminada sobre un fondo oscuro',
    credito: 'Bruno Scramgnon en Pexels',
    creditoUrl: 'https://www.pexels.com/photo/full-moon-in-dark-night-sky-5007442/',
  },
  {
    slug: 'yoga',
    pilar: 'bienestar',
    tipo: 'Guía',
    titulo: 'Entrar a yoga por primera vez',
    entradilla: 'Preguntas para elegir una clase, ser principiante y decidir si quieres volver.',
    autor: 'Redacción Spirita',
    minutos: 7,
    imagen: yoga,
    alt: 'Persona sentada sobre una esterilla de yoga cerca de una ventana',
    credito: 'Tim Samuel en Pexels',
    creditoUrl: 'https://www.pexels.com/photo/woman-doing-yoga-6697354/',
  },
  {
    slug: 'sexualidad-consciente',
    pilar: 'sexualidad',
    tipo: 'Guía',
    titulo: 'El deseo también se conversa',
    entradilla: 'Sexualidad consciente, consentimiento y preguntas para entender una propuesta de tantra.',
    autor: 'Redacción Spirita',
    minutos: 9,
    imagen: sexualidad,
    alt: 'Dos personas se toman de la mano sobre una manta',
    credito: 'Yan Krukau en Pexels',
    creditoUrl: 'https://www.pexels.com/photo/a-women-holding-hands-together-6706946/',
  },
];

export function urlMuestra(a: ArticuloMuestra): string {
  return `/${a.pilar}/${a.slug}/`;
}
