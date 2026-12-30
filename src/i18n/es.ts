export const es = {
  brand: {
    name: 'TAG Invers',
    tagline: 'Asesoramiento e intermediación confidencial en toda España',
    location: 'Ámbito nacional · España',
  },
  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Qué hacemos', href: '/que-hacemos' },
    { label: 'Cartera', href: '/cartera' },
    { label: 'Cómo trabajamos', href: '/como-trabajamos' },
    { label: 'Vender tu activo', href: '/vender' },
    { label: 'Blog', href: '/blog' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Contacto', href: '/contacto' },
  ],
  footer: {
    description:
      'Firma independiente de intermediación y asesoramiento en compraventa de hoteles y campings, fincas rústicas y cotos de caza, propiedades singulares, negocios únicos y activos industriales y recursos naturales en toda España.',
    sectionsTitle: 'Navegación',
    legalTitle: 'Información legal',
    contactTitle: 'Contacto directo',
    legalLinks: [
      { label: 'Aviso legal', href: '/aviso-legal' },
      { label: 'Política de privacidad', href: '/politica-de-privacidad' },
      { label: 'Política de cookies', href: '/politica-de-cookies' },
    ],
    pendingNotice: 'Datos societarios: [PENDING]',
    copyright: 'TAG Invers. Todos los derechos reservados.',
  },
  cta: {
    invest: 'Quiero invertir',
    sell: 'Quiero vender',
    requestInfo: 'Solicitar información',
    viewPortfolio: 'Explorar cartera confidencial',
    contact: 'Contactar de forma confidencial',
  },
  portfolio: {
    disclaimer:
      'La información mostrada es estrictamente indicativa y anónima. No constituye oferta vinculante, valoración oficial ni divulgación pública del activo. Los detalles completos se facilitan exclusivamente tras cualificación y firma de acuerdo de confidencialidad (NDA).',
    labels: {
      reference: 'Referencia',
      assetType: 'Tipología',
      area: 'Zona general',
      priceRange: 'Rango orientativo',
      status: 'Estado',
    },
    filters: {
      all: 'Todos',
      assetType: 'Tipología',
      area: 'Zona general',
      status: 'Estado',
      empty: 'No hay oportunidades que coincidan con los filtros seleccionados.',
      reset: 'Restablecer filtros',
    },
  },
  blog: {
    disclaimer:
      'Nota: Este artículo tiene carácter meramente informativo y divulgativo. No constituye asesoramiento jurídico, fiscal, financiero ni de inversión.',
    sourcesTitle: 'Fuentes y referencias',
    readMore: 'Leer artículo',
    backToBlog: 'Volver al blog',
    allCategories: 'Todas las categorías',
  },
  contact: {
    confidentialityWarning:
      'Por su seguridad y confidencialidad, no incluya en este primer mensaje direcciones exactas, nombres comerciales, documentación privada ni cifras sensibles. Trataremos los detalles únicamente tras el primer contacto y la firma del acuerdo de confidencialidad.',
  },
} as const;
