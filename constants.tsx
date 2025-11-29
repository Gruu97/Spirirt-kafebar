import React from 'react';

export const NAV_LINKS = [
  { name: 'Početna', href: '#home' },
  { name: 'O Nama', href: '#about' },
  { name: 'Ponuda', href: '#features' },
  { name: 'Meni', href: '#menu' },
  { name: 'Utisci', href: '#reviews' },
  { name: 'Kontakt', href: '#contact' },
];

export const FEATURES_DATA = [
  {
    title: 'Kraft Revolucija',
    description: 'Zaboravi industrijski prosek. Na našim točilicama rotiramo najbolje domaće i strane zanatske pivare. IPA, Stout, Pale Ale – svaka čaša je avantura koju moraš da doživiš. Salto i Dogma su naši redovni gosti.',
    image: 'https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?q=80&w=800&auto=format&fit=crop',
    linkText: 'Istraži Piva',
  },
  {
    title: 'Specialty Kafa',
    description: 'Kafa je ritual, a ne samo kofein. Koristimo 100% Arabiku i premium blendove. Naši baristi su majstori ekstrakcije i latte arta. Probaj naš čuveni Cappuccino ili Espresso Doppio.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
    linkText: 'Pogledaj Kafu',
  },
  {
    title: 'Društvene Igre',
    description: 'Preko 50 naslova na polici! Od Catan-a i Ticket to Ride-a do Exploding Kittens-a. Idealno za kišna popodneva ili večernja takmičenja sa ekipom. Ko gubi - časti turu!',
    image: 'https://images.unsplash.com/photo-1606733847546-db8546099013?q=80&w=800&auto=format&fit=crop',
    linkText: 'Spisak Igara',
  },
];

export const MENU_ITEMS = {
  kafa: [
    { name: 'Espresso', price: '160 RSD' },
    { name: 'Espresso sa mlekom', price: '190 RSD' },
    { name: 'Cappuccino', price: '210 RSD' },
    { name: 'Domaća kafa', price: '140 RSD' },
    { name: 'Latte Macchiato', price: '240 RSD' },
    { name: 'Flat White', price: '230 RSD' },
  ],
  pivo: [
    { name: 'Salto Lager', price: '310 RSD' },
    { name: 'Salto Stout', price: '390 RSD' },
    { name: 'Dogma Hoptopod', price: '420 RSD' },
    { name: 'HOG', price: '390 RSD' },
    { name: 'Kabinet SuperNova', price: '410 RSD' },
    { name: 'Crow Zbun', price: '380 RSD' },
  ],
  sokovi: [
    { name: 'Zeleni Miks', price: '390 RSD' },
    { name: 'Limunada', price: '210 RSD' },
    { name: 'Ceđena Pomorandža', price: '320 RSD' },
    { name: 'Domaći ledeni čaj', price: '260 RSD' },
  ]
};

export const REVIEWS_DATA = [
  { text: "Divan pogled, sjajna kafa, odlična usluga. Šarmantni Borivoje pravi najbolji caramel iced latte u gradu.", author: "Sara Jerković" },
  { text: "Jako slatko mesto sa dobrom muzikom, super kafom, zanatskim pivima i odličnim koktelima. Bombona.", author: "Milica Jarčević" },
  { text: "Odlična pozicija, prijatno i mirno mesto. Plazma šejk je bio odličan! Usluga je profesionalna.", author: "Mihailo Milćević" },
  { text: "Divno mesto gde možete popiti kafu na Voždovcu. Profesionalna usluga i jako lepa atmosfera.", author: "Aleksandra Bogdanović" },
  { text: "Dobra kafa i prijatna atmosfera.", author: "Nev 88" },
  { text: "Odličan. Konačno i u našim zgradama da osvane dobar kršten kafić.", author: "Vuk Lazarevic" },
  { text: "Sjajan kafić u kraju. Odlična kafa, dobri ceđeni sokovi. Miran kafić.", author: "Ana" },
  { text: "Nabaci osmeh na lice dok te preko šanka gledaju cice 🍺❤️", author: "Kimi Hanky Panky" },
];

export const SOCIAL_LINKS = [
    { href: "https://instagram.com/spirit_kafebar", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
];