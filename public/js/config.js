// ════════════════════════════════════════════════
//  EDIT ONLY THIS FILE FOR EACH NEW CLIENT
//  Takes 5 minutes to customize per store
// ════════════════════════════════════════════════

const CONFIG = {

  // ── BRAND ──
  storeName:    'WatchStore DZ',
  accentColor:  '#7c3aed',   // purple — change to any color e.g. '#e11d48' (red), '#0ea5e9' (blue)

  // ── CONTACT ──
  instagram:       'https://www.instagram.com/yourpage/',
  instagramHandle: '@yourpage',
  whatsapp:        '213XXXXXXXXX',   // number only with country code, no spaces
  phone:           '0X XX XX XX XX',

  // ── HERO ──
  heroTitle:  'La montre parfaite, livrée chez vous.',
  heroSub:    'Découvrez notre collection exclusive de montres originales. Livraison rapide dans toutes les wilayas, paiement à la livraison.',

  // ── STATS ──
  stats: [
    { value: '500+', label: 'Clients satisfaits' },
    { value: '48',   label: 'Wilayas livrées' },
    { value: '100%', label: 'Produits originaux' },
    { value: '24h',  label: 'Réponse garantie' },
  ],

  // ── PRODUCTS ──
  // promo: true = shows red discount badge
  // oldPrice: original price before discount
  // new: true = shows green "Nouveau" badge
  // stock: 0 = sold out
  products: [
    {
      id: 1, brand: 'Festina', name: 'Diver Cristal Sapphire',
      price: 33000, oldPrice: 42000, stock: 3, gender: 'homme', promo: true,
      image_url: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500&q=80'
    },
    {
      id: 2, brand: 'Festina', name: 'Chronographe Sport',
      price: 27500, stock: 2, gender: 'homme', isNew: true,
      image_url: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=500&q=80'
    },
    {
      id: 3, brand: 'Festina', name: 'Chrono Bike Edition',
      price: 32000, oldPrice: 38000, stock: 1, gender: 'homme', promo: true,
      image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'
    },
    {
      id: 4, brand: 'Michael Kors', name: 'Bradshaw Femme',
      price: 28000, stock: 4, gender: 'femme',
      image_url: 'https://images.unsplash.com/photo-1548171915-f3ef41a34ce8?w=500&q=80'
    },
    {
      id: 5, brand: 'Michael Kors', name: 'Lexington Chronograph',
      price: 28000, oldPrice: 35000, stock: 2, gender: 'femme', promo: true,
      image_url: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&q=80'
    },
    {
      id: 6, brand: 'Michael Kors', name: 'Slim Runway Gold',
      price: 26000, stock: 3, gender: 'femme', isNew: true,
      image_url: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80'
    },
    {
      id: 7, brand: 'Casio', name: 'G-Shock Sport',
      price: 18000, stock: 5, gender: 'homme',
      image_url: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=500&q=80'
    },
    {
      id: 8, brand: 'Casio', name: 'Classic Femme',
      price: 14000, oldPrice: 18000, stock: 5, gender: 'femme', promo: true,
      image_url: 'https://images.unsplash.com/photo-1615458318132-1024c8d5b565?w=500&q=80'
    },
    {
      id: 9, brand: 'Guess', name: 'Frontier Chronographe',
      price: 29000, stock: 2, gender: 'homme',
      image_url: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&q=80'
    },
    {
      id: 10, brand: 'Naviforce', name: 'Sport Chronographe',
      price: 18000, stock: 4, gender: 'homme', isNew: true,
      image_url: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=500&q=80'
    },
    {
      id: 11, brand: 'Festina', name: 'Élégance Femme',
      price: 26000, stock: 0, gender: 'femme',
      image_url: 'https://images.unsplash.com/photo-1622434641406-a158123450f2?w=500&q=80'
    },
    {
      id: 12, brand: 'Guess', name: 'Lady Crystal',
      price: 24000, oldPrice: 30000, stock: 3, gender: 'femme', promo: true, isNew: true,
      image_url: 'https://images.unsplash.com/photo-1548171915-f3ef41a34ce8?w=500&q=80'
    },
  ],
};
