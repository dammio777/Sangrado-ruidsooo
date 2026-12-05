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
  // Domicilios por sede (de la carta)
  branches: [
    { id: 'santa-elena', name: 'Santa Elena', whatsapp: '573009027818', display: '300 902 7818' },
    { id: 'guarne', name: 'Guarne', whatsapp: '573243885398', display: '324 388 5398' },
  ],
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
  { id: 'perros', label: 'Perros', icon: 'perrito', card: 'brand', big: 'Perritos' },
  { id: 'perras', label: 'Perras', icon: 'perrito', note: 'Con tocineta en vez de salchicha.' },
  { id: 'hamburguesas', label: 'Hamburguesas', icon: 'hamburguesa', card: 'accent', big: 'Hamburguesas' },
  { id: 'chuzos', label: 'Chuzos', icon: 'chuzo', card: 'dark', big: 'Chuzos' },
  { id: 'maicitos', label: 'Maicitos', icon: 'mazorca', card: 'light', big: 'Maicitos' },
  { id: 'papitas', label: 'Papitas y más', icon: 'papas', note: 'Papitas de 250 g.' },
  { id: 'bebidas', label: 'Bebidas', icon: 'vaso' },
];

// Carta transcrita de la pieza "La Carta" que entregó el cliente (diciembre 2026).
// Las opciones son tamaños o versiones; el precio de la tarjeta es el de la primera.
const P = (label, price) => ({ label, price });
export const menu = [
  // PERRO
  { id: 'perro-guacamoludo', category: 'perros', name: 'Guacamoludo', description: 'Pan, salchicha, guacamole, picadillo de cebolla y tomate verde, salsa de tomate, mostaza, mayonesa, piña y ripio.', options: [P('Pequeño', 7000), P('Grande', 12000), P('Ranchero pequeño', 9000), P('Salchicha vegana pequeño', 10000), P('Salchicha vegana grande', 15000)], tags: ['guacamole'] },
  { id: 'perro-sencillo', category: 'perros', name: 'Sencillo', description: 'Pan, salchicha, ensalada de repollo, salsa rosada, cilantrina, piña y ripio.', options: [P('Pequeño', 8000), P('Grande', 13000), P('Ranchero pequeño', 10000), P('Salchicha vegana pequeño', 11000), P('Salchicha vegana grande', 16000)] },
  { id: 'perro-especial', category: 'perros', name: 'Especial', description: 'Pan, salchicha, ensalada de repollo, queso, tocineta, salsa rosada, cilantrina, piña y ripio.', options: [P('Pequeño', 14000), P('Grande', 18000), P('Ranchero pequeño', 16000)], cheese: true },
  { id: 'perro-super', category: 'perros', name: 'Súper', description: 'Pan, doble salchicha, ensalada de repollo, doble queso, doble tocineta, salsa rosada, cilantrina, piña y ripio.', options: [P('Grande', 24000)], cheese: true },
  // PERRA
  { id: 'perra-guacamoluda', category: 'perras', name: 'Guacamoluda', description: 'Pan, tocineta, guacamole, picadillo de cebolla y tomate verde, salsa de tomate, mostaza, mayonesa, piña y ripio.', options: [P('Pequeña', 10000), P('Grande', 14000)] },
  { id: 'perra-sencilla', category: 'perras', name: 'Sencilla', description: 'Pan, tocineta, ensalada de repollo, salsa rosada, cilantrina, piña y ripio.', options: [P('Pequeña', 11000), P('Grande', 15000)] },
  { id: 'perra-especial', category: 'perras', name: 'Especial', description: 'Pan, doble tocineta, ensalada de repollo, queso, salsa rosada, cilantrina, piña y ripio.', options: [P('Pequeña', 16000), P('Grande', 22000)], cheese: true },
  { id: 'perra-super', category: 'perras', name: 'Súper', description: 'Pan, triple tocineta, ensalada de repollo, doble queso, salsa rosada, cilantrina, piña y ripio.', options: [P('Grande', 27000)], cheese: true },
  // HAMBURGUESA
  { id: 'hamb-guacamoluda-carne', category: 'hamburguesas', name: 'Guacamoluda carne', description: 'Pan, carne, guacamole, picadillo de cebolla y tomate verde, salsa de tomate, mostaza, mayonesa, piña y ripio.', options: [P('Carne', 13000), P('Carne vegana', 17000)] },
  { id: 'hamb-sencilla-carne', category: 'hamburguesas', name: 'Sencilla carne', description: 'Pan, carne, ensalada de repollo, salsa rosada, cilantrina, piña y ripio.', options: [P('Carne', 14000), P('Carne vegana', 18000)] },
  { id: 'hamb-especial-carne', category: 'hamburguesas', name: 'Especial carne', description: 'Pan, carne, ensalada de repollo, queso, tocineta, salsa rosada, cilantrina, piña y ripio.', options: [P('Única', 18000)], cheese: true },
  { id: 'hamb-super-carne', category: 'hamburguesas', name: 'Súper carne', description: 'Pan, doble carne, ensalada de repollo, doble queso, doble tocineta, salsa rosada, cilantrina, piña y ripio.', options: [P('Única', 26000)], cheese: true },
  { id: 'hamb-guacamoluda-pollo', category: 'hamburguesas', name: 'Guacamoluda pollo', description: 'Pan, pollo apanado, guacamole, queso cheddar, picadillo de cebolla y tomate verde, cilantrina y miel.', options: [P('Única', 20000)] },
  { id: 'hamb-sencilla-pollo', category: 'hamburguesas', name: 'Sencilla pollo', description: 'Pan, pollo apanado, queso cheddar, ensalada de repollo, cilantrina y miel.', options: [P('Única', 22000)] },
  // CHUZO
  { id: 'chuzo-pollo', category: 'chuzos', name: 'Chuzo de pollo', description: 'Chuzo con ensalada de repollo y arepa con queso, o chuzo con papitas a la francesa.', options: [P('Con arepa con queso', 20000), P('Con papitas a la francesa', 20000)] },
  // MAICITOS
  { id: 'maicitos-sencillos', category: 'maicitos', name: 'Sencillos', description: 'Maicitos, ripio, showy y piña.', options: [P('Única', 10000)] },
  { id: 'maicitos-especiales', category: 'maicitos', name: 'Especiales', description: 'Maicitos, queso, tocineta, ripio, showy y piña.', options: [P('Única', 16000)], cheese: true },
  { id: 'maicitos-pollo', category: 'maicitos', name: 'Pollo apanado', description: 'Maicitos, pollo apanado, queso, tocineta, ripio, showy y piña.', options: [P('Única', 20000)], cheese: true },
  { id: 'maicitos-desgranado', category: 'maicitos', name: 'Desgranado de chuzo', description: 'Maicitos, chuzo de pollo, queso, tocineta, ripio, showy y piña.', options: [P('Única', 22000)], cheese: true },
  // PAPITAS Y MÁS
  { id: 'papitas', category: 'papitas', name: 'Papitas', description: 'Solo papas y salsas de la casa.', options: [P('250 g', 8000)] },
  { id: 'papitas-especiales', category: 'papitas', name: 'Papitas especiales', description: 'Papas, salchicha, queso, tocineta y salsas de la casa.', options: [P('250 g', 16000)], cheese: true },
  { id: 'deditos-queso', category: 'papitas', name: 'Deditos de queso ×4', description: 'Queso apanado y arequipe.', options: [P('×4', 12000)] },
  // BEBIDAS
  { id: 'agua-saborizada', category: 'bebidas', name: 'Agua saborizada', options: [P('Única', 3000)], drink: true },
  { id: 'agua', category: 'bebidas', name: 'Agua', options: [P('Única', 3000)], drink: true },
  { id: 'agua-gas', category: 'bebidas', name: 'Agua con gas', options: [P('Única', 5000)], drink: true },
  { id: 'gaseosa-mini', category: 'bebidas', name: 'Gaseosa mini', options: [P('Única', 4000)], drink: true },
  { id: 'gaseosa-personal', category: 'bebidas', name: 'Gaseosa personal', options: [P('Única', 5000)], drink: true },
  { id: 'powerade', category: 'bebidas', name: 'Powerade', options: [P('Única', 7000)], drink: true },
  { id: 'gaseosa-litro', category: 'bebidas', name: 'Gaseosa litro 1/4', options: [P('Única', 8000)], drink: true },
];

// Adiciones (aplican a todo lo que no es bebida)
export const addons = [
  { id: 'picadillo', name: 'Picadillo de tomate verde y cebolla', price: 2000 },
  { id: 'mozzarella', name: 'Mozzarella', price: 3000 },
  { id: 'cuajada', name: 'Cuajada', price: 3000 },
  { id: 'tocineta', name: 'Tocineta', price: 3000 },
  { id: 'ensalada', name: 'Ensalada', price: 3000 },
  { id: 'guacamole', name: 'Guacamole', price: 3000 },
  { id: 'pollo-apanado', name: 'Pollo apanado', price: 7000 },
  { id: 'carne-res', name: 'Carne res', price: 5000 },
  { id: 'carne-vegana', name: 'Carne vegana', price: 6000 },
  { id: 'salchicha-grande', name: 'Salchicha grande', price: 3000 },
  { id: 'salchicha-pequena', name: 'Salchicha pequeña', price: 2000 },
  { id: 'salchicha-ranchera', name: 'Salchicha ranchera', price: 3000 },
  { id: 'vegana-pequena', name: 'Vegana pequeña', price: 3000 },
  { id: 'vegana-grande', name: 'Vegana grande', price: 5000 },
  { id: 'maicitos', name: 'Maicitos', price: 4000 },
  { id: 'arequipe', name: 'Arequipe', price: 2000 },
];

export const sauces = ['Cilantrina', 'BBQ pimentón', 'Picosa roja', 'Picosa verde', 'Ajo mango', 'Ajo dulce', 'Solo ajo'];
export const cheeseChoice = ['Cuajada', 'Mozzarella']; // "Queso cuajada o mozzarella, ¡tú decides!"

export const menuConfirmed = true;
// Carta oculta temporalmente (bug en la sección). Ponerla en true para volver a mostrarla.
export const showMenu = false;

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
  'Horario por día',
  'Estado y fecha de la gran apertura',
  'Domicilio: zona, costo, tiempo y pedido mínimo',
  'Métodos de pago',
  'Coordenadas exactas del local',
  'Logo en vector y mascota en capa separada (hoy: recorte de captura)',
  'Nombre de la mascota',
  'Fotos de cada producto y video del queso',
  'Fotos de clientes con permiso',
  'Verificar adiciones (en la pieza los precios se leen pequeños)',
  'Dirección del local de Guarne',
  'Dominio',
];
