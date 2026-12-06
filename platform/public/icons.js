// Object pictures for the floor plans. Each icon draws in a 64x64 box with two
// colours from the module (main, accent) and a dark outline, so the same library
// gives every tower its own look. Add icons here; modules refer to them by name.

const K = "#1d1a17"; // outline
const S = `stroke="${K}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
const shade = "rgba(0,0,0,.18)";

export const ICONS = {
  umbrella: (a, b) => `<path d="M8 30 Q32 2 56 30 Q50 25 44 30 Q38 25 32 30 Q26 25 20 30 Q14 25 8 30Z" fill="${a}" ${S}/>
    <path d="M32 30 V52 Q32 58 26 58 Q21 58 21 53" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>
    <path d="M32 30 V52 Q32 58 26 58 Q21 58 21 53" fill="none" ${S} stroke-width="1.4"/>`,
  "umbrella-closed": (a, b) => `<path d="M32 6 L39 40 L25 40Z" fill="${a}" ${S}/><path d="M28 14 L36 34" stroke="${shade}" stroke-width="3"/>
    <path d="M32 40 V54 Q32 59 27 59 Q23 59 23 55" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
  doorbell: (a, b) => `<rect x="18" y="10" width="28" height="44" rx="6" fill="${b}" ${S}/><circle cx="32" cy="38" r="9" fill="${a}" ${S}/>
    <rect x="25" y="17" width="14" height="8" rx="2" fill="#fff" ${S}/><path d="M50 22 q5 6 0 12 M54 18 q8 10 0 20" fill="none" ${S}/>`,
  mirror: (a, b) => `<ellipse cx="32" cy="28" rx="17" ry="22" fill="${b}" ${S}/><ellipse cx="32" cy="28" rx="12" ry="17" fill="#cfe8f5" ${S}/>
    <path d="M25 18 L30 13 M24 26 L35 15" stroke="#fff" stroke-width="2.5"/><path d="M26 50 L22 60 M38 50 L42 60" ${S}/><rect x="20" y="58" width="24" height="3" fill="${a}" ${S}/>`,
  clock: (a, b) => `<rect x="20" y="4" width="24" height="56" rx="4" fill="${a}" ${S}/><circle cx="32" cy="18" r="9" fill="#fff" ${S}/>
    <path d="M32 18 V12 M32 18 L36 20" ${S}/><path d="M32 30 V46" ${S}/><circle cx="32" cy="48" r="5" fill="${b}" ${S}/>`,
  lamp: (a, b) => `<path d="M20 8 H44 L50 28 H14Z" fill="${a}" ${S}/><path d="M32 28 V52" stroke="${b}" stroke-width="4"/><path d="M32 28 V52" ${S} stroke-width="1"/>
    <ellipse cx="32" cy="56" rx="13" ry="4" fill="${b}" ${S}/><path d="M24 32 l-4 8 M40 32 l4 8" stroke="#ffd34d" stroke-width="2.5"/>`,
  plant: (a, b) => `<path d="M32 40 C18 34 14 20 18 10 C28 14 32 26 32 40Z M32 40 C46 34 50 20 46 10 C36 14 32 26 32 40Z M32 40 C30 28 32 14 32 4 C34 14 34 28 32 40Z" fill="${a}" ${S}/>
    <path d="M20 40 H44 L40 60 H24Z" fill="${b}" ${S}/>`,
  sofa: (a, b) => `<rect x="8" y="22" width="48" height="20" rx="6" fill="${a}" ${S}/><rect x="4" y="30" width="12" height="20" rx="4" fill="${a}" ${S}/>
    <rect x="48" y="30" width="12" height="20" rx="4" fill="${a}" ${S}/><rect x="14" y="36" width="36" height="12" rx="3" fill="${b}" ${S}/><path d="M10 50 V56 M54 50 V56" ${S}/>`,
  bed: (a, b) => `<rect x="6" y="20" width="10" height="36" fill="${b}" ${S}/><rect x="14" y="34" width="44" height="14" fill="${a}" ${S}/>
    <rect x="16" y="26" width="14" height="9" rx="3" fill="#fff" ${S}/><path d="M14 48 V56 M58 48 V56" ${S}/>`,
  bathtub: (a, b) => `<path d="M6 30 H58 V38 Q58 52 44 52 H20 Q6 52 6 38Z" fill="${a}" ${S}/><path d="M12 30 V12 Q12 6 18 6 Q24 6 24 12" fill="none" ${S}/>
    <path d="M18 52 l-3 7 M46 52 l3 7" ${S}/><circle cx="40" cy="24" r="3" fill="${b}" ${S}/><circle cx="47" cy="20" r="2" fill="${b}" ${S}/>`,
  sink: (a, b) => `<path d="M8 28 H56 L50 44 H14Z" fill="${a}" ${S}/><path d="M32 28 V14 H42 V18" fill="none" stroke="${b}" stroke-width="4"/>
    <rect x="28" y="44" width="8" height="16" fill="${b}" ${S}/>`,
  fridge: (a, b) => `<rect x="16" y="4" width="32" height="56" rx="4" fill="${a}" ${S}/><path d="M16 24 H48" ${S}/>
    <path d="M42 10 V18 M42 30 V42" stroke="${b}" stroke-width="3.5" stroke-linecap="round"/>`,
  stove: (a, b) => `<rect x="10" y="18" width="44" height="40" rx="3" fill="${a}" ${S}/><rect x="16" y="32" width="32" height="20" rx="2" fill="#2b2b2b" ${S}/>
    <circle cx="22" cy="24" r="3" fill="${b}" ${S}/><circle cx="32" cy="24" r="3" fill="${b}" ${S}/><circle cx="42" cy="24" r="3" fill="${b}" ${S}/>
    <path d="M24 12 q3 -4 0 -8 M32 12 q3 -4 0 -8 M40 12 q3 -4 0 -8" fill="none" stroke="#e85d04" stroke-width="2"/>`,
  kettle: (a, b) => `<path d="M16 54 Q12 30 32 26 Q52 30 48 54Z" fill="${a}" ${S}/><path d="M48 36 Q60 34 58 22 L52 28" fill="none" ${S}/>
    <path d="M22 26 Q32 12 42 26" fill="none" stroke="${b}" stroke-width="4"/><path d="M58 18 q3 -4 0 -8" fill="none" stroke="#9fb4c7" stroke-width="2"/>`,
  table: (a, b) => `<rect x="6" y="22" width="52" height="8" rx="2" fill="${a}" ${S}/><path d="M12 30 V56 M52 30 V56" stroke="${b}" stroke-width="4"/>
    <path d="M12 30 V56 M52 30 V56" ${S} stroke-width="1"/>`,
  chair: (a, b) => `<rect x="18" y="6" width="28" height="28" rx="3" fill="${a}" ${S}/><rect x="14" y="34" width="36" height="8" fill="${b}" ${S}/>
    <path d="M18 42 V58 M46 42 V58" ${S}/>`,
  bookshelf: (a, b) => `<rect x="10" y="4" width="44" height="56" fill="${b}" ${S}/><path d="M10 22 H54 M10 40 H54" ${S}/>
    ${[14, 19, 24, 30, 36, 41, 47].map((x, i) => `<rect x="${x}" y="${i % 2 ? 9 : 11}" width="4" height="${i % 2 ? 13 : 11}" fill="${i % 3 ? a : "#fff"}" ${S} stroke-width="1"/>`).join("")}
    ${[14, 20, 27, 33, 40, 46].map((x, i) => `<rect x="${x}" y="${i % 2 ? 27 : 29}" width="5" height="${i % 2 ? 13 : 11}" fill="${i % 2 ? a : "#e9c46a"}" ${S} stroke-width="1"/>`).join("")}`,
  painting: (a, b) => `<rect x="6" y="10" width="52" height="40" fill="${b}" ${S}/><rect x="12" y="16" width="40" height="28" fill="#bfe3f0" ${S}/>
    <path d="M12 44 L26 28 L36 38 L42 32 L52 44Z" fill="${a}"/><circle cx="44" cy="22" r="4" fill="#ffd34d"/>`,
  tv: (a, b) => `<rect x="6" y="12" width="52" height="34" rx="3" fill="${a}" ${S}/><rect x="11" y="17" width="42" height="24" fill="#1f2a3a" ${S}/>
    <path d="M22 54 L32 46 L42 54" fill="none" stroke="${b}" stroke-width="4"/><path d="M16 22 l10 0" stroke="#7fd1ff" stroke-width="2"/>`,
  piano: (a, b) => `<path d="M6 20 H58 V50 H6Z" fill="${a}" ${S}/><rect x="6" y="38" width="52" height="12" fill="#fff" ${S}/>
    ${[12, 18, 30, 36, 42, 52].map((x) => `<rect x="${x}" y="38" width="3.5" height="7" fill="${K}"/>`).join("")}<path d="M10 50 V58 M54 50 V58" ${S}/><rect x="24" y="12" width="16" height="8" fill="${b}" ${S}/>`,
  aquarium: (a, b) => `<rect x="6" y="14" width="52" height="38" rx="3" fill="#a8dadc" ${S}/><path d="M6 24 H58" stroke="#fff" stroke-width="2"/>
    <path d="M22 36 q6 -6 12 0 q-6 6 -12 0Z M34 36 l5 -4 v8Z" fill="${a}" ${S} stroke-width="1.4"/><path d="M14 52 q2 -10 0 -16 M48 52 q-3 -9 0 -14" stroke="${b}" stroke-width="3" fill="none"/>
    <rect x="10" y="52" width="44" height="6" fill="${b}" ${S}/>`,
  wardrobe: (a, b) => `<rect x="12" y="4" width="40" height="54" fill="${a}" ${S}/><path d="M32 4 V58" ${S}/>
    <circle cx="28" cy="32" r="2" fill="${b}" ${S}/><circle cx="36" cy="32" r="2" fill="${b}" ${S}/><path d="M14 58 V62 M50 58 V62" ${S}/>`,
  rug: (a, b) => `<rect x="6" y="18" width="52" height="28" rx="2" fill="${a}" ${S}/><rect x="13" y="24" width="38" height="16" fill="none" stroke="${b}" stroke-width="3"/>
    <path d="M6 22 h-3 M6 28 h-3 M6 34 h-3 M6 40 h-3 M58 22 h3 M58 28 h3 M58 34 h3 M58 40 h3" ${S}/>`,
  mailbox: (a, b) => `<path d="M12 22 Q12 10 26 10 H44 Q54 10 54 22 V38 H12Z" fill="${a}" ${S}/><rect x="30" y="38" width="6" height="22" fill="${b}" ${S}/>
    <path d="M44 16 V6 H52 V11 H44" fill="#e63946" ${S}/><rect x="16" y="22" width="22" height="4" rx="2" fill="${K}"/>`,
  safe: (a, b) => `<rect x="10" y="8" width="44" height="48" rx="3" fill="${a}" ${S}/><circle cx="34" cy="32" r="10" fill="${b}" ${S}/>
    <path d="M34 22 V26 M34 38 V42 M24 32 H28 M40 32 H44" ${S}/><rect x="14" y="24" width="4" height="16" rx="1" fill="${K}"/>`,
  ladder: (a, b) => `<path d="M20 4 L14 60 M44 4 L50 60" stroke="${a}" stroke-width="5"/><path d="M20 4 L14 60 M44 4 L50 60" ${S} stroke-width="1"/>
    ${[14, 26, 38, 50].map((y) => `<path d="M${19 - y / 12} ${y} H${45 + y / 12}" stroke="${b}" stroke-width="4"/>`).join("")}`,
  guitar: (a, b) => `<path d="M42 6 L50 14 L38 26" fill="none" stroke="${b}" stroke-width="5"/><circle cx="26" cy="40" r="14" fill="${a}" ${S}/>
    <circle cx="34" cy="30" r="9" fill="${a}" ${S}/><circle cx="27" cy="39" r="4" fill="${K}"/><path d="M20 46 L44 20" stroke="#fff" stroke-width="1"/>`,
  globe: (a, b) => `<circle cx="32" cy="28" r="20" fill="#8ecae6" ${S}/><path d="M22 18 q8 4 4 12 q-6 4 -2 10 M40 14 q-4 8 4 10 q6 2 4 10" fill="${a}" stroke="${a}" stroke-width="5"/>
    <path d="M12 28 A20 20 0 0 0 52 28" fill="none" stroke="${b}" stroke-width="3"/><path d="M32 48 V56 M22 58 H42" stroke="${b}" stroke-width="4"/>`,
  candle: (a, b) => `<rect x="24" y="22" width="16" height="32" fill="${a}" ${S}/><path d="M32 22 V16" ${S}/><path d="M32 4 Q38 12 32 16 Q26 12 32 4Z" fill="#ffb703" ${S} stroke-width="1.4"/>
    <ellipse cx="32" cy="56" rx="16" ry="4" fill="${b}" ${S}/>`,
  telescope: (a, b) => `<path d="M10 30 L46 12 L52 24 L16 42Z" fill="${a}" ${S}/><path d="M46 12 L56 8 L60 18 L52 24" fill="${b}" ${S}/>
    <path d="M32 34 L22 60 M32 34 L42 60 M32 34 V60" ${S}/>`,
  typewriter: (a, b) => `<path d="M10 30 H54 L58 54 H6Z" fill="${a}" ${S}/><rect x="16" y="10" width="32" height="20" fill="#fff" ${S}/>
    ${[14, 22, 30, 38, 46].map((x) => `<circle cx="${x + 2}" cy="40" r="2.5" fill="${b}" ${S} stroke-width="1"/><circle cx="${x + 4}" cy="48" r="2.5" fill="${b}" ${S} stroke-width="1"/>`).join("")}`,
  radio: (a, b) => `<rect x="6" y="18" width="52" height="36" rx="5" fill="${a}" ${S}/><circle cx="22" cy="36" r="10" fill="${b}" ${S}/>
    <path d="M18 32 h8 M18 36 h8 M18 40 h8" stroke="${K}" stroke-width="1.5"/><rect x="38" y="26" width="14" height="6" fill="#fff" ${S}/><circle cx="45" cy="44" r="4" fill="#fff" ${S}/><path d="M14 18 L40 4" ${S}/>`,
  vase: (a, b) => `<path d="M24 8 H40 L38 16 Q52 28 44 50 Q40 58 32 58 Q24 58 20 50 Q12 28 26 16Z" fill="${a}" ${S}/><path d="M18 34 H46" stroke="${b}" stroke-width="4"/>`,
  coatrack: (a, b) => `<path d="M32 8 V56" stroke="${b}" stroke-width="4"/><path d="M32 14 L20 8 M32 14 L44 8 M32 22 L22 18 M32 22 L42 18" ${S}/>
    <path d="M22 18 Q14 30 20 44 H30 V22Z" fill="${a}" ${S}/><path d="M20 58 H44" ${S} stroke-width="3"/>`,
  hourglass: (a, b) => `<rect x="14" y="4" width="36" height="6" fill="${b}" ${S}/><rect x="14" y="54" width="36" height="6" fill="${b}" ${S}/>
    <path d="M18 10 H46 Q46 24 32 32 Q46 40 46 54 H18 Q18 40 32 32 Q18 24 18 10Z" fill="#e8f1f7" ${S}/><path d="M24 50 H40 L32 40Z M28 18 H36 L32 24Z" fill="${a}"/>`,
  chest: (a, b) => `<path d="M8 28 Q8 12 32 12 Q56 12 56 28Z" fill="${a}" ${S}/><rect x="8" y="28" width="48" height="26" fill="${a}" ${S}/>
    <path d="M8 28 H56 M20 12 V54 M44 12 V54" stroke="${b}" stroke-width="3"/><rect x="28" y="24" width="8" height="10" fill="${b}" ${S}/>`,
  key: (a, b) => `<circle cx="18" cy="32" r="12" fill="${a}" ${S}/><circle cx="18" cy="32" r="5" fill="#fff" ${S}/><path d="M30 32 H58 M50 32 V40 M56 32 V42" stroke="${b}" stroke-width="5"/>`,
  birdcage: (a, b) => `<path d="M14 54 V28 Q14 8 32 8 Q50 8 50 28 V54Z" fill="none" ${S}/>${[20, 26, 32, 38, 44].map((x) => `<path d="M${x} 12 V54" stroke="${b}" stroke-width="1.6"/>`).join("")}
    <path d="M26 38 q6 -8 12 0 q-6 6 -12 0Z" fill="${a}" ${S}/><rect x="10" y="54" width="44" height="5" fill="${b}" ${S}/><circle cx="32" cy="6" r="3" fill="none" ${S}/>`,
  barrel: (a, b) => `<path d="M16 6 H48 Q56 32 48 58 H16 Q8 32 16 6Z" fill="${a}" ${S}/><path d="M12 18 H52 M10 32 H54 M12 46 H52" stroke="${b}" stroke-width="3"/>`,
  crate: (a, b) => `<rect x="8" y="10" width="48" height="44" fill="${a}" ${S}/><path d="M8 10 L56 54 M56 10 L8 54" stroke="${b}" stroke-width="3"/>
    <rect x="8" y="10" width="48" height="44" fill="none" ${S}/><path d="M8 24 H56 M8 40 H56" ${S} stroke-width="1"/>`,
  anchor: (a, b) => `<circle cx="32" cy="10" r="5" fill="none" stroke="${b}" stroke-width="3"/><path d="M32 15 V56 M22 24 H42" stroke="${a}" stroke-width="5"/>
    <path d="M10 40 Q12 56 32 56 Q52 56 54 40" fill="none" stroke="${a}" stroke-width="5"/><path d="M6 44 L10 38 L16 44 M48 44 L54 38 L58 44" ${S}/>`,
  drum: (a, b) => `<ellipse cx="32" cy="20" rx="22" ry="7" fill="#f1e9da" ${S}/><path d="M10 20 V46 Q32 56 54 46 V20" fill="${a}" ${S}/>
    <path d="M10 22 L22 50 L34 24 L46 50 L54 24" fill="none" stroke="${b}" stroke-width="2.5"/><path d="M40 4 L28 18 M52 6 L36 18" stroke="${K}" stroke-width="3"/>`,
  bell: (a, b) => `<path d="M14 48 Q18 40 18 28 Q18 12 32 12 Q46 12 46 28 Q46 40 50 48Z" fill="${a}" ${S}/><circle cx="32" cy="52" r="5" fill="${b}" ${S}/>
    <path d="M32 6 V12" ${S}/><path d="M8 20 q-4 8 0 16 M56 20 q4 8 0 16" fill="none" ${S}/>`,
  jar: (a, b) => `<rect x="20" y="6" width="24" height="8" rx="2" fill="${b}" ${S}/><path d="M18 14 H46 Q52 14 52 22 V52 Q52 58 46 58 H18 Q12 58 12 52 V22 Q12 14 18 14Z" fill="#dff1f0" ${S}/>
    <path d="M14 30 H50 V52 Q50 56 46 56 H18 Q14 56 14 52Z" fill="${a}"/>`,
  toolbox: (a, b) => `<path d="M24 18 V10 H40 V18" fill="none" ${S} stroke-width="3"/><rect x="6" y="18" width="52" height="36" rx="3" fill="${a}" ${S}/>
    <path d="M6 30 H58" ${S}/><rect x="28" y="26" width="8" height="8" fill="${b}" ${S}/>`,
  phone: (a, b) => `<rect x="10" y="30" width="44" height="26" rx="5" fill="${a}" ${S}/><path d="M8 26 Q8 14 20 14 H44 Q56 14 56 26 L48 28 L44 22 H20 L16 28Z" fill="${b}" ${S}/>
    <circle cx="32" cy="43" r="8" fill="#fff" ${S}/><circle cx="32" cy="43" r="2.5" fill="${K}"/>`,
  cake: (a, b) => `<rect x="10" y="40" width="44" height="16" fill="${a}" ${S}/><rect x="14" y="28" width="36" height="12" fill="${b}" ${S}/><rect x="18" y="18" width="28" height="10" fill="${a}" ${S}/>
    <path d="M10 44 q5 4 11 0 q5 4 11 0 q5 4 11 0 q5 4 11 0" fill="none" stroke="#fff" stroke-width="2"/><path d="M32 18 V10" ${S}/><path d="M32 4 q3 3 0 6 q-3 -3 0 -6" fill="#ffb703"/>`,
  teapot: (a, b) => `<path d="M14 50 Q8 26 32 24 Q56 26 50 50Z" fill="${a}" ${S}/><path d="M50 32 Q62 30 60 20" fill="none" ${S} stroke-width="3"/>
    <path d="M14 34 Q2 36 8 46" fill="none" ${S} stroke-width="3"/><circle cx="32" cy="20" r="4" fill="${b}" ${S}/><path d="M18 40 H46" stroke="${b}" stroke-width="3"/>`,
  scales: (a, b) => `<path d="M32 8 V56 M18 58 H46" stroke="${b}" stroke-width="4"/><path d="M10 16 H54" ${S} stroke-width="3"/>
    <path d="M10 16 L4 34 H18Z M54 16 L48 34 H60Z" fill="none" ${S}/><path d="M4 34 Q11 42 18 34Z M46 34 Q53 42 60 34Z" fill="${a}" ${S}/>`,
  magnifier: (a, b) => `<circle cx="26" cy="26" r="16" fill="#cfe8f5" ${S}/><circle cx="26" cy="26" r="16" fill="none" stroke="${a}" stroke-width="5"/>
    <path d="M38 38 L56 56" stroke="${b}" stroke-width="8" stroke-linecap="round"/><path d="M18 20 q4 -6 10 -6" stroke="#fff" stroke-width="2.5" fill="none"/>`,
  broom: (a, b) => `<path d="M44 4 L30 36" stroke="${b}" stroke-width="5"/><path d="M26 32 L38 40 L30 60 L8 50Z" fill="${a}" ${S}/>
    <path d="M14 50 L26 38 M20 54 L30 40 M26 57 L33 42" stroke="${K}" stroke-width="1.4"/>`,
  bucket: (a, b) => `<path d="M12 18 H52 L46 58 H18Z" fill="${a}" ${S}/><path d="M12 18 Q32 -6 52 18" fill="none" ${S}/><ellipse cx="32" cy="18" rx="20" ry="4" fill="${b}" ${S}/>`,
  lock: (a, b) => `<path d="M20 28 V18 Q20 6 32 6 Q44 6 44 18 V28" fill="none" stroke="${b}" stroke-width="6"/><rect x="12" y="28" width="40" height="30" rx="4" fill="${a}" ${S}/>
    <circle cx="32" cy="40" r="4" fill="${K}"/><path d="M32 42 V50" stroke="${K}" stroke-width="3"/>`,
  flashlight: (a, b) => `<path d="M8 24 H34 V40 H8Z" fill="${a}" ${S}/><path d="M34 20 L44 16 V48 L34 44Z" fill="${b}" ${S}/>
    <path d="M44 22 L62 12 M44 32 H62 M44 42 L62 52" stroke="#ffd34d" stroke-width="2.5"/><rect x="16" y="28" width="8" height="4" fill="${K}"/>`,
  "music-box": (a, b) => `<rect x="8" y="30" width="48" height="24" fill="${a}" ${S}/><path d="M8 30 L14 14 H50 L56 30" fill="${b}" ${S}/>
    <path d="M56 40 h6 v-6" fill="none" ${S} stroke-width="3"/><path d="M24 22 q2 -6 6 -4 M34 20 v-8 l6 2" fill="none" ${S}/>`,
  camera: (a, b) => `<rect x="6" y="18" width="52" height="34" rx="4" fill="${a}" ${S}/><rect x="20" y="10" width="16" height="8" fill="${b}" ${S}/>
    <circle cx="32" cy="35" r="11" fill="#2b2d42" ${S}/><circle cx="32" cy="35" r="5" fill="#8ecae6"/><rect x="46" y="22" width="8" height="5" fill="#fff" ${S}/>`,
  fan: (a, b) => `<circle cx="32" cy="26" r="20" fill="none" ${S}/><path d="M32 26 Q22 8 32 8 Q42 8 32 26 Q50 22 48 32 Q46 40 32 26 Q22 44 16 36 Q12 28 32 26Z" fill="${a}" ${S} stroke-width="1.4"/>
    <circle cx="32" cy="26" r="3" fill="${b}" ${S}/><path d="M32 46 V56 M22 58 H42" stroke="${b}" stroke-width="4"/>`,
  snowglobe: (a, b) => `<circle cx="32" cy="28" r="20" fill="#e7f5fb" ${S}/><path d="M24 40 L32 24 L40 40Z" fill="${a}"/><path d="M14 46 H50 L46 58 H18Z" fill="${b}" ${S}/>
    ${[[22, 18], [40, 16], [30, 12], [44, 30], [20, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#9fb4c7"/>`).join("")}`,
  trophy: (a, b) => `<path d="M18 6 H46 V22 Q46 36 32 36 Q18 36 18 22Z" fill="${a}" ${S}/><path d="M18 12 H8 Q8 26 20 28 M46 12 H56 Q56 26 44 28" fill="none" ${S}/>
    <path d="M28 36 H36 V46 H28Z" fill="${a}" ${S}/><rect x="18" y="46" width="28" height="10" fill="${b}" ${S}/>`,
  compass: (a, b) => `<circle cx="32" cy="32" r="24" fill="${b}" ${S}/><circle cx="32" cy="32" r="18" fill="#fff" ${S}/>
    <path d="M32 16 L37 32 L32 48 L27 32Z" fill="${a}" ${S} stroke-width="1.4"/><path d="M32 32 L37 32 L32 48 L27 32Z" fill="#fff" ${S} stroke-width="1.4"/>`,
  book: (a, b) => `<path d="M8 12 Q20 8 32 14 Q44 8 56 12 V54 Q44 50 32 56 Q20 50 8 54Z" fill="#fff" ${S}/><path d="M32 14 V56" ${S}/>
    <path d="M14 20 H26 M14 26 H26 M38 20 H50 M38 26 H50" stroke="${a}" stroke-width="2"/><path d="M8 54 Q20 50 32 56 Q44 50 56 54 V58 H8Z" fill="${b}" ${S}/>`,
  "washing-machine": (a, b) => `<rect x="10" y="6" width="44" height="52" rx="4" fill="${a}" ${S}/><path d="M10 18 H54" ${S}/>
    <circle cx="32" cy="38" r="13" fill="#bde0fe" ${S}/><path d="M22 40 q5 -5 10 0 q5 5 10 0" fill="none" stroke="#fff" stroke-width="2"/><circle cx="44" cy="12" r="3" fill="${b}" ${S}/>`,
  toaster: (a, b) => `<rect x="10" y="22" width="44" height="32" rx="8" fill="${a}" ${S}/><path d="M22 22 V14 H30 V22 M34 22 V12 H42 V22" fill="#e9c46a" ${S}/>
    <rect x="48" y="32" width="8" height="4" fill="${b}" ${S}/><path d="M14 54 V58 M50 54 V58" ${S}/>`,
  pillow: (a, b) => `<path d="M8 18 Q32 10 56 18 Q60 32 56 46 Q32 54 8 46 Q4 32 8 18Z" fill="${a}" ${S}/><path d="M18 28 Q32 34 46 28" fill="none" stroke="${b}" stroke-width="2.5"/>`,
  boxes: (a, b) => `<rect x="6" y="32" width="26" height="24" fill="${a}" ${S}/><rect x="32" y="32" width="26" height="24" fill="${b}" ${S}/>
    <rect x="18" y="8" width="26" height="24" fill="${a}" ${S}/><path d="M19 32 V40 M45 32 V40 M31 8 V16" stroke="${K}" stroke-width="2"/>`,
  map: (a, b) => `<path d="M6 12 L22 6 L42 12 L58 6 V52 L42 58 L22 52 L6 58Z" fill="#f4e9d0" ${S}/><path d="M22 6 V52 M42 12 V58" ${S} stroke-width="1.2"/>
    <path d="M12 40 Q24 22 34 34 T52 20" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="3 3"/><path d="M48 16 l6 6 M54 16 l-6 6" stroke="${b}" stroke-width="3"/>`,
};

// Fallback: a framed object silhouette (never letters, per the loci rules).
const fallback = (a, b) => `<rect x="10" y="10" width="44" height="44" rx="8" fill="${a}" ${S}/><circle cx="32" cy="32" r="10" fill="${b}" ${S}/>`;

export function iconSVG(name, colors = [], size = 64) {
  const [a = "#e76f51", b = "#264653"] = colors;
  const draw = ICONS[name] || fallback;
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${draw(a, b)}</svg>`;
}

// For embedding inside a larger SVG at x,y.
export function iconGroup(name, colors = [], x = 0, y = 0, size = 64) {
  const [a = "#e76f51", b = "#264653"] = colors;
  const draw = ICONS[name] || fallback;
  const k = size / 64;
  return `<g transform="translate(${x},${y}) scale(${k})">${draw(a, b)}</g>`;
}
