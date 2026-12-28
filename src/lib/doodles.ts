// The drawings behind Doodle.astro, by name. Add new ones here and the admin picks them up.
export const doodles: Record<string, { vb: string; d: string }> = {
  peaks: {
    vb: '0 0 200 92',
    d: `<path d="M2 88 L46 34 L60 47 L92 8 L120 42 L134 29 L198 88"/>
        <path d="M80 23 L92 8 L105 25 L98 21 L92 28 L86 21 Z" class="fill"/>
        <path d="M39 43 L46 34 L54 42 L50 40 L46 44 L43 40 Z" class="fill"/>
        <path d="M127 35 L134 29 L141 37 L137 35 L134 39 L131 35 Z" class="fill"/>
        <path d="M92 28 L87 44 L80 60 M98 34 L101 52 M134 39 L131 55 M50 52 L47 66"/>
        <path d="M2 88 H198" />`,
  },
  biplane: {
    vb: '0 0 164 80',
    d: `<path d="M22 20 L142 16 L144 21 L24 25 Z"/>
        <path d="M26 44 L146 40 L148 45 L28 49 Z"/>
        <path d="M38 24 L40 47 M62 23 L64 46 M86 22 L88 45 M110 21 L112 44 M132 20 L134 43"/>
        <path d="M38 24 L64 46 M64 23 L40 47 M110 21 L134 43 M134 20 L112 44" class="thin"/>
        <path d="M2 31 L16 30 M2 36 L16 35 M16 32 L30 33"/>
        <path d="M150 24 L160 23 L160 41 L150 42 Z M144 32 L150 32"/>
        <ellipse cx="120" cy="32" rx="2" ry="9"/><ellipse cx="100" cy="33" rx="2" ry="9"/>
        <circle cx="88" cy="40" r="2.6" class="fill"/>
        <path d="M4 58 H30 M14 64 H44 M24 70 H52" class="thin"/>`,
  },
  stupa: {
    vb: '0 0 120 140',
    d: `<path d="M8 134 H112 M16 134 V126 H104 V134"/>
        <path d="M22 126 C22 94 98 94 98 126"/>
        <rect x="45" y="80" width="30" height="20"/>
        <path d="M49 89 Q54 84 59 89 Q54 91 49 89 Z M61 89 Q66 84 71 89 Q66 91 61 89 Z"/>
        <circle cx="54" cy="88.4" r="1.3" class="fill"/><circle cx="66" cy="88.4" r="1.3" class="fill"/>
        <path d="M60 92 q-3 3 0 5"/>
        <path d="M49 80 L53 44 H67 L71 80 M50 74 H70 M51 67 H69 M52 60 H68 M52 53 H68 M53 47 H67"/>
        <path d="M55 44 L60 31 L65 44"/>
        <circle cx="60" cy="27" r="3"/>
        <path d="M60 31 L4 112 M60 31 L116 112" class="thin"/>
        <path d="M22 81 l-5 -3 l2 7 Z M34 64 l-5 -3 l2 7 Z M98 81 l5 -3 l-2 7 Z M86 64 l5 -3 l-2 7 Z" class="fill"/>`,
  },
  book: {
    vb: '0 0 124 84',
    d: `<path d="M62 18 C47 8 22 8 6 14 V74 C22 68 47 68 62 78 C77 68 102 68 118 74 V14 C102 8 77 8 62 18 Z"/>
        <path d="M62 18 V78"/>
        <path d="M16 26 C28 22 42 22 52 26 M16 34 C28 30 42 30 52 34 M16 42 C28 38 42 38 52 42 M16 50 C26 46 36 46 44 49" class="thin"/>
        <path d="M72 26 C82 22 96 22 108 26 M72 34 C82 30 96 30 108 34 M72 42 C82 38 96 38 108 42" class="thin"/>
        <path d="M96 10 V30 L100 26 L104 30 V9" />`,
  },
  vault: {
    vb: '0 0 110 110',
    d: `<rect x="6" y="6" width="98" height="98" rx="6"/>
        <circle cx="55" cy="55" r="36"/>
        <circle cx="55" cy="55" r="9"/>
        <path d="M55 46 V24 M55 64 V86 M46 55 H24 M64 55 H86"/>
        <circle cx="55" cy="22" r="3.5" class="fill"/><circle cx="55" cy="88" r="3.5" class="fill"/>
        <circle cx="22" cy="55" r="3.5" class="fill"/><circle cx="88" cy="55" r="3.5" class="fill"/>
        <path d="M104 30 H98 M104 80 H98" />`,
  },
  dial: {
    vb: '0 0 100 100',
    d: `<circle cx="50" cy="50" r="42"/>
        <circle cx="50" cy="50" r="30"/>
        <circle cx="50" cy="50" r="10"/>
        <path d="M50 8 V15 M50 85 V92 M8 50 H15 M85 50 H92 M20 20 L25 25 M80 80 L75 75 M80 20 L75 25 M20 80 L25 75" />
        <path d="M50 20 L46 28 H54 Z" class="fill"/>
        <path d="M50 40 L50 30" />`,
  },
  laptop: {
    vb: '0 0 130 90',
    d: `<rect x="20" y="8" width="90" height="58" rx="4"/>
        <rect x="27" y="15" width="76" height="44"/>
        <path d="M6 76 L20 66 H110 L124 76 Z M6 76 V80 H124 V76"/>
        <path d="M56 80 V76 H74 V80" class="thin"/>
        <path d="M52 30 L42 37 L52 44 M78 30 L88 37 L78 44 M68 27 L62 47"/>`,
  },
  coins: {
    vb: '0 0 110 90',
    d: `<ellipse cx="40" cy="72" rx="30" ry="9"/><path d="M10 72 V62 M70 72 V62"/>
        <ellipse cx="40" cy="62" rx="30" ry="9"/><path d="M10 62 V52 M70 62 V52"/>
        <ellipse cx="40" cy="52" rx="30" ry="9"/><path d="M10 52 V42 M70 52 V42"/>
        <ellipse cx="40" cy="42" rx="30" ry="9"/>
        <circle cx="84" cy="30" r="20"/><circle cx="84" cy="30" r="14" class="thin"/>
        <path d="M74 37 L81 26 L85 31 L89 24 L95 37 Z" />`,
  },
  plane: {
    vb: '0 0 100 64',
    d: `<path d="M2 32 L98 4 L62 60 L47 40 Z"/>
        <path d="M47 40 L98 4 M47 40 L45 56 L55 47"/>`,
  },
  star: {
    vb: '0 0 20 20',
    d: `<path d="M10 0 Q11.4 8.6 20 10 Q11.4 11.4 10 20 Q8.6 11.4 0 10 Q8.6 8.6 10 0 Z" class="fill"/>`,
  },
  arrow: {
    vb: '0 0 90 40',
    d: `<path d="M3 30 C22 34 48 30 80 16"/><path d="M66 12 L81 15 L74 29"/>`,
  },
  controller: {
    vb: '0 0 120 78',
    d: `<path d="M30 14 H90 C108 14 118 34 116 54 C114 70 100 75 92 65 L82 52 H38 L28 65 C20 75 6 70 4 54 C2 34 12 14 30 14 Z"/>
        <path d="M28 29 V47 M19 38 H37"/>
        <circle cx="88" cy="30" r="3.2" class="fill"/><circle cx="97" cy="39" r="3.2"/>
        <circle cx="79" cy="39" r="3.2"/><circle cx="88" cy="48" r="3.2" class="fill"/>
        <path d="M52 32 H57 M63 32 H68" />
        <path d="M44 14 C44 8 50 4 60 4" class="thin"/>`,
  },
  kite: {
    vb: '0 0 80 150',
    d: `<path d="M40 4 L74 46 L40 94 L6 46 Z"/>
        <path d="M40 4 V94 M6 46 H74" class="thin"/>
        <path d="M40 94 C28 106 52 114 40 126 C30 136 46 142 40 148"/>
        <path d="M34 104 L46 110 M46 104 L34 110 M34 124 L46 130 M46 124 L34 130"/>`,
  },
  kanban: {
    vb: '0 0 132 92',
    d: `<rect x="4" y="4" width="124" height="84" rx="4"/>
        <path d="M4 18 H128 M45 4 V88 M87 4 V88" class="thin"/>
        <rect x="10" y="24" width="29" height="15" rx="1.5"/><rect x="10" y="45" width="29" height="15" rx="1.5"/><rect x="10" y="66" width="29" height="15" rx="1.5"/>
        <rect x="51" y="24" width="30" height="15" rx="1.5"/><rect x="51" y="45" width="30" height="15" rx="1.5"/>
        <rect x="93" y="24" width="29" height="15" rx="1.5" class="fill"/>
        <path d="M14 30 H30 M14 51 H26 M55 30 H72" class="thin"/>`,
  },
  card: {
    vb: '0 0 122 80',
    d: `<rect x="4" y="4" width="114" height="72" rx="8"/>
        <rect x="16" y="22" width="20" height="15" rx="2.5"/>
        <path d="M16 29.5 H36 M26 22 V37" class="thin"/>
        <path d="M94 22 q4 7 0 14 M100 18 q7 11 0 22 M106 14 q10 15 0 30" />
        <path d="M16 54 H32 M40 54 H56 M64 54 H80 M88 54 H104"/>
        <path d="M16 64 H44" class="thin"/>`,
  },
  tea: {
    vb: '0 0 100 100',
    d: `<path d="M18 46 H74 V60 C74 78 62 88 46 88 C30 88 18 78 18 60 Z"/>
        <path d="M74 52 C92 50 92 74 72 71"/>
        <path d="M6 93 H88"/>
        <path d="M36 38 C29 30 43 24 36 13 M50 38 C43 30 57 24 50 11 M64 38 C57 30 71 24 64 15" class="thin"/>`,
  },
  envelope: {
    vb: '0 0 122 82',
    d: `<rect x="4" y="4" width="114" height="74" rx="3"/>
        <path d="M5 7 L61 47 L117 7"/>
        <path d="M5 76 L47 38 M117 76 L75 38" class="thin"/>`,
  },
  compass: {
    vb: '0 0 100 100',
    d: `<circle cx="50" cy="50" r="44"/>
        <circle cx="50" cy="50" r="35" class="thin"/>
        <path d="M50 17 L58 50 L50 83 L42 50 Z"/>
        <path d="M50 17 L58 50 H42 Z" class="fill"/>
        <path d="M50 4 V10 M50 90 V96 M4 50 H10 M90 50 H96"/>
        <circle cx="50" cy="50" r="3"/>`,
  },
  lamp: {
    vb: '0 0 80 110',
    d: `<path d="M40 4 V18"/><path d="M22 40 L30 18 H50 L58 40 Z"/>
        <path d="M30 40 Q40 52 50 40" class="thin"/>
        <path d="M40 40 V94 M22 104 H58 L52 94 H28 Z"/>`,
  },

  /* ---- One for each project ---- */
  idcard: {
    vb: '0 0 120 90',
    d: `<rect x="6" y="10" width="108" height="70" rx="6"/>
        <circle cx="34" cy="38" r="11"/><path d="M17 66 C19 53 49 53 51 66"/>
        <path d="M62 30 H100 M62 42 H96 M62 54 H84" class="thin"/>
        <circle cx="98" cy="68" r="11"/><path d="M92.5 68 L96.5 72 L104 63.5"/>`,
  },
  payslip: {
    vb: '0 0 116 94',
    d: `<path d="M22 6 H82 L94 18 V88 L86 82 L78 88 L70 82 L62 88 L54 82 L46 88 L38 82 L30 88 L22 82 Z"/>
        <path d="M82 6 V18 H94"/>
        <path d="M34 26 H62 M34 36 H76 M34 46 H70" class="thin"/>
        <path d="M34 60 H82"/><path d="M58 70 H82"/>`,
  },
  key: {
    vb: '0 0 120 80',
    d: `<circle cx="30" cy="40" r="19"/><circle cx="30" cy="40" r="7"/>
        <path d="M49 40 H110 M96 40 V56 M106 40 V51 M84 40 V49"/>`,
  },
  alerts: {
    vb: '0 0 112 94',
    d: `<rect x="28" y="6" width="44" height="82" rx="8"/><path d="M44 12 H56"/>
        <rect x="35" y="22" width="26" height="11" rx="4"/>
        <rect x="41" y="39" width="24" height="11" rx="4" class="fill"/>
        <rect x="35" y="56" width="28" height="11" rx="4"/>
        <path d="M80 30 q8 11 0 22 M88 24 q13 17 0 34" class="thin"/>
        <path d="M20 30 q-8 11 0 22 M12 24 q-13 17 0 34" class="thin"/>`,
  },
  browser: {
    vb: '0 0 120 90',
    d: `<rect x="4" y="6" width="112" height="78" rx="5"/><path d="M4 20 H116"/>
        <circle cx="13" cy="13" r="2" class="fill"/><circle cx="21" cy="13" r="2" class="fill"/><circle cx="29" cy="13" r="2" class="fill"/>
        <rect x="12" y="28" width="96" height="18" rx="2" class="thin"/>
        <rect x="12" y="53" width="40" height="24" rx="2"/>
        <path d="M18 60 H46 M18 66 H30 M36 66 H46 M18 72 H46" class="thin"/>
        <path d="M62 56 H108 M62 64 H100 M62 72 H90" class="thin"/>`,
  },
  cap: {
    vb: '0 0 120 84',
    d: `<path d="M60 8 L114 30 L60 52 L6 30 Z"/>
        <path d="M28 40 V62 C28 74 92 74 92 62 V40"/>
        <path d="M108 33 V58"/><circle cx="108" cy="62" r="3.2" class="fill"/>`,
  },
  sync: {
    vb: '0 0 120 94',
    d: `<path d="M26 34 A36 36 0 0 1 94 28"/><path d="M85 15 L95 29 L79 33"/>
        <path d="M94 60 A36 36 0 0 1 26 66"/><path d="M35 79 L25 65 L41 61"/>
        <rect x="44" y="36" width="32" height="24" rx="2"/><path d="M44 44 H76 M60 36 V44" class="thin"/>`,
  },
  database: {
    vb: '0 0 120 86',
    d: `<ellipse cx="28" cy="16" rx="20" ry="7"/><path d="M8 16 V66 C8 76 48 76 48 66 V16"/>
        <path d="M8 33 C8 43 48 43 48 33 M8 50 C8 60 48 60 48 50" class="thin"/>
        <ellipse cx="92" cy="16" rx="20" ry="7"/><path d="M72 16 V66 C72 76 112 76 112 66 V16"/>
        <path d="M72 33 C72 43 112 43 112 33 M72 50 C72 60 112 60 112 50" class="thin"/>
        <path d="M53 42 H67 M61 36 L67 42 L61 48"/>`,
  },
  dumbbell: {
    vb: '0 0 120 90',
    d: `<rect x="6" y="32" width="10" height="34" rx="2"/><rect x="16" y="24" width="12" height="50" rx="2"/>
        <path d="M28 49 H92"/>
        <rect x="92" y="24" width="12" height="50" rx="2"/><rect x="104" y="32" width="10" height="34" rx="2"/>
        <path d="M60 4 Q61.5 12 70 13.5 Q61.5 15 60 23 Q58.5 15 50 13.5 Q58.5 12 60 4 Z" class="fill"/>`,
  },
  sword: {
    vb: '0 0 110 106',
    d: `<path d="M98 8 L104 4 L102 12 L44 76 L36 68 Z"/>
        <path d="M94 16 L40 72" class="thin"/>
        <path d="M24 60 L52 88"/>
        <path d="M37 75 L17 95"/><circle cx="14" cy="98" r="4.5"/>`,
  },
  pose: {
    vb: '0 0 120 102',
    d: `<circle cx="60" cy="14" r="8"/>
        <path d="M60 22 V54 M60 32 L40 46 L30 30 M60 32 L82 42 L96 30 M60 54 L46 74 L44 94 M60 54 L76 72 L92 84"/>
        <circle cx="40" cy="46" r="2.6" class="fill"/><circle cx="82" cy="42" r="2.6" class="fill"/>
        <circle cx="46" cy="74" r="2.6" class="fill"/><circle cx="76" cy="72" r="2.6" class="fill"/>
        <circle cx="60" cy="32" r="2.6" class="fill"/><circle cx="60" cy="54" r="2.6" class="fill"/>
        <path d="M52 66 A10 10 0 0 0 43 82" class="thin"/>`,
  },
  route: {
    vb: '0 0 120 96',
    d: `<path d="M14 70 L34 22 L62 46 L90 16 L106 60 L70 84 Z" class="thin"/>
        <circle cx="14" cy="70" r="4.5"/><circle cx="34" cy="22" r="4.5"/><circle cx="62" cy="46" r="4.5" class="fill"/>
        <circle cx="90" cy="16" r="4.5"/><circle cx="106" cy="60" r="4.5"/><circle cx="70" cy="84" r="4.5"/>`,
  },
  ticket: {
    vb: '0 0 120 70',
    d: `<path d="M6 10 H114 V26 A9 9 0 0 0 114 44 V60 H6 V44 A9 9 0 0 0 6 26 Z"/>
        <path d="M84 12 V58" stroke-dasharray="3 4" class="thin"/>`,
  },
};
