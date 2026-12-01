import { icono, productos, rubros } from './presentacion.js';

function iniciar() {
  const porId = (id) => document.getElementById(id);
  const porProducto = new Map(productos.map((p) => [String(p.id), p]));
  const porRubro = new Map(rubros.map((r) => [r.id, r]));
  const destacados = porId('destacados-lista');
  const grilla = porId('productos-lista');
  const buscar = porId('catalogo-buscar');
  const rubroSelect = porId('rubro-select');
  const buscarTop = porId('q-top');
  const oficial = porId('catalogo-completo');
  const tienda = oficial.href;
  const dialogo = porId('pedido');
  const items = porId('pedido-items');
  const whatsapp = porId('pedido-whatsapp');
  const contacto = whatsapp.href;
  const aviso = porId('aviso');
  const clave = 'fragueiro.lista-de-pedido.v1';
  let temporizador;
  let lista = new Map();

  const escapar = (texto) => String(texto ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const normalizar = (texto) => String(texto ?? '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const indice = new Map(productos.map((p) => [p, normalizar([
    p.nombre, p.marca, p.bulto, porRubro.get(p.rubro)?.nombre
  ].join(' '))]));
  const plural = (n, singular, pluralizado) => `${n} ${n === 1 ? singular : pluralizado}`;

  function leerLista() {
    try {
      const datos = JSON.parse(localStorage.getItem(clave) || '{}');
      return new Map(Object.entries(datos).filter(([id, cantidad]) =>
        porProducto.has(id) && Number.isSafeInteger(cantidad) && cantidad > 0
      ));
    } catch {
      return null;
    }
  }

  lista = leerLista() || lista;
  rubroSelect.replaceChildren(new Option('Todos los rubros', ''));
  for (const r of rubros) rubroSelect.add(new Option(r.nombre, r.id));

  function controles(p) {
    const id = escapar(p.id);
    const nombre = escapar(p.nombre);
    const cantidad = lista.get(String(p.id)) || 0;
    if (!cantidad) {
      return `<button type="button" class="agregar" data-producto="${id}" data-accion="sumar" aria-label="Agregar ${nombre} a mi lista">${icono('plus')}<span>Agregar a mi lista</span></button>`;
    }
    return `<div class="cantidad" role="group" aria-label="Cantidad de ${nombre}">
      <button type="button" data-producto="${id}" data-accion="restar" aria-label="Restar una presentación de ${nombre}">${icono('minus')}</button>
      <span>${plural(cantidad, ...p.unidades)}</span>
      <button type="button" data-producto="${id}" data-accion="sumar" aria-label="Sumar una presentación de ${nombre}">${icono('plus')}</button>
    </div>`;
  }

  function tarjeta(p) {
    return `<article class="producto">
      <div class="producto-foto"><img src="${escapar(p.imagen)}" alt="" loading="lazy" decoding="async"></div>
      <div class="producto-info">
        <span class="marca">${escapar(p.marca)}</span>
        <h3>${escapar(p.nombre)}</h3>
        <p class="bulto">${escapar(p.bulto)}</p>
        <div class="producto-accion" data-controles="${escapar(p.id)}">${controles(p)}</div>
      </div>
    </article>`;
  }

  function mostrarCatalogo() {
    const rubro = porRubro.get(rubroSelect.value);
    const palabras = normalizar(buscar.value).split(/\s+/).filter(Boolean);
    const resultado = productos.filter((p) => (!rubro || p.rubro === rubro.id)
      && palabras.every((palabra) => indice.get(p).includes(palabra)));
    oficial.href = rubro?.url || tienda;
    porId('resultados-resumen').textContent = `${plural(resultado.length, 'producto', 'productos')}${rubro ? ' en ' + rubro.nombre : ''}`;
    porId('limpiar-filtros').hidden = !buscar.value && !rubro;
    if (resultado.length) {
      grilla.innerHTML = resultado.map(tarjeta).join('');
    } else {
      grilla.innerHTML = `<div class="estado-vacio">
        ${icono('search')}<h3>No encontramos productos en esta selección</h3>
        <p>Probá con otro nombre o consultá el surtido completo de Fragueiro.</p>
        <a href="${escapar(oficial.href)}" target="_blank" rel="noopener noreferrer">Ver catálogo oficial</a>
      </div>`;
    }
  }

  function mostrarPedido() {
    const suma = [...lista.values()].reduce((s, n) => s + n, 0);
    document.querySelectorAll('[data-contador]').forEach((el) => { el.textContent = suma; });
    porId('pedido-resumen').textContent = suma
      ? `${plural(lista.size, 'producto', 'productos')} · ${plural(suma, 'presentación', 'presentaciones')}`
      : '0 productos';
    whatsapp.hidden = !suma;
    if (!suma) {
      items.innerHTML = `<div class="estado-vacio">${icono('basket')}<h3>Tu lista está vacía</h3>
        <p>Elegí productos del catálogo y sumá las cantidades que necesitás.</p>
        <a href="#catalogo" data-ver-catalogo>Explorar catálogo</a></div>`;
      return;
    }
    const lineas = [];
    items.innerHTML = [...lista].map(([id, cantidad]) => {
      const p = porProducto.get(id);
      const descripcion = p.nombre.toLowerCase().includes(p.marca.toLowerCase()) ? p.nombre : p.nombre + ' ' + p.marca;
      lineas.push(`• ${cantidad} × ${descripcion} (${p.bulto})`);
      return `<div class="pedido-item">
        <img class="pedido-foto" src="${escapar(p.imagen)}" alt="">
        <div class="pedido-detalle"><strong>${escapar(descripcion)}</strong><span>${escapar(p.bulto)}</span>${controles(p)}</div>
        <button type="button" class="pedido-quitar" data-accion="quitar" data-producto="${escapar(id)}" aria-label="Quitar ${escapar(p.nombre)} de mi lista">${icono('trash')}</button>
      </div>`;
    }).join('');
    const enlace = new URL(contacto);
    enlace.searchParams.set('text', ['Hola, soy comerciante. Quisiera consultar precio y disponibilidad de estos productos:', ...lineas].join('\n'));
    whatsapp.href = enlace.toString();
  }

  function avisar(texto) {
    clearTimeout(temporizador);
    aviso.textContent = texto;
    aviso.classList.add('visible');
    temporizador = setTimeout(() => {
      aviso.classList.remove('visible');
      aviso.textContent = '';
    }, 2200);
  }

  function refrescarCantidades() {
    document.querySelectorAll('[data-controles]').forEach((contenedor) => {
      contenedor.innerHTML = controles(porProducto.get(contenedor.dataset.controles));
    });
    mostrarPedido();
  }

  function modificar(boton) {
    const { producto: id, accion } = boton.dataset;
    const p = porProducto.get(id);
    if (!p) return;
    const contenedor = boton.closest('#pedido-items, #destacados-lista, #productos-lista');
    const devolverFoco = document.activeElement === boton;
    const anterior = lista.get(id) || 0;
    const nueva = accion === 'quitar' ? 0 : Math.max(0, anterior + (accion === 'sumar' ? 1 : -1));
    if (!Number.isSafeInteger(nueva)) return;
    if (nueva) lista.set(id, nueva);
    else lista.delete(id);
    try { localStorage.setItem(clave, JSON.stringify(Object.fromEntries(lista))); } catch { /* La lista sigue disponible durante esta visita. */ }
    refrescarCantidades();
    if (devolverFoco && contenedor) {
      const controlesDelProducto = [...contenedor.querySelectorAll('[data-producto]')].filter((el) => el.dataset.producto === id);
      const siguiente = controlesDelProducto.find((el) => el.dataset.accion === accion)
        || controlesDelProducto[0] || contenedor.querySelector('button, a');
      siguiente?.focus({ preventScroll: true });
    }
    avisar(nueva ? `${p.nombre} · ${plural(nueva, ...p.unidades)} en tu lista` : `${p.nombre} se quitó de tu lista`);
  }

  function hashCatalogo(rubro, consulta) {
    const filtros = new URLSearchParams();
    if (consulta) filtros.set('q', consulta);
    return '#catalogo' + (rubro ? '/' + encodeURIComponent(rubro) : '') + (consulta ? '?' + filtros : '');
  }

  function aplicarFiltros() {
    buscarTop.value = buscar.value;
    mostrarCatalogo();
    try { history.replaceState(null, '', hashCatalogo(rubroSelect.value, buscar.value)); }
    catch { /* Algunos navegadores restringen el historial de archivos locales. */ }
  }

  function navegar() {
    const [ruta, parametros] = location.hash.slice(1).split('?');
    const [vista, rubro] = ruta.split('/');
    const esCatalogo = vista === 'catalogo';
    porId('inicio-vista').hidden = esCatalogo;
    porId('catalogo-vista').hidden = !esCatalogo;
    if (esCatalogo) {
      rubroSelect.value = porRubro.has(rubro) ? rubro : '';
      buscar.value = new URLSearchParams(parametros).get('q') || '';
      buscarTop.value = buscar.value;
      mostrarCatalogo();
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      buscarTop.value = '';
      if (!vista || vista === 'inicio') window.scrollTo({ top: 0, behavior: 'instant' });
      else porId(vista)?.scrollIntoView();
    }
  }

  porId('busqueda-top').addEventListener('submit', (e) => {
    e.preventDefault();
    const destino = hashCatalogo('', buscarTop.value.trim());
    if (location.hash === destino) navegar();
    else location.hash = destino;
  });
  buscar.addEventListener('input', aplicarFiltros);
  rubroSelect.addEventListener('change', aplicarFiltros);
  porId('limpiar-filtros').addEventListener('click', (e) => {
    e.preventDefault();
    buscar.value = '';
    rubroSelect.value = '';
    aplicarFiltros();
    buscar.focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href="#principal"]')) {
      e.preventDefault();
      const principal = porId('principal');
      principal.tabIndex = -1;
      principal.focus({ preventScroll: true });
      principal.scrollIntoView();
      return;
    }
    const accion = e.target.closest('button[data-accion]');
    if (accion) modificar(accion);
    if (e.target.closest('[data-pedido]') && !dialogo.open) dialogo.showModal();
    if (e.target.closest('#pedido-cerrar, [data-ver-catalogo]') && dialogo.open) dialogo.close();
    if (e.target === dialogo) {
      const { left, right, top, bottom } = dialogo.getBoundingClientRect();
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialogo.close();
    }
  });
  window.addEventListener('storage', (e) => {
    if (e.key === clave || e.key === null) {
      lista = leerLista() || lista;
      refrescarCantidades();
    }
  });
  window.addEventListener('hashchange', navegar);
  destacados.innerHTML = productos.slice(0, 4).map(tarjeta).join('');
  mostrarPedido();
  navegar();
}

iniciar();
