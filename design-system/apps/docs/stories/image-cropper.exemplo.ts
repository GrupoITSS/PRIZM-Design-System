/** Imagem de exemplo (800 × 500), desenhada em SVG para as stories não dependerem de outro site. */
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs>
<rect width="800" height="500" fill="url(#c)"/>
<circle cx="600" cy="130" r="55" fill="#fff7ed"/>
<path d="M0 360 170 200l130 120 150-170 350 230v120H0z" fill="#64748b"/>
<path d="M0 420c140-60 280-40 400 0s280 40 400-10v90H0z" fill="#15803d"/>
<circle cx="400" cy="235" r="70" fill="#fdba74"/>
<path d="M330 225a70 70 0 0 1 140 0c-40-30-100-30-140 0z" fill="#431407"/>
<circle cx="376" cy="245" r="7" fill="#431407"/><circle cx="424" cy="245" r="7" fill="#431407"/>
<path d="M376 268q24 20 48 0" fill="none" stroke="#431407" stroke-width="5" stroke-linecap="round"/>
<path d="M270 500c0-120 60-180 130-180s130 60 130 180z" fill="#1d4ed8"/>
</svg>`;

export const IMAGEM_EXEMPLO = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(SVG)}`;
