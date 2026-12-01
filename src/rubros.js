const tinta = '#28261f';
const crema = '#fff0cb';
const mostaza = '#e9b646';
const maiz = '#f5d578';
const mandarina = '#f58646';
const tomate = '#e96347';
const celeste = '#82c2d9';
const marino = '#4c85a3';
const verde = '#84a176';

const dibujos = {
  comestibles: `
    <g transform="rotate(4 47 29)">
      <path fill="${maiz}" d="M39 7h17l-1 4 1.4 4.4L62 23v25q-11 3-25 0V23l5-7-2-4z"/>
      <path fill="${mostaza}" d="m55 17 7 6v25l-7-1z"/>
      <path fill="none" d="m40 11 15 1M43 16l9 1m-8 4-4 5"/>
      <path fill="${crema}" d="M40 28q8-3 14 0v10q-7 3-14 0z"/>
      <path fill="none" d="m44 35 6-5m-4 4v-3m2 2h2"/>
    </g>
    <g transform="rotate(-6 29 35)">
      <path fill="${crema}" d="M18 24h23v22c0 5-23 5-23 0z"/>
      <path fill="${mostaza}" d="M18 30q11 4 23 0v10q-11 4-23 0z"/>
      <ellipse fill="${maiz}" cx="29.5" cy="24.5" rx="11.5" ry="3.8"/>
      <path fill="none" d="M23 24q6 2 12 0m-16 20q11 4 21 0"/>
    </g>`,
  bebidas: `
    <g transform="rotate(-8 30 33)">
      <path fill="${mandarina}" d="M24 6h9v4l-.6 2.2.8 8.1c.1 2.1 5 5.5 5 9V47c0 2.7-18 2.7-18 0V29c0-3.5 4.3-6.7 4.6-9l.7-7.9-.9-2z"/>
      <path fill="${crema}" d="M23.8 6h10v4h-10zM20.7 31l17.5-2v10l-17.5 2.3z"/>
      <path fill="none" d="M23.5 45q5.2 1.8 11.2.1m-9.5-18 1.7-3.2"/>
    </g>
    <g transform="rotate(6 48 35)">
      <path fill="${marino}" d="M45 13h8v5l-.7 1 1.1 7.1c.5 1.3 4.5 4.3 4.5 6.4v15c0 2.7-17.2 2.7-17.2 0V32.8c0-2.4 3.6-4.9 4.1-6.6l1-7.5-.8-.8z"/>
      <path fill="${celeste}" d="M44 12h10v4H44zM41 34q8.6 1.9 16.9 0v7.2Q50 43 41 41.3z"/>
      <path fill="none" d="M45 45.8h9m-8-15 1.2-2"/>
    </g>`,
  galletas: `
    <g transform="rotate(-8 35 28)">
      <path fill="${mostaza}" d="M53 27c1.3 11-6.5 19.4-17.7 19.5C23.8 46.7 17 39.6 16.9 29.9c-.4-11.3 6.3-19.3 16.2-20.7 10.7-1.7 18.7 6.2 19.9 17.8z"/>
      <circle fill="${maiz}" cx="34" cy="26.4" r="17.2"/>
      <path fill="none" stroke-dasharray="2 3" d="M47 26.5a13 13 0 1 1-26 0 13 13 0 1 1 26 0z"/>
      <path fill="${tinta}" stroke="none" d="m28 18 2.5 1.3-.2 2.7-3-.5zm10 .8 3.2.7-.2 2.6-3.2 1.1-1-2zm-6.8 8 3.3-.6 1.4 2.5-2.4 2-2.5-1.8zm8 5.4 2.5-.2 1 2.4-2.7 1.3zm-14.8-4 2.5 1.8-1.1 2.1-2.4-1z"/>
    </g>
    <g transform="rotate(-20 50 41)">
      <path fill="${mostaza}" d="M36.5 38.5C40 33.7 61 32.9 65 38l.5 4.2c-2.5 6.5-26.5 7.4-29 1z"/>
      <ellipse fill="${maiz}" cx="50.9" cy="38.4" rx="14.5" ry="5.4"/>
      <path fill="none" d="m42 38 1.4.4m6.6-1.9.8.2m3.2 2.7 1.3-.4m3.5-2.5 1 .4"/>
    </g>`,
  golosinas: `
    <g transform="rotate(-16 40 28)">
      <path fill="${tomate}" d="m27 23-13-7-1 5.5 2.4 3.5-2.7 4 2.2 4.1-.5 5.1 13-7.6 1-4.8zm25.7-.2 13.6-7.1.5 5.2-1.9 3.6 2.9 4.2-2.5 4.4.8 5-13.5-7.9-1-4.7z"/>
      <path fill="none" d="m17 21.4 7.5 4.5-6.4-.5m.8 6.8 6.2-3.2m30.2-3.4 6.8-4.3m-6.5 6 7.7 1.4m-7.9 1.2 4.8 3.3"/>
      <rect fill="${tomate}" x="25" y="17.6" width="30.5" height="19" rx="8.5"/>
      <path fill="${crema}" d="M33 18c1.5-.4 5.1-.4 7-.4l-6.2 19-6.2-2.8zM48 17.7c2.4.5 4 1.4 5.3 3l-5 15.4c-1.8.5-4.6.5-6.6.5z"/>
    </g>`,
  limpieza: `
    <g transform="rotate(6 51 35)">
      <path fill="${marino}" d="M46 15h10v8c0 1.8 5.5 4.5 5.5 8.3v15.6q-9.7 3.5-20.2 0V31.5c0-4.5 4.7-6.1 4.7-8.5z"/>
      <path fill="${crema}" d="M45.1 13.7h11.6v5.1H45z"/>
      <path fill="${celeste}" d="M42 32.9h18.7v9.4H42z"/>
    </g>
    <g transform="rotate(-5 34 28)">
      <path fill="${celeste}" d="M29 17h9v5.6c0 3 1 3.8 3.3 6.1 2.8 2.9 3.7 5.7 3.4 9.4L44 47q-10 3.7-22.3 0l.9-10c.2-3.5 1.1-6.4 3.4-9.6 2.6-3.8 3-5.8 3-10.4z"/>
      <path fill="${crema}" d="m25 31 15-.5 2 10.5-18.4 1z"/>
      <path fill="${marino}" d="M25.7 8.2h15l2 3.2-8 3.6-1 4.6h-5v-6.2h-6V8.2z"/>
      <path fill="none" d="m36.7 14.3 3.8 4.6 1.5-.2m-12 18.4 2 1.5 3.8-4m-8 10.8h12"/>
    </g>`,
  mascotas: `
    <g transform="rotate(-4 41 29)">
      <path fill="${verde}" d="M25 8h29l-1.8 6.5 2.9 8.5 2 23.6-5.6 2.3H22.1l2.6-26.3 2.2-7.2z"/>
      <path fill="${crema}" d="M24.1 21.8q13.5-6.4 28.5-2l1.8 19.8q-18.1-4.6-31.7 2z"/>
      <path fill="none" d="m26 12 26.5.1m-.3 2.6-2.6 6.6 2 27.3m-25-4.4 20.3.1"/>
      <g fill="${tinta}" stroke="none">
        <ellipse cx="31.2" cy="27.6" rx="1.9" ry="2.6" transform="rotate(-26 31 28)"/>
        <ellipse cx="35.8" cy="24.6" rx="1.8" ry="2.8"/>
        <ellipse cx="41.5" cy="24.6" rx="1.8" ry="2.8" transform="rotate(15 41 25)"/>
        <ellipse cx="45.7" cy="27.9" rx="1.9" ry="2.6" transform="rotate(28 46 28)"/>
        <path d="M33.8 33.9c-.7-1.4 1-3 2.3-4.4 1.3-1.5 1.9-2 3-1.8 1.2 0 2.2 1.5 3.6 3.1 1.6 1.5 2.2 2.9 1.5 3.9-1 1.5-3.5.2-5.3.1-2 0-4.2 1-5.1-.9z"/>
      </g>
    </g>`,
  baterias: `
    <g transform="rotate(-12 30 29)">
      <path fill="${crema}" d="M26 7h7v5h-7z"/>
      <rect fill="${mostaza}" x="21.7" y="11" width="16" height="36" rx="2.5"/>
      <path fill="${marino}" d="M21.8 26.7h15.8V44c0 2.2-.7 3-2.9 3H25c-2.4 0-3.2-.7-3.2-2.4z"/>
      <path fill="none" d="M27 19h5.3m-2.6-2.7v5.3M22.3 42.7h14.9"/>
    </g>
    <g transform="rotate(12 49 31)">
      <path fill="${crema}" d="M46 10h7v5h-7z"/>
      <rect fill="${mostaza}" x="41.7" y="14" width="16" height="36" rx="2.5"/>
      <path fill="${marino}" d="M41.8 29.5h15.8v17.1c0 2.5-.7 3.4-3 3.4h-9.3c-2.4 0-3.5-.7-3.5-2.6z"/>
      <path fill="none" d="M46.9 21.9h5.3m-2.6-2.7v5.3m-7.1 21.6h14.3"/>
    </g>`,
  varios: `
    <path fill="${mostaza}" d="m19 23 20.2-8 22.5 6.8-.5 20.3-20 8.5-21.9-8.2z"/>
    <path fill="${maiz}" d="m19.2 23.1 21.9 7.6v20l-21.8-8.3z"/>
    <path fill="${tinta}" d="m19.3 23 20-8 22.3 6.8L41 30.7z"/>
    <path fill="${maiz}" d="m39.5 15 6.9-7.6 21.1 6.3-5.8 8.2z"/>
    <path fill="${mostaza}" d="m19.3 23-6-8.2 19.1-7.4 7 7.6z"/>
    <path fill="${maiz}" d="m41 30.7 20.7-8.8 6.4 7.7-19.8 9z"/>
    <path fill="${mostaza}" d="m19.3 23 21.9 7.7-6.1 7.2-21.9-7.8z"/>
    <path fill="${crema}" d="m28 26.2 5.3 1.9-6.1 7.1-5.3-1.9z"/>
    <path fill="none" d="m22.7 38.9 7 2.4m-7 .9 4 1.4m28.6-3.8 2.4-1"/>
  `,
};

export const graficoRubro = (id) => {
  const dibujo = Object.hasOwn(dibujos, id) ? dibujos[id] : '';
  return `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 56" fill="none" stroke="${tinta}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${dibujo}</svg>`;
};
