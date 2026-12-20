import type { Locale } from '@/i18n';

/**
 * Assault drills: the ASSAULT row of buttons a squad gets in a match.
 *
 * Source: allthings.how/defilade-assault-drills (unofficial, read Dec 2026).
 * Order follows that page's table, except AUTO, which comes first. It hasn't been checked in game.
 * Icons are placeholders until we have the real button art.
 */

/** `short`: the name without "Assault", for the left list. */
type Text = { name: string; short?: string; what: string; needs: string; fallback: string };

export interface Drill {
  id: string;
  /** Placeholder icon: one SVG path on a 24×24 grid, stroked. Empty for AUTO, which shows the word. */
  icon: string;
  /** Route on the small diagram: 240×200, squad at the bottom, target at the top. */
  route: string;
  text: Record<Locale, Text>;
}

/** No requirement, or no fallback. */
const NONE = '—';

export const DRILLS: Drill[] = [
  {
    id: 'auto',
    icon: '',
    route: 'M120 168 C 200 140, 190 70, 146 40',
    text: {
      en: { name: 'AUTO', what: 'The squad leader picks the drill for the situation, using the checks in section 02.', needs: NONE, fallback: NONE },
      es: { name: 'AUTO', what: 'El líder del escuadrón elige el ejercicio según la situación, con las comprobaciones de la sección 02.', needs: NONE, fallback: NONE },
    },
  },
  {
    id: 'default',
    icon: 'M12 20V5M6 11l6-6 6 6',
    route: 'M120 168 L120 52',
    text: {
      en: { name: 'Default Assault', short: 'Default', what: 'A normal attack with no drill. New squads start on this one.', needs: NONE, fallback: NONE },
      es: { name: 'Asalto por defecto', short: 'Por defecto', what: 'Ataque normal, sin ejercicio. Los escuadrones nuevos empiezan con este.', needs: NONE, fallback: NONE },
    },
  },
  {
    id: 'squad-assault',
    icon: 'M9 20V7M5 11l4-4 4 4M13 20c4 0 6-3 6-6.5S16.5 9 14 9',
    route: 'M120 168 C 200 150, 200 80, 146 36',
    text: {
      en: { name: 'Squad Assault', short: 'Squad', what: 'Goes around the enemy by the better flank. The card says “round the left” or “round the right”.', needs: '3 or more men', fallback: 'No drill runs' },
      es: { name: 'Asalto de escuadrón', short: 'Escuadrón', what: 'Rodea al enemigo por el mejor flanco. La tarjeta indica si va por la izquierda o por la derecha.', needs: '3 o más hombres', fallback: 'No se ejecuta ningún ejercicio' },
    },
  },
  {
    id: 'pincer',
    icon: 'M5 20V11c0-4 3-7 7-7s7 3 7 7v9M3 17l2 3 2-3M17 17l2 3 2-3',
    route: 'M110 168 C 30 140, 40 70, 94 36 M130 168 C 210 140, 200 70, 146 36',
    text: {
      en: { name: 'Pincer', what: 'The squad splits and goes around both flanks at once.', needs: '6 or more men', fallback: 'With one usable flank, a flank attack. Under 4 men, frontal' },
      es: { name: 'Pinza', what: 'El escuadrón se divide y rodea por los dos flancos a la vez.', needs: '6 o más hombres', fallback: 'Con un solo flanco, ataque por ese flanco. Con menos de 4, frontal' },
    },
  },
  {
    id: 'frontal',
    icon: 'M6 20V6M3 9l3-3 3 3M12 20V6M9 9l3-3 3 3M18 20V6M15 9l3-3 3 3',
    route: 'M100 168 L110 50 M120 168 L120 50 M140 168 L130 50',
    text: {
      en: { name: 'Frontal Assault', short: 'Frontal', what: 'The whole squad goes straight at the target.', needs: '3 or more men', fallback: 'No drill runs' },
      es: { name: 'Asalto frontal', short: 'Frontal', what: 'Todo el escuadrón va recto contra el objetivo.', needs: '3 o más hombres', fallback: 'No se ejecuta ningún ejercicio' },
    },
  },
  {
    id: 'smoke',
    icon: 'M12 20V7M8 11l4-4 4 4M5 4c1.5 1.5-1.5 3 0 4.5S3.5 11.5 5 13M19 4c1.5 1.5-1.5 3 0 4.5S17.5 11.5 19 13',
    route: 'M120 168 L120 52 M70 120 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0',
    text: {
      en: { name: 'Smoke Assault', short: 'Smoke', what: 'Throws smoke, then goes in behind the screen.', needs: 'Smoke grenades', fallback: 'Frontal' },
      es: { name: 'Asalto con humo', short: 'Humo', what: 'Lanza humo y entra detrás de la cortina.', needs: 'Granadas de humo', fallback: 'Frontal' },
    },
  },
  {
    id: 'trench',
    icon: 'M2 9h4v7h12V9h4M12 14V3M9 6l3-3 3 3',
    route: 'M120 168 C 190 150, 190 80, 146 40',
    text: {
      en: { name: 'Trench Assault', short: 'Trench', what: 'Gets into an enemy trench line and fights along it.', needs: 'An enemy trench and 4 or more men', fallback: 'No trench: goes around a flank. Under 4 men: frontal' },
      es: { name: 'Asalto a trinchera', short: 'Trinchera', what: 'Entra en una trinchera enemiga y combate a lo largo de ella.', needs: 'Una trinchera enemiga y 4 o más hombres', fallback: 'Sin trinchera, flanquea. Con menos de 4, frontal' },
    },
  },
  {
    id: 'house',
    icon: 'M4 11l8-7 8 7v9H4zM12 18v-7M9.5 13.5L12 11l2.5 2.5',
    route: 'M120 168 C 190 150, 190 80, 146 40',
    text: {
      en: { name: 'House Assault', short: 'House', what: 'Goes to the door and clears an enemy-held house.', needs: 'Enemy in a house and 4 or more men', fallback: 'No house: goes around a flank. Under 4 men: frontal' },
      es: { name: 'Asalto a casa', short: 'Casa', what: 'Va hasta la puerta y limpia una casa ocupada por el enemigo.', needs: 'Enemigo en una casa y 4 o más hombres', fallback: 'Sin casa, flanquea. Con menos de 4, frontal' },
    },
  },
  {
    id: 'bunker',
    icon: 'M4 18a8 8 0 0116 0zM4 18h16M12 10V3M9.5 5.5L12 3l2.5 2.5',
    route: 'M120 168 C 190 150, 190 80, 146 40',
    text: {
      en: { name: 'Bunker Assault', short: 'Bunker', what: 'Works around to a dug-in gun, such as a machine-gun nest or bunker.', needs: 'A dug-in gun and 4 or more men', fallback: 'No gun: goes around a flank. Under 4 men: frontal' },
      es: { name: 'Asalto a búnker', short: 'Búnker', what: 'Rodea hasta un arma atrincherada, como un nido de ametralladora o un búnker.', needs: 'Un arma atrincherada y 4 o más hombres', fallback: 'Sin arma, flanquea. Con menos de 4, frontal' },
    },
  },
  {
    id: 'infiltrate',
    icon: 'M12 21v-2M12 16v-2M12 11V9M8 8l4-4 4 4',
    route: 'M120 168 L150 130 L110 100 L140 70 L126 48',
    text: {
      en: { name: 'Infiltrate', what: 'The best gunner stays as a fire base while the rest slip around in pairs. With 6 or more men, a second man stays with the gunner.', needs: '4 or more men', fallback: 'Frontal' },
      es: { name: 'Infiltración', what: 'El mejor ametrallador se queda como base de fuego y el resto se cuela por parejas. Con 6 o más hombres, otro se queda con él.', needs: '4 o más hombres', fallback: 'Frontal' },
    },
  },
  {
    id: 'assault-through',
    icon: 'M4 13h16M12 21V4M8 8l4-4 4 4',
    route: 'M120 168 L120 52',
    text: {
      en: { name: 'Assault Through', what: 'The best gunner stays back to cover and the rest rush in. The gunner only stays back with 4 or more men.', needs: NONE, fallback: NONE },
      es: { name: 'Assault Through', what: 'El mejor ametrallador se queda cubriendo y el resto carga. Solo se queda atrás si hay 4 o más hombres.', needs: NONE, fallback: NONE },
    },
  },
  {
    id: 'support-by-fire',
    icon: 'M4 6l6 6-6 6M20 6l-6 6 6 6',
    route: 'M100 168 L100 150 M140 168 L140 150',
    text: {
      en: { name: 'Support by Fire', what: 'Holds where it is, shoots and calls for support. It ends once you outnumber the enemy.', needs: NONE, fallback: NONE },
      es: { name: 'Apoyo por fuego', what: 'Se queda en su sitio, dispara y pide apoyo. Termina cuando superas en número al enemigo.', needs: NONE, fallback: NONE },
    },
  },
];

/** AUTO's checks, in order. The first that matches picks the drill. */
export const AUTO_CHECKS: Array<{ drill: string; text: Record<Locale, { when: string; result?: string }> }> = [
  { drill: 'house', text: { en: { when: 'Enemy in a house and the squad has 4 or more men' }, es: { when: 'Enemigo en una casa y el escuadrón tiene 4 o más hombres' } } },
  { drill: 'trench', text: { en: { when: 'Enemy in a trench' }, es: { when: 'Enemigo en una trinchera' } } },
  { drill: 'bunker', text: { en: { when: 'Enemy behind a dug-in gun' }, es: { when: 'Enemigo detrás de un arma atrincherada' } } },
  { drill: 'assault-through', text: { en: { when: 'Enemy within 30 m and the squad has twice their strength' }, es: { when: 'Enemigo a menos de 30 m y el escuadrón dobla su fuerza' } } },
  { drill: 'support-by-fire', text: { en: { when: 'Enemy is as strong as the squad, or stronger' }, es: { when: 'El enemigo es igual de fuerte que el escuadrón, o más' } } },
  { drill: 'frontal', text: { en: { when: 'Squad has fewer than 4 men' }, es: { when: 'El escuadrón tiene menos de 4 hombres' } } },
  {
    drill: 'smoke',
    text: {
      en: { when: 'No covered route round a flank', result: 'Smoke Assault with 2+ smoke in range, else Frontal' },
      es: { when: 'No hay ruta cubierta por ningún flanco', result: 'Humo con 2 o más granadas a tiro; si no, frontal' },
    },
  },
  { drill: 'pincer', text: { en: { when: 'Both flanks are hidden and the squad has 10 or more men' }, es: { when: 'Los dos flancos están ocultos y el escuadrón tiene 10 o más hombres' } } },
  { drill: 'smoke', text: { en: { when: 'Open route round a flank and 2 or more smoke' }, es: { when: 'Ruta abierta por un flanco y 2 o más granadas de humo' } } },
  { drill: 'squad-assault', text: { en: { when: 'Anything else', result: 'Squad Assault, round the better flank' }, es: { when: 'Cualquier otro caso', result: 'Asalto de escuadrón por el mejor flanco' } } },
];

export const ASSAULT_RULES: Record<Locale, Array<{ title: string; body: string }>> = {
  en: [
    { title: 'When a drill runs', body: 'The squad is in contact with an attack-move, assault or flank order, or is sent into an enemy-held house. It needs at least 3 men.' },
    { title: 'Who skips drills', body: 'Squads set to hold a trench line or garrison, and medical squads.' },
    { title: 'After a failed attempt', body: 'It only tries again with 4 or more men and at least twice the enemy’s strength. Support by Fire ignores this.' },
    { title: 'Mid-assault', body: 'Picking a button doesn’t move anyone. You can switch drills mid-assault by picking another button.' },
  ],
  es: [
    { title: 'Cuándo se activa', body: 'El escuadrón está en contacto con orden de avance de ataque, asalto o flanqueo, o se le envía a una casa ocupada. Necesita al menos 3 hombres.' },
    { title: 'Quién no los usa', body: 'Escuadrones asignados a sostener una trinchera o guarnición, y los escuadrones médicos.' },
    { title: 'Tras un intento fallido', body: 'Solo lo reintenta con 4 o más hombres y al menos el doble de fuerza que el enemigo. Apoyo por fuego no tiene este límite.' },
    { title: 'A mitad de asalto', body: 'Elegir un botón no mueve a nadie. Puedes cambiar de ejercicio a mitad de asalto pulsando otro botón.' },
  ],
};

export const drillAnchor = (id: string) => `drill-${id}`;
