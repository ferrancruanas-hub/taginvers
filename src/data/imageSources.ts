export interface ImageSource {
  path: string;
  alt: string;
  caption: string;
  sourceName: string;
  sourceUrl: string;
  licence: string;
}

export const imageSources: ImageSource[] = [
  {
    path: '/images/logo-tag-invers.png',
    alt: 'Isologotipo oficial de TAG Invers en azul medianoche y oro champagne',
    caption: 'Identidad visual corporativa de TAG Invers, firma de intermediación confidencial de activos singulares en España.',
    sourceName: 'TAG Invers',
    sourceUrl: '#',
    licence: 'Propiedad exclusiva / Uso corporativo',
  },
  {
    path: '/images/costa-brava-amanecer.jpg',
    alt: 'Amanecer sobre la costa mediterránea',
    caption: 'Fotografía de ambientación costera al amanecer.',
    sourceName: 'Archivo fotográfico TAG Invers',
    sourceUrl: '#',
    licence: 'Uso comercial autorizado',
  },
  {
    path: '/images/paisaje-patrimonial.jpg',
    alt: 'Paisaje abierto de viñedos, olivares y monte mediterráneo al atardecer en España',
    caption: 'Paisaje abierto de viñedos, olivares y monte bajo mediterráneo sin edificaciones reconocibles.',
    sourceName: 'Archivo visual TAG Invers',
    sourceUrl: '#',
    licence: 'Uso comercial autorizado / Propiedad de TAG Invers',
  },
  {
    path: '/images/castillo-peratallada.jpg',
    alt: 'Castillo y arquitectura medieval de piedra en Peratallada, Baix Empordà',
    caption: 'Arquitectura histórica en piedra de ambientación editorial.',
    sourceName: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Castillo_de_Peratallada.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    path: '/images/emporda-paisaje.jpg',
    alt: 'Campos de cultivo y girasoles en un paisaje rural abierto',
    caption: 'Campos de cultivo y paisaje rural de ambientación editorial.',
    sourceName: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunflower_and_grain_field_in_Baix_Empord%C3%A0.jpg',
    licence: 'CC BY-SA 4.0',
  },
];
