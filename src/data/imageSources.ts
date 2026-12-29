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
    alt: 'Isologotipo oficial de Tag Invers en azul medianoche y oro champagne',
    caption: 'Identidad visual corporativa de Tag Invers especializada en activos singulares en Cataluña y Costa Brava.',
    sourceName: 'Tag Invers',
    sourceUrl: '#',
    licence: 'Propiedad exclusiva / Uso corporativo'
  },
  {
    path: '/images/costa-brava-amanecer.jpg',
    alt: 'Amanecer sobre la costa mediterránea y acantilados de la Costa Brava',
    caption: 'Atmósfera matutina sobre las cristalinas aguas, calas y horizontes de la Costa Brava.',
    sourceName: 'Archivo fotográfico Tag Invers',
    sourceUrl: '#',
    licence: 'Uso autorizado'
  },
  {
    path: '/images/castillo-peratallada.jpg',
    alt: 'Castillo y arquitectura medieval de piedra en Peratallada, Baix Empordà',
    caption: 'Pueblos medievales de piedra dorada y patrimonio histórico en el interior del Baix Empordà.',
    sourceName: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Castillo_de_Peratallada.jpg',
    licence: 'CC BY-SA 4.0'
  },
  {
    path: '/images/emporda-paisaje.jpg',
    alt: 'Campos de cultivo y girasoles en el paisaje abierto del Baix Empordà',
    caption: 'Llanuras fértiles, campos de girasoles y tranquilidad rural en el Empordanet.',
    sourceName: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunflower_and_grain_field_in_Baix_Empord%C3%A0.jpg',
    licence: 'CC BY-SA 4.0'
  },
  {
    path: '/images/cala-pedrosa.jpg',
    alt: 'Cala virgen de aguas turquesas rodeada de pinos mediterráneos',
    caption: 'Rincones costeros protegidos por pinares centenarios y el característico azul del mar Mediterráneo.',
    sourceName: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:20210518-cala-pedrosa-castell-platja-aro.jpg',
    licence: 'CC BY-SA 4.0'
  }
];
