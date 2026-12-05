// ─────────────────────────────────────────────────────────────────────────────
// Los Perritos de Santa — única fuente de datos del sitio.
// Reglas: nada inventado. Lo que falta va como `null`/`[]` y se marca en
// `pending`. Un precio `0` rompe el build. Un producto sin precio se muestra
// con el sello "Precio en tienda" y el pedido dice "Precios por confirmar".
// ─────────────────────────────────────────────────────────────────────────────

export const business = {
  name: 'Los Perritos de Santa',
  tagline: 'La vida es mejor comiendo perrito, hamburguesa, chuzo o maicitos.',
  address: 'Santa Elena – Vía El Placer',
  landmark: 'Al frente del D1',
  city: 'Medellín',
  region: 'Antioquia',
  country: 'CO',
  coords: null, // [CONFIRMAR] { lat, lng }
  whatsapp: '573009027818',
  whatsappDisplay: '300 902 7818',
  instagram: {
    handle: 'losperritosdesanta',
    url: 'https://www.instagram.com/losperritosdesanta/',
    followers: 525, // [ACTUALIZAR] dato manual, nunca consultado en vivo
    posts: 29,
    asOf: '2026-12-04',
  },
  // Su última publicación dice "¡Próximamente nuestra gran apertura!"
  status: 'proximamente', // 'proximamente' | 'abierto'  [CONFIRMAR]
  openingDate: null, // [PONER] 'AAAA-MM-DD'
  timezone: 'America/Bogota',
  // [PONER] horario por día. Formato: lun..dom → [{ open: '17:00', close: '22:00' }]
  hours: null,
};

export const categories = [
  { id: 'perritos', label: 'Perritos', icon: 'perrito', card: 'brand' },
  { id: 'hamburguesas', label: 'Hamburguesas', icon: 'hamburguesa', card: 'accent' },
  { id: 'chuzos', label: 'Chuzos', icon: 'chuzo', card: 'dark' },
  { id: 'maicitos', label: 'Maicitos', icon: 'mazorca', card: 'light' },
];

// Carta: la real está en la destacada "La Carta" de Instagram → transcribir
// con el cliente [PONER]. Mientras tanto, un producto base por categoría
// (lo que dice su bio), sin precio ni descripción.
export const menu = [
  { id: 'perrito', category: 'perritos', name: 'Perrito', line: null, description: null, price: null, image: null, addons: [], tags: [] },
  { id: 'hamburguesa', category: 'hamburguesas', name: 'Hamburguesa', line: null, description: null, price: null, image: null, addons: [], tags: [] },
  { id: 'chuzo', category: 'chuzos', name: 'Chuzo', line: null, description: null, price: null, image: null, addons: [], tags: [] },
  { id: 'maicitos', category: 'maicitos', name: 'Maicitos', line: null, description: null, price: null, image: null, addons: [], tags: ['queso'] },
  // Aparece en un reel: papas con queso derretido. Nombre sin confirmar → oculto.
  { id: 'papas-queso', category: 'otros', name: '[CONFIRMAR nombre]', draft: true, price: null, addons: [], tags: ['queso'] },
];

export const menuConfirmed = false; // pasa a true cuando la carta completa esté transcrita

export const delivery = {
  available: true, // existe la destacada "Domicilios" en Instagram
  zone: null, // [CONFIRMAR]
  fee: null, // [CONFIRMAR]
  eta: null, // [CONFIRMAR]
  minimum: null, // [CONFIRMAR]
};

export const payments = []; // [CONFIRMAR] existen (destacada "Pagos"); no listar hasta confirmar

export const media = {
  logo: 'assets/logo-arte.webp', // provisional: recortado de captura → [PONER] vector
  mascot: 'assets/mascota.webp', // provisional: recortada del logo → [PONER] capa separada
  piece: 'assets/no-dejes.webp', // pieza propia: "No dejes para mañana lo que puedes comerte hoy."
  heroVideo: null, // 'assets/queso-papas.mp4' [PONER]
  heroPoster: null,
  cheeseVideo: null,
  products: {}, // { perrito: 'assets/perrito.jpg', ... } [PONER]
};

// Fotos de clientes: solo se muestran con consent: true.
export const customers = []; // [{ src, alt, consent: true }]
export const testimonials = []; // ninguno hasta tener reales

export const copy = {
  emptyOrder: 'Tu pedido está vacío. ¿Arrancamos con un perrito?',
  closed: 'Ahora estamos cerrados. Abrimos {dia} a las {hora}. Igual puedes dejarnos tu pedido.',
  soon: '¡Próximamente gran apertura!',
  copied: 'Pedido copiado. Pégalo en WhatsApp.',
  waError: '¿No se abrió WhatsApp? Copia el pedido y mándalo al 300 902 7818.',
  deliveryTitle: '¿Pereza de salir? Te lo llevamos.',
  pickupTitle: 'Pide y recoge.',
  customersTitle: 'La gente de Santa ya probó.',
  ctaTitle: '¿Qué esperas? Pídelo ya.',
  menuSoon: 'Estamos montando la carta. Mientras, mírala en nuestras historias destacadas.',
  greeting: '¡Hola, Perritos de Santa! Quiero hacer un pedido:',
  hello: '¡Hola, Perritos de Santa! Quiero pedir.',
};

// Pendientes visibles con ?pending
export const pending = [
  'Carta completa con precios (destacada "La Carta")',
  'Horario por día',
  'Estado y fecha de la gran apertura',
  'Domicilio: zona, costo, tiempo y pedido mínimo',
  'Métodos de pago',
  'Coordenadas exactas del local',
  'Logo en vector y mascota en capa separada (hoy: recorte de captura)',
  'Nombre de la mascota',
  'Fotos de cada producto y video del queso',
  'Fotos de clientes con permiso',
  'Nombre del producto de papas con queso',
  'Bebidas, adiciones y combos',
  'Dominio',
];
