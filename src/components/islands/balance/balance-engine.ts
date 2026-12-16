// @ts-nocheck
/* eslint-disable */
// Verbatim port of the script in knowledge/balance-liderazgo-2026-web/balance-liderazgo-2026.html.
// Only change: LOGO and FOTO point to files in /public instead of inline base64.
// Keep it in sync with the original rather than refactoring it.

let mounted = false;

export function mountBalance() {
  if (mounted) return;
  mounted = true;
  const LOGO = '/assets/balance-2026/logo.png';
  // Foto de Claudio (base64). Vacío = se muestra el logo.
  const FOTO = '/assets/balance-2026/claudio.jpg';
  // URL de Google Apps Script (Implementar > Aplicación web). Vacío = modo prueba, no se envía nada.
  const SHEET_URL =
    'https://script.google.com/macros/s/AKfycbzFR7-8kFXISB5iSmNvhAkdhjqMZk4GVSDIHmIAxqGAbGLew-WPbSvVQ_qUTLK9hEqQ/exec';

  /* ---------- Ilustraciones (dibujitos simples) ---------- */
  const W = '#f5f3ef',
    G = '#d4ad5b',
    GL = '#f1d48f',
    R = '#e3202d',
    M = '#5b5862',
    D = '#8f8b95';
  const P = (x, y, s = 1, c = W) =>
    `<circle cx="${x}" cy="${y - 30 * s}" r="${8.5 * s}" fill="${c}"/><path d="M${x - 14 * s} ${y}Q${x - 14 * s} ${y - 18 * s} ${x} ${y - 18 * s}Q${x + 14 * s} ${y - 18 * s} ${x + 14 * s} ${y}Z" fill="${c}"/>`;
  const GR = `<path d="M22 128H178" stroke="${M}" stroke-width="3"/>`;
  const ST = (x, y, c = GL) =>
    `<path class="tw" d="M${x} ${y - 6}V${y + 6}M${x - 6} ${y}H${x + 6}" stroke="${c}" stroke-width="2.5"/>`;
  const COIN = (x, y, r = 12) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="none" stroke="#b08a3c" stroke-width="2"/><text x="${x}" y="${y + r * 0.38}" font-size="${r * 1.05}" font-weight="800" text-anchor="middle" fill="#7a5d22" font-family="Montserrat">$</text>`;
  const BILL = (x, y) =>
    `<rect x="${x}" y="${y}" width="46" height="26" rx="4" fill="#2f6b4a" stroke="${G}" stroke-width="2.5"/><circle cx="${x + 23}" cy="${y + 13}" r="7" fill="none" stroke="${GL}" stroke-width="2"/><text x="${x + 23}" y="${y + 17}" font-size="10" font-weight="800" text-anchor="middle" fill="${GL}" font-family="Montserrat">$</text>`;
  const PHONE = (x, y) =>
    `<rect x="${x}" y="${y}" width="44" height="76" rx="9" fill="#1d1d22" stroke="${W}" stroke-width="3"/><path d="M${x + 16} ${y + 8}H${x + 28}" stroke="${M}" stroke-width="3"/>`;
  const CLOCK = (x, y, r = 30) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d22" stroke="${W}" stroke-width="3.5"/><path d="M${x} ${y - r * 0.6}V${y}L${x + r * 0.45} ${y + r * 0.25}" stroke="${G}" stroke-width="3.5"/><circle cx="${x}" cy="${y}" r="3" fill="${R}"/>`;
  const ILL = {
    edad: `${GR}<path d="M30 128V108H70V88H110V68H150V48H172" stroke="${W}" stroke-width="3.5" fill="none"/>${P(90, 88, 0.75, G)}<path d="M160 48V22" stroke="${W}" stroke-width="3"/><path d="M160 22L178 28L160 34Z" fill="${R}"/>${ST(40, 60)}`,
    rol: `${GR}<rect x="82" y="96" width="36" height="32" rx="4" fill="${R}"/><g class="fl">${P(100, 96, 1, G)}</g>${P(44, 128, 0.62)}${P(64, 128, 0.62, D)}${P(136, 128, 0.62, D)}${P(156, 128, 0.62)}<path d="M118 50l14-10" stroke="${GL}" stroke-width="3"/>${ST(150, 40)}`,
    sector: `${GR}<g class="fl"><rect x="62" y="56" width="76" height="56" rx="9" fill="#1d1d22" stroke="${W}" stroke-width="3.5"/><path d="M86 56V46Q86 40 92 40H108Q114 40 114 46V56" stroke="${W}" stroke-width="3.5" fill="none"/><path d="M62 78H138" stroke="${G}" stroke-width="3.5"/><rect x="93" y="72" width="14" height="12" rx="3" fill="${R}"/></g>${ST(40, 50)}${ST(160, 70)}`,
    personas: `${GR}<rect x="56" y="104" width="88" height="10" rx="5" fill="${M}"/><g class="fl">${P(100, 92, 1, G)}</g>${P(40, 128, 0.55)}${P(60, 128, 0.55, D)}${P(80, 128, 0.55)}${P(120, 128, 0.55)}${P(140, 128, 0.55, D)}${P(160, 128, 0.55)}<path d="M100 40v-8M86 46l-6-6M114 46l6-6" stroke="${GL}" stroke-width="3"/>`,
    anios: `<g class="fl"><rect x="58" y="40" width="84" height="76" rx="10" fill="#1d1d22" stroke="${W}" stroke-width="3.5"/><path d="M58 62H142" stroke="${R}" stroke-width="10"/><path d="M78 32V48M122 32V48" stroke="${W}" stroke-width="4"/><path d="M72 80l6 6 10-12M98 80l6 6 10-12M72 100l6 6 10-12M98 100l6 6 10-12" stroke="${G}" stroke-width="3" fill="none"/></g>${ST(160, 40)}`,
    mente: `${P(100, 130, 1.6, D)}<g class="fl"><path d="M100 22a20 20 0 0 0-12 36v8h24v-8a20 20 0 0 0-12-36z" fill="${G}"/><path d="M92 72h16" stroke="${W}" stroke-width="3.5"/></g><path d="M68 30l-8-6M132 30l8-6M64 50h-10M136 50h10" stroke="${GL}" stroke-width="3"/>`,
    emocion: `<g class="fl"><path d="M100 118C60 92 52 70 62 56c9-13 28-12 38 4 10-16 29-17 38-4 10 14 2 36-38 62z" fill="${R}"/></g><path d="M30 80h30l8-14 10 26 8-12h8M114 80h12l8-12 8 22 6-10h22" stroke="${G}" stroke-width="3.5" fill="none"/>`,
    seguridad: `${GR}<g class="fl">${P(84, 128, 1.15, G)}</g><path d="M128 128V82" stroke="${W}" stroke-width="3.5"/><rect x="120" y="58" width="16" height="26" rx="8" fill="${W}"/><path d="M116 128h24" stroke="${W}" stroke-width="3.5"/><path d="M146 58q8 8 0 18M154 52q14 14 0 30" stroke="${GL}" stroke-width="3" fill="none"/>`,
    equipo: `${GR}${P(50, 128, 0.85)}<g class="fl">${P(100, 128, 1, G)}</g>${P(150, 128, 0.85)}<path d="M62 112Q76 104 86 108M114 108Q124 104 138 112" stroke="${GL}" stroke-width="3.5" fill="none"/>${ST(100, 48, R)}`,
    negocio: `${GR}<rect x="44" y="100" width="20" height="28" rx="3" fill="${M}"/><rect x="74" y="84" width="20" height="44" rx="3" fill="${D}"/><rect x="104" y="66" width="20" height="62" rx="3" fill="${W}"/><rect x="134" y="44" width="20" height="84" rx="3" fill="${G}"/><path class="fl" d="M40 84L78 64L104 72L150 32M136 30H152V46" stroke="${R}" stroke-width="4" fill="none"/>`,
    finanzas: `<g class="fl">${BILL(56, 62)}${BILL(70, 48)}</g>${COIN(140, 96, 16)}${COIN(118, 108, 11)}${ST(48, 40)}${ST(160, 50)}`,
    logro: `${GR}<g class="fl"><path d="M72 36H128V58Q128 88 100 88Q72 88 72 58Z" fill="${G}"/><path d="M72 44H58Q56 66 76 68M128 44H142Q144 66 124 68" stroke="${G}" stroke-width="4" fill="none"/><rect x="94" y="88" width="12" height="16" fill="${G}"/><rect x="78" y="104" width="44" height="12" rx="3" fill="${R}"/><path d="M100 48l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" fill="#fff6"/></g>${ST(46, 50)}${ST(156, 36)}${ST(160, 90)}`,
    pesa: `${GR}${P(82, 128, 1.1, D)}<g class="fl"><ellipse cx="108" cy="72" rx="36" ry="24" fill="${M}"/><path d="M92 64q8-6 18 0M104 82q10-4 18 2" stroke="${D}" stroke-width="3" fill="none"/></g><path d="M56 70q-4 6 0 10M48 84q-4 6 0 10" stroke="#7fb8ff" stroke-width="3" fill="none"/>`,
    desde: `<g class="fl">${CLOCK(86, 72, 34)}</g><path d="M128 52a22 22 0 1 1 0 40" stroke="${R}" stroke-width="3.5" fill="none" stroke-dasharray="6 6"/><path d="M124 88l6 6 6-8" stroke="${R}" stroke-width="3.5" fill="none"/>`,
    dia: `${GR}<path d="M34 120A66 66 0 0 1 166 120" stroke="${M}" stroke-width="3" stroke-dasharray="4 7" fill="none"/><g class="fl"><circle cx="46" cy="96" r="14" fill="${G}"/></g><path d="M46 72v-8M24 96h-8M30 80l-6-6" stroke="${GL}" stroke-width="3"/><path d="M160 74a16 16 0 1 0 8 26a13 13 0 0 1-8-26z" fill="${W}"/>${P(100, 128, 0.7, D)}`,
    horas: `<g class="fl">${CLOCK(100, 72, 40)}</g><path d="M52 34l10 10M148 34l-10 10" stroke="${R}" stroke-width="4"/>`,
    descanso: `${GR}<g class="fl"><path d="M70 74H122V100Q122 118 96 118Q70 118 70 100Z" fill="${W}"/><path d="M122 82Q138 82 136 94Q134 104 120 104" stroke="${W}" stroke-width="5" fill="none"/></g><path d="M84 60q-6-8 0-16t0-16M98 60q-6-8 0-16t0-16" stroke="${D}" stroke-width="3" fill="none"/><path d="M146 58c-6-4-10 0-8 6 2 5 8 8 8 8s6-3 8-8c2-6-2-10-8-6z" fill="${R}"/>`,
    probaste: `${GR}<rect x="40" y="110" width="62" height="18" rx="3" fill="${R}"/><rect x="46" y="92" width="56" height="18" rx="3" fill="${G}"/><rect x="42" y="74" width="58" height="18" rx="3" fill="${D}"/><g class="fl"><rect x="114" y="74" width="54" height="36" rx="5" fill="#1d1d22" stroke="${W}" stroke-width="3"/><path d="M108 116h66" stroke="${W}" stroke-width="4"/><path d="M136 84l10 8-10 8z" fill="${G}"/></g>`,
    sirvio: `<g class="fl"><path d="M100 26a26 26 0 0 0-15 47v10h30V73a26 26 0 0 0-15-47z" fill="${G}"/><path d="M90 92h20M93 100h14" stroke="${W}" stroke-width="3.5"/><path d="M89 52l8 8 15-16" stroke="#111" stroke-width="4" fill="none"/></g><path d="M62 36l-8-6M138 36l8-6M58 60H46M142 60h12" stroke="${GL}" stroke-width="3"/>`,
    nofunciono: `<path d="M20 112H86M122 112H180" stroke="${W}" stroke-width="4"/><path d="M86 112l6 18M122 112l-6 18" stroke="${M}" stroke-width="3"/>${P(70, 112, 0.85, G)}<text x="104" y="86" font-size="34" font-weight="900" text-anchor="middle" fill="${R}" font-family="Montserrat" class="fl">?</text>${P(150, 112, 0.6, D)}`,
    necesita: `<g class="fl"><path d="M36 44l40-12 48 12 40-12v84l-40 12-48-12-40 12z" fill="#1d1d22" stroke="${W}" stroke-width="3"/><path d="M52 104q20-30 44-20t40-36" stroke="${G}" stroke-width="3.5" stroke-dasharray="6 6" fill="none"/><path d="M136 48V26" stroke="${W}" stroke-width="3"/><path d="M136 26l16 6-16 6z" fill="${R}"/><circle cx="52" cy="104" r="5" fill="${R}"/></g>`,
    sigues: `<g class="fl">${PHONE(78, 30)}<path d="M100 74c-8-6-14 0-12 8 2 6 12 12 12 12s10-6 12-12c2-8-4-14-12-8z" fill="${R}"/></g><circle cx="146" cy="44" r="12" fill="${G}"/><circle cx="54" cy="66" r="10" fill="${D}"/><circle cx="148" cy="98" r="8" fill="${W}"/>`,
    red: `<g class="fl">${PHONE(78, 30)}<path d="M94 60l16 10-16 10z" fill="${G}"/></g><rect x="128" y="40" width="40" height="24" rx="10" fill="${R}"/><path d="M134 64l-4 10 12-10" fill="${R}"/><rect x="30" y="82" width="38" height="22" rx="10" fill="${G}"/><path d="M60 104l6 8-14-8" fill="${G}"/>`,
    formato: `<g class="fl"><path d="M56 96V80a44 44 0 0 1 88 0v16" stroke="${W}" stroke-width="5" fill="none"/><rect x="46" y="86" width="22" height="34" rx="9" fill="${G}"/><rect x="132" y="86" width="22" height="34" rx="9" fill="${G}"/></g><circle cx="100" cy="96" r="16" fill="${R}"/><path d="M95 88l11 8-11 8z" fill="#fff"/>`,
    futuro: `<path d="M80 130L96 62H104L120 130Z" fill="${M}"/><path d="M100 120V110M100 98V90M100 80V74" stroke="${W}" stroke-width="3"/><g class="fl"><circle cx="100" cy="48" r="24" fill="${G}"/><text x="100" y="54" font-size="15" font-weight="900" text-anchor="middle" fill="#111" font-family="Montserrat">2027</text></g><path d="M66 48H56M144 48h10M76 26l-7-7M124 26l7-7" stroke="${GL}" stroke-width="3"/><path d="M20 130H180" stroke="${M}" stroke-width="3"/>`,
    cambia: `${GR}<g class="fl"><circle cx="100" cy="66" r="10" fill="${G}"/><path d="M84 128L90 98Q100 80 110 98L116 128Z" fill="${G}"/><path d="M90 88L70 64M110 88L130 64" stroke="${G}" stroke-width="7"/></g>${ST(56, 44)}${ST(146, 40, R)}${ST(152, 86)}${ST(46, 92, R)}`,
    plan: `${GR}<path d="M34 110L70 92L96 100L140 54" stroke="${W}" stroke-width="4" fill="none"/><path d="M140 54L164 34" stroke="${G}" stroke-width="4" stroke-dasharray="5 6"/><g class="fl"><circle cx="164" cy="34" r="12" fill="none" stroke="${R}" stroke-width="3.5"/><circle cx="164" cy="34" r="4" fill="${R}"/></g>${COIN(70, 92, 9)}${COIN(140, 54, 9)}`,
    ingreso: `<g class="fl"><rect x="50" y="56" width="100" height="62" rx="10" fill="#3a2f22" stroke="${G}" stroke-width="3.5"/><rect x="118" y="76" width="36" height="22" rx="6" fill="${G}"/><circle cx="130" cy="87" r="4" fill="#3a2f22"/></g>${BILL(62, 36)}<path d="M150 40l6-8M160 52h8" stroke="${GL}" stroke-width="3"/>`,
    invertiste: `${GR}<path d="M72 128h56l-6-24H78z" fill="${R}"/><path d="M100 104V58" stroke="#5aa36f" stroke-width="4"/><path d="M100 80Q78 76 76 58Q96 58 100 76M100 70Q122 64 124 46Q104 46 100 64" fill="#5aa36f"/><g class="fl">${COIN(100, 44, 12)}</g>${ST(56, 60)}${ST(146, 84)}`,
    paga: `${GR}${P(56, 128, 1, D)}<g class="fl">${BILL(78, 70)}</g><path d="M70 98L82 86" stroke="${D}" stroke-width="6"/><g>${P(146, 128, 1.05, G)}</g><path d="M146 84l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#111"/>`,
    invertirias: `${GR}${COIN(70, 116, 12)}${COIN(70, 104, 12)}${COIN(100, 116, 12)}${COIN(100, 104, 12)}${COIN(100, 92, 12)}${COIN(130, 116, 12)}${COIN(130, 104, 12)}${COIN(130, 92, 12)}${COIN(130, 80, 12)}<path class="fl" d="M60 62L100 46L150 30M138 26L152 30L146 42" stroke="${R}" stroke-width="4" fill="none"/>`,
    elefante: `${GR}<g class="fl"><ellipse cx="104" cy="88" rx="40" ry="26" fill="${D}"/><rect x="72" y="100" width="12" height="28" rx="5" fill="${D}"/><rect x="90" y="104" width="12" height="24" rx="5" fill="${D}"/><rect x="110" y="104" width="12" height="24" rx="5" fill="${D}"/><rect x="126" y="100" width="12" height="28" rx="5" fill="${D}"/><circle cx="146" cy="74" r="20" fill="${D}"/><ellipse cx="136" cy="76" rx="11" ry="15" fill="${M}"/><path d="M162 80Q172 104 160 118" stroke="${D}" stroke-width="9" fill="none"/><circle cx="152" cy="68" r="2.6" fill="#111"/><path d="M64 82q-10 4-8 14" stroke="${D}" stroke-width="3" fill="none"/></g><path d="M78 124Q58 116 40 122" stroke="${G}" stroke-width="3" fill="none"/><rect x="34" y="108" width="7" height="20" rx="2" fill="${R}"/>`,
    modo: `${GR}<rect x="58" y="100" width="84" height="8" rx="4" fill="${M}"/><path d="M70 108v20M130 108v20" stroke="${M}" stroke-width="4"/>${P(50, 128, 1, D)}<g class="fl">${P(150, 128, 1, G)}</g><path d="M86 100v-10h12v10M108 100v-8h10v8" fill="${W}"/><rect x="66" y="22" width="36" height="22" rx="10" fill="${W}"/><rect x="104" y="38" width="36" height="22" rx="10" fill="${G}"/>`,
    tiempo: `<g class="fl"><path d="M70 28H130M70 116H130" stroke="${W}" stroke-width="5"/><path d="M76 28Q76 62 100 72Q124 62 124 28M76 116Q76 82 100 72Q124 82 124 116" stroke="${W}" stroke-width="3.5" fill="none"/><path d="M84 40H116Q112 58 100 64Q88 58 84 40zM84 112Q90 92 100 88Q110 92 116 112z" fill="${G}"/></g>${ST(46, 60)}${ST(156, 84, R)}`,
    duracion: `<g class="fl"><rect x="58" y="40" width="84" height="76" rx="10" fill="#1d1d22" stroke="${W}" stroke-width="3.5"/><path d="M58 62H142" stroke="${G}" stroke-width="10"/><path d="M78 32V48M122 32V48" stroke="${W}" stroke-width="4"/><circle cx="100" cy="90" r="16" fill="none" stroke="${R}" stroke-width="3.5"/><text x="100" y="96" font-size="16" font-weight="900" text-anchor="middle" fill="${W}" font-family="Montserrat">27</text></g>`,
    conociste: `<g class="fl"><circle cx="90" cy="66" r="30" fill="#1d1d22" stroke="${W}" stroke-width="5"/><path d="M112 88L140 116" stroke="${G}" stroke-width="10"/>${P(90, 82, 0.6, G)}</g>${ST(146, 44)}${ST(44, 100, R)}`,
    charla: `${GR}${P(56, 128, 1, D)}<g class="fl">${P(144, 128, 1, G)}</g><rect x="34" y="34" width="56" height="30" rx="12" fill="${W}"/><path d="M50 64l-4 10 14-10" fill="${W}"/><rect x="110" y="44" width="56" height="30" rx="12" fill="${R}"/><path d="M150 74l4 10-14-10" fill="${R}"/><path d="M46 49h32M122 59h32" stroke="#0005" stroke-width="3"/>`,
    ok: `<g class="fl"><rect x="60" y="66" width="20" height="54" rx="5" fill="${R}"/><path d="M80 70H98L106 34Q110 22 120 28Q126 34 122 50L118 66H140Q152 68 148 80L140 114Q138 120 130 120H80Z" fill="${G}"/></g>${ST(40, 46)}${ST(160, 40, R)}${ST(162, 96)}${ST(36, 100, R)}`,
    cumbre: `<path d="M14 130L76 52L100 80L128 40L190 130Z" fill="${M}"/><path d="M128 40L114 60L124 58L130 66L138 54Z" fill="${W}"/><path d="M128 40V14" stroke="${W}" stroke-width="3"/><path d="M128 14l18 6-18 6z" fill="${R}"/><g class="fl">${P(116, 74, 0.62, G)}</g>${ST(40, 36)}${ST(168, 58)}`,
    mano: `${GR}<rect x="18" y="86" width="44" height="22" rx="6" fill="${R}"/><rect x="58" y="82" width="42" height="30" rx="13" fill="#e2b98f"/><ellipse cx="80" cy="80" rx="8" ry="6" fill="#e2b98f"/><g class="fl">${BILL(64, 52)}</g>${P(156, 128, 1.05, G)}${ST(118, 50)}`,
    regalo: `${GR}<g class="fl"><rect x="66" y="72" width="68" height="54" rx="5" fill="${R}"/><rect x="60" y="58" width="80" height="18" rx="4" fill="#b51822"/><rect x="95" y="58" width="10" height="68" fill="${G}"/><ellipse cx="88" cy="52" rx="12" ry="7" fill="${G}" transform="rotate(-20 88 52)"/><ellipse cx="112" cy="52" rx="12" ry="7" fill="${G}" transform="rotate(20 112 52)"/></g>${ST(44, 50)}${ST(158, 44, R)}${ST(160, 96)}${ST(40, 98, R)}`,
    familia: `${GR}${P(70, 128, 1.05, W)}${P(130, 128, 1, D)}<g class="fl">${P(100, 128, 0.62, G)}</g><path class="fl" d="M100 52c-7-6-13 0-11 7 2 5 11 11 11 11s9-6 11-11c2-7-4-13-11-7z" fill="${R}"/>`,
    fe: `<g class="fl"><path d="M58 82Q78 60 104 70Q118 54 140 50Q132 66 118 76Q128 86 120 100Q100 108 82 98Q70 96 58 82Z" fill="${W}"/><path d="M104 70Q112 84 120 100" stroke="${D}" stroke-width="2.5" fill="none"/><circle cx="72" cy="80" r="2.6" fill="#111"/><path d="M58 82l-10 2 8 4" fill="${G}"/></g><path d="M100 118v12M86 122l-4 8M114 122l4 8" stroke="${GL}" stroke-width="3"/>${ST(150, 96)}${ST(44, 52, R)}`,
    datos: `<g class="fl"><rect x="48" y="36" width="104" height="80" rx="10" fill="#1d1d22" stroke="${W}" stroke-width="3.5"/>${P(80, 84, 0.75, G)}<path d="M100 60H136M100 74H128M100 88H136" stroke="${D}" stroke-width="3.5"/></g><rect x="122" y="92" width="34" height="28" rx="6" fill="${R}"/><path d="M130 92v-6a9 9 0 0 1 18 0v6" stroke="${R}" stroke-width="4" fill="none"/>`,
  };
  const artS = (k) =>
    ILL[k]
      ? `<svg class="ill side" aria-hidden="true" viewBox="0 0 200 140" fill="none" stroke-linecap="round" stroke-linejoin="round">${ILL[k]}</svg>`
      : '';
  const art = (k) =>
    ILL[k]
      ? `<div class="art" aria-hidden="true"><svg class="ill" viewBox="0 0 200 140" fill="none" stroke-linecap="round" stroke-linejoin="round">${ILL[k]}</svg></div>`
      : '';

  /* ---------- Preguntas ---------- */
  const B = [
    ['Tú como líder', 'Cuéntame desde dónde lideras hoy.'],
    [
      'Tu balance 2026',
      '10 frases sobre cinco áreas de tu liderazgo. Responde con honestidad: nadie te está juzgando.',
    ],
    ['Tu año', 'Lo que lograste y lo que te cuesta.'],
    ['Tu día a día', 'Tu semana real, no la ideal.'],
    ['Lo que ya probaste', 'Así no repetimos lo que no te funcionó.'],
    ['Lo que te inspira', 'Dónde y cómo aprendes.'],
    ['Tu 2027', 'Ahora miramos para adelante.'],
    ['Tus ingresos', 'Esta parte es confidencial.'],
    ['Tu propuesta 2027', 'Gracias por la confianza. Estas respuestas son confidenciales.'],
    ['Tu cierre', 'Las últimas. Ya casi cierras tu año.'],
  ];
  const SCE = ['😕', '🙁', '😐', '🙂', '💪'];
  const Q = [
    {
      b: 0,
      id: 'edad',
      t: 'one',
      two: 1,
      a: 'edad',
      q: '¿Qué **edad** tienes?',
      o: ['18 a 29', '30 a 39', '40 a 49', '50 a 59', '60 o más'],
    },
    {
      b: 0,
      id: 'rol',
      t: 'one',
      a: 'rol',
      q: '¿Qué describe mejor tu **situación** hoy?',
      o: [
        '🚀 Emprendedor con equipo',
        '🏢 Directivo o gerente',
        '⛪ Líder de iglesia o comunidad',
        '🎯 Independiente, trabajo solo',
      ],
    },
    {
      b: 0,
      id: 'sector',
      t: 'text',
      a: 'sector',
      q: '¿En qué **sector** o rubro te mueves?',
      ph: 'Ej.: salud, educación, comercio, iglesia…',
    },
    {
      b: 0,
      id: 'personas',
      t: 'one',
      two: 1,
      a: 'personas',
      q: '¿A **cuántas personas** lideras?',
      o: ['Solo a mí (me lidero a mí mismo)', '1 a 5', '6 a 20', 'Más de 20'],
    },
    {
      b: 0,
      id: 'anios',
      t: 'one',
      two: 1,
      a: 'anios',
      q: '¿Hace **cuánto tiempo** que lideras?',
      o: ['Menos de 2 años', '2 a 5 años', '6 a 10 años', 'Más de 10 años'],
    },
    {
      b: 0,
      id: 'religion',
      t: 'one',
      opt: 1,
      a: 'fe',
      q: '¿Tienes alguna **religión** o creencia?',
      h: 'Opcional. Me ayuda a conocerte mejor.',
      o: [
        { t: '✝️ Cristiano evangélico', x: '¿Qué iglesia? (opcional)' },
        { t: '⛪ Católico', x: '¿Qué parroquia o comunidad? (opcional)' },
        '🕍 Judío',
        '☪️ Musulmán',
        '📘 Mormón (Santos de los Últimos Días)',
        '🙏 Espiritual, sin religión',
        '🔬 Ateo o agnóstico',
        { t: '✨ Otra religión', x: '¿Cuál?' },
        'Prefiero no decirlo',
      ],
    },
    {
      b: 1,
      id: 'm1',
      t: 'sc',
      p: 'Mentalidad',
      a: 'mente',
      q: 'Cuando tengo que decidir, **decido**: no me quedo trabado en la duda.',
    },
    {
      b: 1,
      id: 'm2',
      t: 'sc',
      p: 'Mentalidad',
      a: 'mente',
      q: 'Lo que hago en mi día a día es **coherente** con mi visión como líder.',
    },
    {
      b: 1,
      id: 'e1',
      t: 'sc',
      p: 'Emociones',
      a: 'emocion',
      q: 'Manejo bien la **presión**, sin descargarla en mi equipo ni en mi familia.',
    },
    {
      b: 1,
      id: 'e2',
      t: 'sc',
      p: 'Emociones',
      a: 'emocion',
      q: 'Mis **emociones** no me frenan cuando tengo que actuar.',
    },
    {
      b: 1,
      id: 's1',
      t: 'sc',
      p: 'Seguridad',
      a: 'seguridad',
      q: 'Me animo a poner **límites** y a decir que no cuando hace falta.',
    },
    {
      b: 1,
      id: 's2',
      t: 'sc',
      p: 'Seguridad',
      a: 'seguridad',
      q: '**Hablo en público** y presento mis ideas con seguridad.',
    },
    {
      b: 1,
      id: 'q1',
      t: 'sc',
      p: 'Equipo',
      a: 'equipo',
      q: '**Delego** sin sentir que pierdo el control.',
    },
    {
      b: 1,
      id: 'q2',
      t: 'sc',
      p: 'Equipo',
      a: 'equipo',
      q: 'Enfrento las **conversaciones difíciles** en vez de esquivarlas.',
    },
    {
      b: 1,
      id: 'n1',
      t: 'sc',
      p: 'Negocio',
      a: 'negocio',
      q: 'Tengo claro qué voy a hacer en 2027 para **crecer**.',
    },
    {
      b: 1,
      id: 'n2',
      t: 'sc',
      p: 'Negocio',
      a: 'negocio',
      q: '**Cobro lo que vale** mi trabajo, sin culpa.',
    },
    {
      b: 2,
      id: 'logro',
      t: 'long',
      a: 'logro',
      q: '¿Cuál fue tu **mayor logro** de 2026?',
      ph: 'Grande o chico, lo que más te enorgullece.',
    },
    {
      b: 2,
      id: 'pesa',
      t: 'multi',
      a: 'pesa',
      q: '¿Qué es lo que más te **pesa, te duele o te cuesta** hoy como líder?',
      h: 'Puedes marcar varias.',
      o: [
        '😩 Sentir que todo depende de mí',
        '⏳ No me alcanza el tiempo',
        '👥 Mi equipo no responde como espero',
        '🗣️ Las conversaciones difíciles',
        '💰 Mis ingresos no crecen',
        '🧭 No tengo claro el rumbo',
        '😔 Me siento solo como líder',
        '🔋 El cansancio y el estrés',
        { t: '✍️ Otro', x: 'Cuéntame' },
      ],
    },
    {
      b: 2,
      id: 'desde',
      t: 'one',
      a: 'desde',
      q: '¿**Desde cuándo** te pasa?',
      o: [
        'Hace poco, menos de 6 meses',
        'Entre 6 meses y 1 año',
        'Entre 1 y 3 años',
        'Hace más de 3 años',
        'Desde siempre',
      ],
    },
    {
      b: 2,
      id: 'afecta',
      t: 'multi',
      two: 1,
      a: 'familia',
      q: '¿Cómo **afecta** al resto de tu vida?',
      h: 'Puedes marcar varias.',
      ex: '🙌 No afecta a nadie',
      o: [
        '👨‍👩‍👧 Mi familia',
        '❤️ Mi pareja',
        '🩺 Mi salud',
        '👥 Mi equipo',
        '💵 Mis finanzas',
        '😴 Mi descanso',
        '🙌 No afecta a nadie',
      ],
    },
    {
      b: 3,
      id: 'dia',
      t: 'fields',
      a: 'dia',
      q: '¿Cómo es un **día normal** para ti?',
      h: 'Una línea por momento del día. Completa los que quieras.',
      f: [
        ['manana', '🌅 Mañana (6 a 12)', 'Ej.: me levanto, gimnasio, reuniones…'],
        ['mediodia', '☀️ Mediodía (12 a 15)', 'Ej.: almuerzo, llamadas…'],
        ['tarde', '🌇 Tarde (15 a 19)', 'Ej.: clientes, equipo…'],
        ['noche', '🌙 Noche (19 a 24)', 'Ej.: familia, correos, celular…'],
      ],
    },
    {
      b: 3,
      id: 'horas',
      t: 'one',
      two: 1,
      a: 'horas',
      q: '¿Cuántas **horas trabajas** por día?',
      o: ['Menos de 6', '6 a 8', '9 a 10', 'Más de 10'],
    },
    {
      b: 3,
      id: 'desconectar',
      t: 'multi',
      a: 'descanso',
      q: '¿Qué haces para **desconectarte**?',
      h: 'Puedes marcar varias y contarme cuál.',
      o: [
        {
          t: '⚽ Deporte',
          c: [
            '⚽ Fútbol',
            '🏐 Vóley',
            '🏃 Running',
            '🎾 Pádel o tenis',
            '🏋️ Gimnasio',
            '🚴 Ciclismo',
            '🏊 Natación',
          ],
          x: '¿Cuál? (u otro deporte)',
        },
        { t: '👨‍👩‍👧 Tiempo en familia', x: '¿Qué hacen juntos?' },
        {
          t: '📱 Celular y redes',
          c: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'WhatsApp', 'LinkedIn'],
          x: '¿Qué miras?',
        },
        { t: '🎬 Series y películas', x: '¿Cuál? La última que viste' },
        { t: '📖 Lectura', x: '¿Qué estás leyendo?' },
        { t: '🙏 Oración o vida espiritual', x: '¿Cómo lo vives?' },
        { t: '🍕 Salir con amigos', x: '¿Qué hacen?' },
        { t: '🎵 Música', x: '¿Qué escuchas?' },
        '🙅 No me desconecto',
        { t: '✍️ Otro', x: '¿Qué?' },
      ],
    },
    {
      b: 4,
      id: 'probaste',
      t: 'multi',
      a: 'probaste',
      q: '¿Qué **probaste** para crecer como líder?',
      h: 'Puedes marcar varias.',
      o: [
        '📚 Libros',
        '💻 Cursos online',
        '🎤 Talleres o eventos',
        '🤝 Mentoría o coaching',
        '🏕️ Retiros',
        '🙅 Nada todavía',
      ],
    },
    {
      b: 4,
      id: 'sirvio',
      t: 'long',
      a: 'sirvio',
      q: 'De todo eso, ¿qué fue lo que **más te sirvió** y por qué?',
      ph: 'Si no probaste nada, cuéntame por qué.',
    },
    {
      b: 4,
      id: 'nofunciono',
      t: 'multi',
      a: 'nofunciono',
      q: '¿Por qué crees que **no terminó de funcionar**?',
      h: 'Puedes marcar varias.',
      o: [
        '🌫️ Era muy general',
        '⏳ No tuve tiempo',
        '🔕 No había seguimiento',
        '🧩 No se adaptaba a mi realidad',
        '🚧 Lo empecé y no lo terminé',
        '✅ Sí funcionó',
      ],
    },
    {
      b: 4,
      id: 'necesita',
      t: 'multi',
      a: 'necesita',
      q: 'Para que esta vez **sí funcione**, ¿qué tendría que tener un proceso?',
      h: 'Puedes marcar varias.',
      o: [
        '👤 Seguimiento personal',
        '🎥 Sesiones en vivo',
        '🗺️ Un plan concreto con metas',
        '🛠️ Ejercicios prácticos',
        '👥 Un equipo de líderes',
        '🌴 Más tiempo libre',
      ],
    },
    {
      b: 5,
      id: 'sigues',
      t: 'text',
      a: 'sigues',
      q: '¿Quién te **inspira** en las redes sociales?',
      h: 'Líderes, emprendedores, empresarios, artistas… Si le compraste algo a alguien, cuéntame también.',
      ph: 'Nombres o cuentas',
    },
    {
      b: 5,
      id: 'red',
      t: 'multi',
      two: 1,
      a: 'red',
      q: '¿En qué **redes** pasas más tiempo?',
      h: 'Puedes marcar varias.',
      o: ['Instagram', 'YouTube', 'LinkedIn', 'Facebook', 'TikTok'],
    },
    {
      b: 5,
      id: 'formato',
      t: 'multi',
      two: 1,
      a: 'formato',
      q: '¿Cómo prefieres **aprender**?',
      h: 'Puedes marcar varias.',
      o: ['🎬 Videos', '📖 Lectura', '🎧 Audios o podcast', '🔴 En vivo, online', '🤝 Presencial'],
    },
    {
      b: 6,
      id: 'distinto',
      t: 'fields',
      a: 'futuro',
      q: '¿Qué quieres que sea **distinto** dentro de 12 meses?',
      h: 'Completa las áreas que quieras. Con una alcanza.',
      f: [
        ['personal', '🙋 Personal', 'Ej.: tener más paz, cuidar mi salud…'],
        ['laboral', '💼 Laboral', 'Ej.: un equipo que funcione sin mí…'],
        ['estudio', '🎓 Estudio', 'Ej.: terminar un curso…'],
        ['relaciones', '❤️ Relaciones', 'Ej.: más tiempo con mis hijos…'],
        ['otra', '✨ Otra área', 'Lo que quieras'],
      ],
    },
    {
      b: 6,
      id: 'cambia',
      t: 'multi',
      two: 1,
      a: 'cambia',
      q: 'Si lo logras, ¿qué te gustaría **tener más** en tu vida?',
      h: 'Puedes marcar varias.',
      o: [
        '⏳ Más tiempo',
        '💰 Más ingresos',
        '👥 Un mejor equipo',
        '🕊️ Más paz mental',
        '👨‍👩‍👧 Más tiempo en familia',
        '⚡ Más salud y energía',
      ],
    },
    {
      b: 7,
      id: 'f_satisf',
      t: 'sc',
      p: 'Ingresos',
      a: 'finanzas',
      q: 'Me siento **satisfecho** con mis ingresos actuales.',
    },
    {
      b: 7,
      id: 'f_plan',
      t: 'one',
      a: 'plan',
      q: '¿Tienes un **plan** para aumentar tus ingresos en 2027?',
      o: [
        '✅ Sí, claro y en marcha',
        '💡 Tengo ideas, pero no un plan',
        '⏸️ No, por ahora no',
        '🤷 No es mi prioridad',
      ],
    },
    {
      b: 8,
      id: 'f_ingreso',
      t: 'one',
      opt: 1,
      a: 'ingreso',
      q: '¿Cuál es tu **ingreso mensual** aproximado?',
      h: 'Opcional. Si prefieres no responder, puedes saltearla.',
      o: [
        'Menos de 1.000 USD',
        '1.000 a 3.000 USD',
        '3.000 a 6.000 USD',
        '6.000 a 10.000 USD',
        'Más de 10.000 USD',
        'Prefiero no decirlo',
      ],
    },
    {
      b: 8,
      id: 'f_invertiste',
      t: 'one',
      a: 'mano',
      q: '¿Cuánto **invertiste en tu formación** este año?',
      h: 'Universidad, posgrado, cursos, libros, eventos… Solo quiero conocer tu camino.',
      o: ['Nada', 'Menos de 300 USD', '300 a 1.000 USD', '1.000 a 3.000 USD', 'Más de 3.000 USD'],
    },
    {
      b: 8,
      id: 'f_quien',
      t: 'one',
      two: 1,
      a: 'paga',
      q: 'Si haces un proceso de crecimiento, ¿**quién lo pagaría**?',
      o: ['Yo', 'Mi empresa', 'Mi organización o iglesia', 'Entre varios'],
    },
    {
      b: 8,
      id: 'f_invertirias',
      t: 'one',
      a: 'invertirias',
      q: '¿Cuánto estarías dispuesto a **invertir** en un método que te sirva de verdad?',
      o: [
        'Menos de 500 USD',
        '500 a 1.000 USD',
        '1.000 a 2.000 USD',
        '2.000 a 3.000 USD',
        'Más de 3.000 USD',
      ],
    },
    {
      b: 8,
      id: 'proceso',
      t: 'groups',
      a: 'modo',
      q: '¿Cómo sería tu **proceso ideal**?',
      h: 'Elige una opción en cada fila.',
      g: [
        ['modo', 'Modalidad', ['👥 En grupo', '🤝 1 a 1', '🧩 A mi ritmo']],
        ['tiempo', 'Tiempo por semana', ['1 hora', '2 a 3 horas', 'Más de 3']],
        ['duracion', 'Duración', ['1 mes', '3 meses', '6 meses']],
      ],
    },
    {
      b: 9,
      id: 'impidio',
      t: 'multi',
      two: 1,
      a: 'elefante',
      q: '¿Qué te **impidió** trabajar esto hasta ahora?',
      h: 'Puedes marcar varias.',
      o: ['⏳ El tiempo', '💵 El dinero', '🧭 No encontré el método', '📌 No era prioridad'],
    },
    {
      b: 9,
      id: 'conociste',
      t: 'one',
      a: 'conociste',
      q: '¿Cómo **conociste** a Claudio?',
      o: [
        '📱 Redes sociales',
        '🗣️ Me lo recomendaron',
        '🎤 En un evento o charla',
        '⛪ Por mi iglesia o comunidad',
        '✨ Otro',
      ],
    },
    {
      b: 9,
      id: 'charla',
      t: 'one',
      a: 'charla',
      q: '¿Quieres una **charla breve** con Claudio para recibir tu balance?',
      o: ['🙌 ¡Sí, me encantaría!', 'Por ahora no'],
    },
  ];
  const DATA = [
    ['nombre', '¿Cómo te llamas?', 'text', 'Nombre y apellido', 'name'],
    ['whatsapp', 'Tu WhatsApp', 'tel', '+54 9 11 1234 5678', 'tel'],
    ['email', 'Tu email', 'email', 'tu@email.com', 'email'],
    ['ciudad', 'País y ciudad', 'text', 'Ej.: Bogotá, Colombia', 'address-level2'],
  ];
  const ot = (o) => (typeof o === 'string' ? o : o.t);
  const BC = {
    Instagram: 'linear-gradient(45deg,#feda75,#d62976,#4f5bd5)',
    TikTok: 'linear-gradient(135deg,#25f4ee,#000 50%,#fe2c55)',
    YouTube: '#ff0000',
    Facebook: '#1877f2',
    WhatsApp: '#25d366',
    LinkedIn: '#0a66c2',
  };
  const bd = (t) => (BC[t] ? `<i class="bd" style="background:${BC[t]}"></i>` : '');

  function buildS() {
    const S = [{ key: 'intro' }, { key: 'data' }];
    Q.forEach((q) => {
      if (q.id === 'probaste') S.push({ key: 'mile:ok', k: 'mile', m: 'ok' });
      if (q.id === 'f_ingreso') S.push({ key: 'perm', k: 'perm' });
      if (q.b === 8 && st.a.permiso !== 'si') return;
      if (q.id === 'impidio') S.push({ key: 'mile:cumbre', k: 'mile', m: 'cumbre' });
      S.push({ key: 'q:' + q.id, k: 'q', q });
    });
    S.push({ key: 'end' });
    S.forEach((s) => {
      if (!s.k) s.k = s.key;
    });
    return S;
  }
  const AQ = () => Q.filter((q) => q.b !== 8 || st.a.permiso !== 'no');

  const KEY = 'psm-balance-2026-v3';
  let st = { k: 'intro', a: {}, sent: 0 };
  try {
    const r = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (r && r.a && r.k) st = r;
  } catch (e) {}
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch (e) {}
  };
  window.claude?.hot?.snapshot?.(() => st);

  const app = document.getElementById('app'),
    nav = document.getElementById('nav'),
    nx = document.getElementById('nx'),
    bk = document.getElementById('bk'),
    top = document.getElementById('top');
  document.getElementById('lg').src = LOGO;
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const hl = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
  const filled = (v) => v != null && String(v).trim() !== '';
  function valid(q) {
    const v = st.a[q.id];
    if (q.opt) return true;
    if (q.t === 'multi') return Array.isArray(v) && v.length > 0;
    if (q.t === 'fields') return !!v && q.f.some((f) => filled(v[f[0]]));
    if (q.t === 'groups') return !!v && q.g.every((g) => filled(v[g[0]]));
    return filled(v);
  }
  const done = () => AQ().filter(valid).length;
  const first = () => esc((st.a.nombre || '').trim().split(/\s+/)[0] || '');
  const ph = (c) =>
    FOTO
      ? `<div class="${c}" style="background-image:url('${FOTO}')"></div>`
      : `<div class="${c}" style="background-image:url('${LOGO}');background-size:60%;background-repeat:no-repeat"></div>`;
  const bar = document.getElementById('bar');
  bar.insertAdjacentHTML('beforeend', '<em></em><em></em><b>🏁</b>');

  function setProg() {
    const A = AQ(),
      N = A.length,
      d = done(),
      p = Math.round((d / N) * 100),
      left = Math.max(1, Math.round(((N - d) * 11) / 60));
    bar.querySelector('i').style.width = p + '%';
    ['probaste', 'impidio'].forEach((id, j) => {
      const i = A.findIndex((q) => q.id === id),
        e = bar.querySelectorAll('em')[j];
      e.style.left = (i / N) * 100 + '%';
      e.classList.toggle('on', d >= i);
    });
    document.getElementById('meta').innerHTML =
      `${p}%<small>${d >= N ? '¡Listo!' : '⏱ quedan ~' + left + ' min'}</small>`;
  }
  const vd = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''),
    whatsapp: (v) => (v || '').replace(/\D/g, '').length >= 8,
    nombre: (v) => (v || '').trim().length > 1,
    ciudad: (v) => (v || '').trim().length > 1,
  };
  const dataOk = () => DATA.every((d) => vd[d[0]](st.a[d[0]]));

  function optsHTML(q) {
    const v = st.a[q.id],
      arr = Array.isArray(v) ? v : [],
      det = st.a[q.id + '__d'] || {},
      chs = st.a[q.id + '__c'] || {},
      m = q.t === 'multi';
    return `<div class="opts ${q.two ? 'two' : ''}" role="group">${q.o
      .map((o, i) => {
        const t = ot(o),
          on = m ? arr.includes(t) : v === t,
          sel = chs[i] || [];
        return (
          `<button class="opt ${m ? 'multi' : ''}" data-i="${i}" aria-pressed="${on}"><span class="k">${m ? '✓' : ''}</span><span>${bd(t)}${esc(t)}</span></button>` +
          (on && o.c
            ? `<div class="csel">${o.c.map((c, j) => `<button class="chip" data-ci="${i}" data-c="${j}" aria-pressed="${sel.includes(c)}">${bd(c)}${esc(c)}</button>`).join('')}</div>`
            : '') +
          (on && o.x
            ? `<input class="f det" data-d="${i}" placeholder="${esc(o.x)}" value="${esc(det[i] || '')}">`
            : '')
        );
      })
      .join('')}</div>`;
  }

  function render(keep) {
    const S = buildS();
    let idx = S.findIndex((s) => s.key === st.k);
    if (idx < 0) {
      idx = 0;
      st.k = 'intro';
    }
    const sc = S[idx];
    save();
    setProg();
    const A = AQ(),
      N = A.length;
    top.classList.toggle('hide', ['intro', 'end', 'data'].includes(sc.k));
    nav.classList.toggle('off', ['intro', 'end'].includes(sc.k));
    bk.style.visibility = idx > 0 ? 'visible' : 'hidden';
    const selX =
      sc.k === 'q' && sc.q.t === 'one' && (sc.q.o.find((o) => ot(o) === st.a[sc.q.id]) || {}).x;
    const auto =
      sc.k === 'perm' || (sc.k === 'q' && (sc.q.t === 'one' || sc.q.t === 'sc') && !selX);
    nx.style.display = auto ? 'none' : '';
    let h = '';
    if (sc.k === 'intro') {
      const dots = Array.from(
        { length: 18 },
        (_, i) =>
          `<i style="left:${(i * 53) % 100}%;top:${(i * 37) % 90}%;animation-delay:${(i * 0.37) % 3}s"></i>`,
      ).join('');
      h = `<section class="screen hero"><div class="spark">${dots}</div>
  <div class="yrs"><span class="a">2026</span><span class="ar">→</span><span class="b">2027</span></div>
  <h1>Balance de <span>Liderazgo</span> 2026</h1>
  <p class="lead">Cierra tu año como líder y descubre en qué área tienes que crecer para que tu 2027 sea distinto.</p>
  <div class="facts"><div><b>⏱ 9'</b><small>minutos</small></div><div><b>5</b><small>áreas de tu liderazgo</small></div><div><b>1 a 1</b><small>devolución personal</small></div></div>
  <div class="gift"><span>🎁</span><div><b>Te llevas:</b> tu tarjeta de cierre 2026 al terminar y, en 48 horas, tu balance personal por WhatsApp: cómo te veo como líder, tu punto fuerte, tu área para crecer y qué hacer en 2027.</div></div>
  <button class="btn go start" id="go0">${done() ? 'Continuar mi balance' : 'Comenzar mi balance'}</button>
  <div class="who">${ph('av')}<span>Lo revisa personalmente<br><b>Claudio Español</b> · Coach de líderes</span></div></section>`;
    } else if (sc.k === 'data') {
      h = `<section class="screen dat">${art('datos')}<h2>Antes de empezar, <mark>¿a dónde te envío tu balance?</mark></h2><p>Solo te pido esto una vez.</p>
  ${DATA.map((d) => `<div class="fld"><label class="l" for="d_${d[0]}">${d[1]}</label><input class="f" id="d_${d[0]}" data-k="${d[0]}" type="${d[2]}" ${d[2] === 'tel' ? 'inputmode="tel"' : ''} autocomplete="${d[4]}" placeholder="${esc(d[3])}" value="${esc(st.a[d[0]] || '')}"></div>`).join('')}
  <div class="lock">🔒 Tus datos son confidenciales y no se comparten con nadie.</div><div class="err" id="er"></div></section>`;
      nx.textContent = 'Empezar mi balance';
      nx.disabled = false;
    } else if (sc.k === 'perm') {
      const nm = first();
      h = `<section class="screen perm">${art('regalo')}<h2>${nm ? nm + ', ¿te' : '¿Te'} gustaría que te <mark>ayude como coach</mark>?</h2>
  <p>Si me permites hacerte <b>5 preguntas más</b>, además de tu balance te preparo una <b>propuesta a tu medida para que tu 2027 sea distinto</b>. Te la envío en 48 horas.</p>
  <button class="btn go" data-p="si">🙌 Sí, quiero mi propuesta</button><button class="btn alt" data-p="no">Por ahora, solo mi balance</button></section>`;
    } else if (sc.k === 'mile') {
      const nm = first(),
        A2 = AQ(),
        left = A2.length - A2.findIndex((q) => q.id === 'impidio');
      h =
        sc.m === 'ok'
          ? `<section class="screen mile">${art('ok')}<div class="big">¡Vamos${nm ? ', ' + nm : ''}!</div><h2>Ya hiciste la <mark>mitad</mark> 👊</h2><p>El 90% de los líderes abandona antes de llegar acá. Tú no. Eso ya dice mucho de cómo vas a vivir tu 2027.</p><div class="chips"><span class="ok">✓ Tú como líder</span><span class="ok">✓ Tu balance</span><span class="ok">✓ Tu año</span><span class="ok">✓ Tu día</span><span>Lo que probaste</span><span>Tu 2027</span><span>Tus ingresos</span><span>Tu cierre</span></div></section>`
          : `<section class="screen mile">${art('cumbre')}<div class="big">¡Ya casi${nm ? ', ' + nm : ''}!</div><h2>Solo te faltan <mark>${left} preguntas</mark> para cerrar tu 2026 🔥</h2><p>Ya hiciste la parte más profunda. Un último empujón y llegas a la cima.</p></section>`;
      nx.textContent = sc.m === 'ok' ? '¡Seguimos!' : 'Llegar a la cima';
      nx.disabled = false;
    } else if (sc.k === 'q') {
      const q = sc.q,
        n = A.indexOf(q) + 1,
        pi = A.indexOf(q),
        firstOfB = !pi || A[pi - 1].b !== q.b,
        v = st.a[q.id];
      const tag = q.p ? `${q.p} · ${n} de ${N}` : `Pregunta ${n} de ${N}`;
      let qt = q.q;
      if (q.id === 'anios' && st.a.personas === 'Solo a mí (me lidero a mí mismo)')
        qt = '¿Hace **cuánto tiempo** que trabajas por tu cuenta?';
      if (q.id === 'charla' && st.a.permiso === 'si')
        qt = '¿Quieres una **charla breve** con Claudio para recibir tu balance y tu propuesta?';
      let body = '';
      if (q.t === 'sc') {
        body = `<div class="scale" role="group">${SCE.map((e, i) => `<button class="opt" data-v="${i + 1}" aria-pressed="${v == i + 1}" aria-label="${i + 1}"><span class="e">${e}</span><span class="n">${i + 1}</span></button>`).join('')}</div><div class="ends"><span>Nada que ver conmigo</span><span>Totalmente yo</span></div>`;
      } else if (q.t === 'one' || q.t === 'multi') {
        body = optsHTML(q);
      } else if (q.t === 'fields') {
        const o = v || {};
        body = q.f
          .map(
            (f) =>
              `<div class="fld"><label class="l" for="f_${f[0]}">${f[1]}</label><input class="f" id="f_${f[0]}" data-f="${f[0]}" placeholder="${esc(f[2])}" value="${esc(o[f[0]] || '')}"></div>`,
          )
          .join('');
      } else if (q.t === 'groups') {
        const o = v || {};
        body = q.g
          .map(
            (g) =>
              `<div class="grp"><div class="gl">${g[1]}</div><div class="opts three">${g[2].map((x) => `<button class="opt" data-g="${g[0]}" data-v="${esc(x)}" aria-pressed="${o[g[0]] === x}"><span class="k"></span><span>${esc(x)}</span></button>`).join('')}</div></div>`,
          )
          .join('');
      } else if (q.t === 'long') {
        body = `<textarea class="f" id="in" placeholder="${esc(q.ph || '')}">${esc(v || '')}</textarea>`;
      } else {
        body = `<input class="f" id="in" type="text" autocomplete="off" placeholder="${esc(q.ph || '')}" value="${esc(v || '')}">`;
      }
      const long =
        (q.o && q.o.length > 4 && !q.two) ||
        q.t === 'fields' ||
        q.t === 'groups' ||
        (q.o && q.o.length > 6);
      const help = q.h || (q.t === 'sc' ? 'Del 1 al 5, ¿cuánto te representa?' : '');
      h = `<section class="screen">${firstOfB ? `<div class="blk"><b>${q.b + 1}/${B.length}</b><span><strong>${B[q.b][0]}.</strong> ${B[q.b][1]}</span></div>` : ''}<span class="tag">${tag}</span>${long ? `<div class="qh"><h2 class="q">${hl(qt)}</h2>${artS(q.a)}</div>` : `<h2 class="q">${hl(qt)}</h2>`}${help ? `<p class="help">${help}</p>` : ''}${body}<div class="err" id="er"></div>${q.opt ? '<button class="skip" id="sk">Prefiero saltearla</button>' : ''}${long ? '' : art(q.a)}</section>`;
      nx.textContent = n === N ? 'Cerrar mi 2026 🎉' : 'Continuar';
    } else {
      const nm = first() || 'líder',
        yes = (st.a.charla || '').includes('Sí'),
        pr = st.a.permiso === 'si';
      const cut = (s, n) => {
        s = String(s || '').trim();
        return esc(s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);
      };
      const d = st.a.distinto || {},
        meta =
          ['laboral', 'personal', 'relaciones', 'estudio', 'otra'].map((k) => d[k]).find(filled) ||
          '';
      h = `<section class="screen end"><div class="end-l"><div class="badge">✦ BALANCE COMPLETADO ✦</div>
  <h2>¡Lo lograste, ${nm}!<br><span>Cerraste tu 2026 como líder.</span></h2>
  <p class="sub">Pocos se animan a mirar su año con esta honestidad. Tú lo hiciste. Esta es tu tarjeta de cierre:</p>
  <div class="ticket"><div class="hd"><img src="${LOGO}" alt=""><small>CIERRE 2026 → 2027</small></div>
   <h3>${esc((st.a.nombre || '').trim() || 'Líder')}</h3>
   <div class="it"><small>🏆 MI LOGRO 2026</small><p>${cut(st.a.logro, 110)}</p></div>
   <div class="it"><small>🎯 EN 2027 VA A SER DISTINTO</small><p>${cut(meta, 110)}</p></div>
   <div class="sg"><span>Firmado: yo, líder 2027</span><b>Puedes Ser Más</b></div></div>
  <button class="btn dl" id="dl">⬇️ Descargar mi tarjeta</button><p class="hint">Guárdala: es tu compromiso para el año que viene.</p></div><div class="end-r">
  <div class="letter">${ph('ph')}<div><p>¡Felicitaciones, ${nm}! Voy a leer tus respuestas personalmente, una por una. <b>A la brevedad te escribo por WhatsApp</b> con tu balance: cómo te veo como líder, tu punto fuerte, tu área para crecer y qué hacer en 2027${pr ? ', junto con tu propuesta a medida' : ''}.</p><p class="sig">Claudio Español<small>Coach de líderes · Puedes Ser Más</small></p></div></div>
  <div class="next"><div><b>1</b><span>Leo tus respuestas, una por una.</span></div><div><b>2</b><span>Te envío tu balance${pr ? ' y tu propuesta' : ''} por WhatsApp en 48 horas.</span></div><div><b>3</b><span>${yes ? 'Coordinamos tu charla breve para comentarlo juntos.' : 'Si quieres, después lo charlamos.'}</span></div></div>
  <p class="verse">"Olvidando lo que queda atrás, me extiendo a lo que está delante." · Filipenses 3:13</p>
  <p class="note" id="nt"></p></div></section>`;
    }
    app.innerHTML = h;
    if (!keep) window.scrollTo(0, 0);
    bind(sc);
  }

  function bind(sc) {
    const g = document.getElementById('go0');
    if (g)
      g.onclick = () => {
        if (done() && dataOk()) {
          const S = buildS(),
            A = AQ(),
            q = A.find((q) => !valid(q));
          st.k = q ? 'q:' + q.id : 'data';
        } else st.k = 'data';
        render();
      };
    if (sc.k === 'end') {
      bindDownload();
      return finish();
    }
    if (sc.k === 'data') {
      app.querySelectorAll('input[data-k]').forEach(
        (i) =>
          (i.oninput = () => {
            st.a[i.dataset.k] = i.value;
            i.classList.remove('bad');
            save();
          }),
      );
      return;
    }
    if (sc.k === 'perm') {
      app.querySelectorAll('[data-p]').forEach(
        (b) =>
          (b.onclick = () => {
            st.a.permiso = b.dataset.p;
            go(1);
          }),
      );
      return;
    }
    if (sc.k !== 'q') return;
    const q = sc.q,
      er = document.getElementById('er');
    const upd = () => {
      nx.disabled = !valid(q);
    };
    const adv = () =>
      setTimeout(() => {
        if (st.k === 'q:' + q.id) next();
      }, 340);
    if (q.t === 'sc')
      app.querySelectorAll('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            st.a[q.id] = +b.dataset.v;
            app.querySelectorAll('.opt').forEach((x) => x.setAttribute('aria-pressed', x === b));
            save();
            setProg();
            adv();
          }),
      );
    if (q.t === 'one' || q.t === 'multi')
      app.querySelectorAll('.opt[data-i]').forEach(
        (b) =>
          (b.onclick = () => {
            const o = q.o[+b.dataset.i],
              t = ot(o);
            if (q.t === 'one') {
              st.a[q.id] = t;
              save();
              setProg();
              if (o.x) {
                const y = window.scrollY;
                render(true);
                window.scrollTo(0, y);
                const inp = app.querySelector(`input[data-d="${b.dataset.i}"]`);
                inp && inp.focus({ preventScroll: true });
                return;
              }
              app.querySelectorAll('.opt').forEach((x) => x.setAttribute('aria-pressed', x === b));
              adv();
              return;
            }
            let a = Array.isArray(st.a[q.id]) ? st.a[q.id].slice() : [];
            if (a.includes(t)) a = a.filter((x) => x !== t);
            else {
              if (q.ex && t === q.ex) a = [];
              else if (q.ex) a = a.filter((x) => x !== q.ex);
              a.push(t);
            }
            st.a[q.id] = a;
            save();
            const y = window.scrollY;
            render(true);
            window.scrollTo(0, y);
            if (o.x && !o.c && a.includes(t)) {
              const inp = app.querySelector(`input[data-d="${b.dataset.i}"]`);
              inp && inp.focus({ preventScroll: true });
            }
          }),
      );
    app.querySelectorAll('.chip').forEach(
      (b) =>
        (b.onclick = () => {
          const i = b.dataset.ci,
            c = q.o[i].c[+b.dataset.c],
            all = st.a[q.id + '__c'] || {};
          let a = all[i] || [];
          a = a.includes(c) ? a.filter((x) => x !== c) : a.concat(c);
          all[i] = a;
          st.a[q.id + '__c'] = all;
          b.setAttribute('aria-pressed', a.includes(c));
          save();
        }),
    );
    app.querySelectorAll('input.det').forEach(
      (i) =>
        (i.oninput = () => {
          const d = st.a[q.id + '__d'] || {};
          d[i.dataset.d] = i.value;
          st.a[q.id + '__d'] = d;
          save();
        }),
    );
    app.querySelectorAll('input[data-f]').forEach(
      (i) =>
        (i.oninput = () => {
          const o = st.a[q.id] || {};
          o[i.dataset.f] = i.value;
          st.a[q.id] = o;
          save();
          setProg();
          upd();
        }),
    );
    app.querySelectorAll('.opt[data-g]').forEach(
      (b) =>
        (b.onclick = () => {
          const o = st.a[q.id] || {};
          o[b.dataset.g] = b.dataset.v.replace(/&amp;/g, '&');
          st.a[q.id] = o;
          app
            .querySelectorAll(`.opt[data-g="${b.dataset.g}"]`)
            .forEach((x) => x.setAttribute('aria-pressed', x === b));
          save();
          setProg();
          upd();
        }),
    );
    const inp = document.getElementById('in');
    if (inp) {
      inp.oninput = () => {
        st.a[q.id] = inp.value;
        er.textContent = '';
        save();
        setProg();
        upd();
      };
      if (q.t !== 'long')
        inp.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            next();
          }
        };
    }
    const sk = document.getElementById('sk');
    if (sk)
      sk.onclick = () => {
        st.a[q.id] = '(no respondió)';
        go(1);
      };
    upd();
  }
  function next() {
    const S = buildS(),
      sc = S.find((s) => s.key === st.k);
    if (sc.k === 'data') {
      let bad = null;
      DATA.forEach((d) => {
        const ok = vd[d[0]](st.a[d[0]]);
        const el = document.getElementById('d_' + d[0]);
        el.classList.toggle('bad', !ok);
        if (!ok && !bad) bad = d[0];
      });
      if (bad) {
        document.getElementById('er').textContent =
          bad === 'email'
            ? 'Revisa que el email esté bien escrito.'
            : bad === 'whatsapp'
              ? 'Escribe tu WhatsApp con código de país.'
              : 'Completa tus datos para empezar.';
        document.getElementById('d_' + bad).focus();
        return;
      }
    }
    if (sc.k === 'q' && !valid(sc.q)) {
      document.getElementById('er').textContent =
        sc.q.t === 'groups' ? 'Elige una opción en cada fila.' : 'Responde para seguir.';
      return;
    }
    go(1);
  }
  function go(d) {
    const S = buildS();
    let i = S.findIndex((s) => s.key === st.k);
    i = Math.min(S.length - 1, Math.max(0, i + d));
    st.k = S[i].key;
    render();
  }
  nx.onclick = next;
  bk.onclick = () => go(-1);

  function confetti(n, delay) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.className = 'conf';
      c.innerHTML = Array.from(
        { length: n },
        (_, i) =>
          `<i style="left:${Math.random() * 100}%;background:${['#d4ad5b', '#e3202d', '#f1d48f', '#ffffff'][i % 4]};animation-delay:${Math.random() * 1.2}s;animation-duration:${2.6 + Math.random() * 1.6}s"></i>`,
      ).join('');
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 6000);
    }, delay);
  }
  function rowData() {
    const row = {
      fecha: new Date().toLocaleString('es-AR'),
      permiso_propuesta: st.a.permiso === 'si' ? 'Sí' : 'No',
    };
    DATA.forEach((d) => (row[d[0]] = st.a[d[0]] || ''));
    Q.forEach((q) => {
      const v = st.a[q.id];
      if (q.t === 'groups') {
        q.g.forEach((g) => (row[g[0]] = (v || {})[g[0]] || ''));
        return;
      }
      if (q.t === 'fields') {
        const o = v || {};
        row[q.id] = q.f
          .filter((f) => filled(o[f[0]]))
          .map((f) => f[1].replace(/^\S+\s/, '') + ': ' + o[f[0]].trim())
          .join(' | ');
        return;
      }
      if (q.t === 'multi') {
        const d = st.a[q.id + '__d'] || {},
          cc = st.a[q.id + '__c'] || {};
        row[q.id] = (v || [])
          .map((t) => {
            const i = q.o.findIndex((o) => ot(o) === t),
              x = [(cc[i] || []).join(', '), filled(d[i]) ? d[i].trim() : '']
                .filter(Boolean)
                .join('; ');
            return x ? t + ' (' + x + ')' : t;
          })
          .join(', ');
        return;
      }
      if (q.t === 'one' && q.o) {
        const i = q.o.findIndex((o) => ot(o) === v),
          d = (st.a[q.id + '__d'] || {})[i];
        row[q.id] = filled(d) ? v + ' (' + d.trim() + ')' : (v ?? '');
        return;
      }
      row[q.id] = v ?? '';
    });
    return row;
  }
  /* Download the closing card as a PNG (not in the original, which asked for a screenshot). */
  function bindDownload() {
    const b = document.getElementById('dl');
    if (!b) return;
    const label = b.textContent;
    b.onclick = async () => {
      const card = app.querySelector('.ticket');
      if (!card) return;
      b.disabled = true;
      b.textContent = 'Generando tu tarjeta…';
      try {
        const { toBlob } = await import('html-to-image');
        const blob = await Promise.race([
          toBlob(card, { pixelRatio: 3, backgroundColor: '#0b0b0d' }),
          new Promise((r) => setTimeout(() => r(null), 9000)),
        ]);
        if (!blob) throw new Error('capture_failed');
        const slug = (st.a.nombre || '')
          .trim()
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        const name = 'tarjeta-cierre-2026' + (slug ? '-' + slug : '') + '.png';
        const file = new File([blob], name, { type: 'image/png' });
        if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: 'Mi cierre 2026' });
          } catch (e) {
            if (e.name !== 'AbortError') throw e;
          }
        } else {
          const url = URL.createObjectURL(blob),
            a = document.createElement('a');
          a.href = url;
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
        b.textContent = '✓ Tarjeta guardada';
        setTimeout(() => {
          b.textContent = label;
          b.disabled = false;
        }, 2500);
      } catch (e) {
        b.disabled = false;
        b.textContent = label;
        const nt = document.getElementById('nt');
        if (nt)
          nt.textContent = 'No pudimos generar la imagen. Hazle captura de pantalla a tu tarjeta.';
      }
    };
  }
  function finish() {
    confetti(70, 0);
    confetti(50, 1400);
    const nt = document.getElementById('nt');
    if (st.sent) {
      nt.textContent = '✓ Tus respuestas ya fueron enviadas.';
      return;
    }
    const row = rowData();
    const ok = () => {
      st.sent = 1;
      save();
      nt.textContent = '✓ Tus respuestas fueron enviadas.';
    };
    const fail = () => {
      nt.textContent =
        'No pudimos enviar tus respuestas. Revisa tu conexión y recarga la página: quedaron guardadas.';
    };
    if (window.google?.script?.run) {
      google.script.run.withSuccessHandler(ok).withFailureHandler(fail).guardar(row);
      return;
    }
    if (!SHEET_URL) {
      nt.textContent = 'Modo prueba: las respuestas todavía no se envían a la planilla.';
      return;
    }
    fetch(SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(row),
    })
      .then(ok)
      .catch(fail);
  }
  window.__row = rowData;
  window.claude?.hot?.ready
    ? window.claude.hot.ready((d) => {
        if (d && d.a && d.k) st = d;
        render();
      })
    : render();
}
