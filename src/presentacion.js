import { graficoRubro } from './rubros.js';

const trazos = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  pin: '<path d="M19.5 10c0 5.5-7.5 11-7.5 11s-7.5-5.5-7.5-11a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  search: '<circle cx="10.4" cy="10.4" r="6.6"/><path d="m15.5 15.5 5 5"/>',
  list: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2.5" width="6" height="5" rx="1.4" fill="white"/><path d="M9 12h6m-6 4h6"/>',
  ticket: '<path d="m3 12 9-9h7l2 2v7l-9 9z"/><circle cx="16.7" cy="7.3" r="1.1"/>',
  whatsapp: '<path d="M20.8 11.6a8.7 8.7 0 0 1-12.9 7.7l-4.7 1.2 1.2-4.6a8.7 8.7 0 1 1 16.4-4.3Z"/><path d="M8.7 7.7c.4-.3.9 0 1.1.5l.6 1.4c.2.4 0 .7-.4 1.1l-.3.3c.5 1.2 1.7 2.5 3.5 3.1l.6-.7c.3-.4.6-.4 1-.2l1.3.7c.6.3.6.7.3 1.3-.4.8-1.3 1.1-2.2.9-3.5-.8-6.3-3.8-6.5-6.2-.1-.8.4-1.8 1-2.2Z" stroke-width="1.3"/>',
  basket: '<path d="M3 10h18l-2.3 10H5.3zM7 10l4-7m6 7-4-7m-4 11v3m6-3v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13m-8 3v7m4-7v7"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  box: '<path d="m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7m-9 4v10"/>',
  book: '<rect x="4" y="3" width="16" height="18" rx="1.2"/><path d="M8 3v18m3-13h6m-6 4h5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
};
export const icono = (nombre) => '<svg class="icono" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (trazos[nombre] || '') + '</svg>';

export const rubros = [
  ['comestibles','Comestibles'], ['bebidas','Bebidas'], ['galletas','Galletas'],
  ['golosinas','Golosinas'], ['limpieza','Limpieza'], ['mascotas','Mascotas'],
  ['baterias','Baterías y linternas','baterias-y-linternas'], ['varios','Varios']
].map(([id,nombre,ruta]) => ({
  id, nombre, url: 'https://distribuidorafragueiro.com.ar/categoria-producto/' + (ruta || id) + '/'
}));

export const productos = [
  ['natura','Aceite de girasol','Natura','comestibles','12 botellas × 1,5 L'],
  ['playadito','Yerba mate','Playadito','comestibles','Paquete de 500 g'],
  ['oreo','Galletitas Oreo','Oreo','galletas','36 paquetes × 117 g'],
  ['zorro','Suavizante Geranios','Zorro','limpieza','14 unidades × 900 ml'],
  ['misky','Chupetines bicolor','Misky','golosinas','12 bolsas × 50 unidades'],
  ['gancia','Americano Gancia','Gancia','bebidas','Botella de 950 ml'],
  ['felix','Gatitos Megamix','Purina Felix','mascotas','8 bolsas × 1 kg'],
  ['eveready','Pilas AA','Eveready','baterias','Blíster × 4 unidades'],
  ['varios','Adhesivo instantáneo','La Gotita','varios','Tubo de 2 ml']
].map(([id,nombre,marca,rubro,bulto]) => ({
  id,nombre,marca,rubro,bulto,imagen: new URL(`./assets/productos/${id}.webp`, import.meta.url).href,
  unidades: {
    playadito:['paquete','paquetes'], gancia:['botella','botellas'],
    eveready:['blíster','blísteres'], varios:['tubo','tubos']
  }[id] || ['bulto','bultos']
}));

document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icono(el.dataset.icon); });
document.getElementById('rubros-grilla').innerHTML = rubros.map(r =>
  '<a class="rubro" href="#catalogo/' + r.id + '">' + graficoRubro(r.id) + '<span>' + r.nombre + '</span></a>'
).join('');
