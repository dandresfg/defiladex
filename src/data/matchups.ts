import type { Locale } from '@/i18n';

/**
 * Squad vs squad matchups: who to send against whom.
 *
 * Our own read for patch v0.1.250, carried over from the earlier guide. There is no official
 * counter table; this was put together from community wikis and patch notes and hasn't been
 * tested in game. Medevac doesn't fight, so it's left out.
 *
 * Score is from the first squad's side: 2 wins clearly, 1 has the edge, 0 even or depends,
 * -1 at a disadvantage, -2 loses clearly. The reverse pair is the same reason with the score flipped.
 */

type Reason = Record<Locale, string>;
type Matchup = [score: -2 | -1 | 0 | 1 | 2, reason: Reason];

export const MATCHUP_PATCH = 'v0.1.250';

const P: Record<string, Matchup> = {
  'rifle-squad|mg-team': [-1, {
    en: 'Dug in, the MG pins the squad: two machine guns at 800 rounds a minute that see 103 m, against the rifleman’s 64 m. In the open the squad wins on numbers; flank it, use smoke or a mortar.',
    es: 'Atrincherado, el MG fija al pelotón: dos ametralladoras a 800 disparos/min y 103 m de visión contra 64 m del fusilero. En campo abierto el pelotón gana por número; flanquea, usa humo o un mortero.',
  }],
  'rifle-squad|at-team': [2, {
    en: 'Nine men against three. The AT Team has one rifleman, and its rockets are for vehicles.',
    es: 'Nueve hombres contra tres; el AT tiene un solo fusilero y sus cohetes son para vehículos.',
  }],
  'rifle-squad|recon-team': [1, {
    en: 'More firepower, but Recon sees first and its drones punish a bunched-up squad.',
    es: 'Más volumen de fuego, pero el recon ve primero y sus drones castigan a un pelotón agrupado.',
  }],
  'rifle-squad|engineers': [1, {
    en: 'Six against nine, and four of the six are builders. The squad brings a medic, a marksman and an RPG.',
    es: 'Seis contra nueve, y cuatro de ellos son constructores; el pelotón trae médico, tirador y RPG.',
  }],
  'rifle-squad|manpads-team': [2, {
    en: 'Two men with nothing useful against infantry.',
    es: 'Dos hombres sin nada útil contra infantería.',
  }],
  'rifle-squad|mortar-section': [-1, {
    en: 'At range the mortar (42–250 m) hurts, and every direct hit kills. If the squad gets inside 42 m the mortar can’t fire and falls.',
    es: 'De lejos el mortero (42–250 m) castiga y cada impacto directo mata. Si el pelotón llega a menos de 42 m, el mortero ya no puede disparar y cae.',
  }],
  'rifle-squad|sniper-pair': [-1, {
    en: 'The sniper kills in one shot and is hard to see, so the squad bleeds at range. Send Recon or drones to find it.',
    es: 'El francotirador mata de un tiro y casi no se le ve: el pelotón se desangra a distancia. Manda recon o drones para encontrarlo.',
  }],
  'rifle-squad|atgm-team': [2, {
    en: 'Three men who take 20 s to set up the launcher: easy prey up close.',
    es: 'Tres hombres que tardan 20 s en armar el lanzador: presa fácil de cerca.',
  }],
  'rifle-squad|support-squad': [2, {
    en: 'Three carbines that don’t hold up well under fire.',
    es: 'Tres carabinas con poco aguante bajo fuego.',
  }],
  'rifle-squad|special-forces': [-2, {
    en: 'Top veterancy, a third less damage taken, plus a machine gun, a sniper, an RPG and drones.',
    es: 'Veteranía máxima, un tercio menos de daño, ametralladora, francotirador, RPG y drones.',
  }],
  'mg-team|at-team': [2, {
    en: 'The RPG reaches 58 m and the MG sees 103 m: the AT Team never gets close.',
    es: 'El RPG llega a 58 m y el MG ve a 103 m: el AT no llega a acercarse.',
  }],
  'mg-team|recon-team': [0, {
    en: 'The MG wins a straight firefight, but Recon’s drones (130 damage) and marksman punish a nest that doesn’t move.',
    es: 'El MG gana en fuego directo, pero los drones (130 de daño) y el tirador del recon castigan a un nido que no se mueve.',
  }],
  'mg-team|engineers': [2, {
    en: 'Engineers digging in the open are exactly what suppression is for.',
    es: 'Ingenieros cavando al descubierto son el blanco ideal de la supresión.',
  }],
  'mg-team|manpads-team': [2, {
    en: 'Two men with no useful fire against infantry.',
    es: 'Dos hombres sin fuego útil contra infantería.',
  }],
  'mg-team|mortar-section': [-2, {
    en: 'The mortar fires from 250 m, out of the MG’s reach, and a static nest is just what it looks for.',
    es: 'El mortero dispara desde 250 m, fuera del alcance del MG, y un nido estático es justo lo que busca.',
  }],
  'mg-team|sniper-pair': [-1, {
    en: 'The sniper drops the gunners in one shot each, and after firing it’s only visible from 45 m.',
    es: 'El francotirador elimina a los ametralladores de un tiro y, tras disparar, solo se le ve a 45 m.',
  }],
  'mg-team|atgm-team': [2, {
    en: 'A slow, static team of three.',
    es: 'Equipo lento y estático de tres hombres.',
  }],
  'mg-team|support-squad': [2, {
    en: 'Suppressing fire against men who hold up at 75 %.',
    es: 'Fuego de supresión contra hombres con 75 % de aguante.',
  }],
  'mg-team|special-forces': [-1, {
    en: 'From a trench it can slow them down; in the open Special Forces win on veterancy, sniper and drones.',
    es: 'Desde una trinchera puede frenarlos; en abierto ganan los SF por veteranía, francotirador y drones.',
  }],
  'at-team|recon-team': [-1, {
    en: 'Recon sees first and has a marksman and drones; the AT Team has one rifleman for infantry.',
    es: 'El recon ve antes y tiene tirador y drones; el AT solo tiene un fusilero para infantería.',
  }],
  'at-team|engineers': [-1, {
    en: 'Six against three.',
    es: 'Seis contra tres.',
  }],
  'at-team|manpads-team': [1, {
    en: 'Three against two, and the RPG blast works on men standing close together.',
    es: 'Tres contra dos, y la explosión del RPG sirve contra hombres juntos.',
  }],
  'at-team|mortar-section': [-1, {
    en: 'The mortar reaches it from much farther away.',
    es: 'El mortero lo alcanza desde mucho más lejos.',
  }],
  'at-team|sniper-pair': [-2, {
    en: 'The AT Team never spots the sniper in time.',
    es: 'El AT nunca ve al francotirador a tiempo.',
  }],
  'at-team|atgm-team': [1, {
    en: 'Both are anti-tank, but the AT Team is quick and the ATGM takes 20 s to set up. Up close the AT Team wins.',
    es: 'Ambos son antitanque, pero el AT es rápido y el ATGM tarda 20 s en armar; de cerca gana el AT.',
  }],
  'at-team|support-squad': [0, {
    en: 'Three against three: the AT Team has the RPG blast, Support has more magazines.',
    es: 'Tres contra tres: el AT tiene la explosión del RPG; el apoyo, más cargadores.',
  }],
  'at-team|special-forces': [-2, {
    en: 'It has nothing to answer with.',
    es: 'No tiene con qué responder.',
  }],
  'recon-team|engineers': [1, {
    en: 'Sees first and fires from range with the marksman and drones.',
    es: 'Ve primero y dispara desde lejos con el tirador y los drones.',
  }],
  'recon-team|manpads-team': [2, {
    en: 'Better at everything against infantry.',
    es: 'Mejor en todo contra infantería.',
  }],
  'recon-team|mortar-section': [1, {
    en: 'The drones reach a crew that stays put, and Recon also spots for your own mortars.',
    es: 'Los drones alcanzan a la dotación quieta, y el recon además sirve de observador para tus propios morteros.',
  }],
  'recon-team|sniper-pair': [1, {
    en: 'Its eyes and drones give the sniper away, which is why a camo net is recommended.',
    es: 'Sus ojos y sus drones revelan al francotirador; por eso se recomienda red de camuflaje.',
  }],
  'recon-team|atgm-team': [2, {
    en: 'A team that sits still for 20 s is a perfect drone target.',
    es: 'Un equipo quieto 20 s es un blanco perfecto para drones.',
  }],
  'recon-team|support-squad': [1, {
    en: 'Sees first and has a marksman.',
    es: 'Ve primero y tiene tirador.',
  }],
  'recon-team|special-forces': [-2, {
    en: 'Special Forces also bring a sniper and drones, with more veterancy.',
    es: 'Los SF tienen también francotirador y drones, más veteranía.',
  }],
  'engineers|manpads-team': [2, {
    en: 'Six against two.',
    es: 'Seis contra dos.',
  }],
  'engineers|mortar-section': [-1, {
    en: 'Men digging in one spot: the mortar finds them.',
    es: 'Hombres cavando quietos: el mortero los encuentra.',
  }],
  'engineers|sniper-pair': [-1, {
    en: 'Working in the open, they fall one by one.',
    es: 'Trabajando al descubierto, caen uno a uno.',
  }],
  'engineers|atgm-team': [1, {
    en: 'Six against a slow team.',
    es: 'Seis contra un equipo lento.',
  }],
  'engineers|support-squad': [1, {
    en: 'Six against three who hold up worse.',
    es: 'Seis contra tres con menos aguante.',
  }],
  'engineers|special-forces': [-2, {
    en: 'No chance against elite troops.',
    es: 'Sin opciones contra élite.',
  }],
  'manpads-team|mortar-section': [-1, {
    en: 'The mortar reaches it from far away.',
    es: 'Lo alcanza desde lejos.',
  }],
  'manpads-team|sniper-pair': [-2, {
    en: 'Two men who can’t see the sniper.',
    es: 'Dos hombres que no ven al francotirador.',
  }],
  'manpads-team|atgm-team': [0, {
    en: 'Neither is built to fight infantry.',
    es: 'Ninguno está hecho para pelear contra infantería.',
  }],
  'manpads-team|support-squad': [-1, {
    en: 'Two against three.',
    es: 'Dos contra tres.',
  }],
  'manpads-team|special-forces': [-2, {
    en: 'No chance.',
    es: 'Sin opciones.',
  }],
  'mortar-section|sniper-pair': [0, {
    en: 'The mortar can’t see a hidden sniper; if Recon spots it, one direct hit kills it. The sniper, though, can hunt the crew.',
    es: 'El mortero no ve al francotirador escondido; si un recon lo descubre, un impacto directo lo mata. El francotirador, en cambio, sí puede cazar a la dotación.',
  }],
  'mortar-section|atgm-team': [2, {
    en: 'A team that sits 20 s setting up is ideal for indirect fire.',
    es: 'Un equipo que se queda 20 s armando es ideal para fuego indirecto.',
  }],
  'mortar-section|support-squad': [1, {
    en: 'Builders standing still in the impact zone.',
    es: 'Constructores quietos en zona de impacto.',
  }],
  'mortar-section|special-forces': [-1, {
    en: 'Special Forces move fast, and inside 42 m the mortar can’t fire.',
    es: 'Los SF se mueven rápido, y dentro de 42 m el mortero no dispara.',
  }],
  'sniper-pair|atgm-team': [2, {
    en: 'Picks them off while they set up the launcher.',
    es: 'Lo elimina mientras arma el lanzador.',
  }],
  'sniper-pair|support-squad': [1, {
    en: 'Easy targets while they build.',
    es: 'Blancos fáciles mientras construyen.',
  }],
  'sniper-pair|special-forces': [-1, {
    en: 'Special Forces bring their own sniper and drones, and arrive with top veterancy.',
    es: 'Los SF también traen francotirador y drones, y llegan con veteranía máxima.',
  }],
  'atgm-team|support-squad': [0, {
    en: 'Neither is built to fight infantry.',
    es: 'Ninguno está hecho para pelear contra infantería.',
  }],
  'atgm-team|special-forces': [-2, {
    en: 'No chance.',
    es: 'Sin opciones.',
  }],
  'support-squad|special-forces': [-2, {
    en: 'No chance.',
    es: 'Sin opciones.',
  }],
};

export interface MatchupRow {
  id: string;
  score: number;
  reason: string;
}

/** Every other squad with a matchup against `id`, split into good and bad picks, strongest first. */
export function matchupsFor(id: string, locale: Locale): { good: MatchupRow[]; bad: MatchupRow[] } | null {
  const rows: MatchupRow[] = [];
  for (const [key, [score, reason]] of Object.entries(P)) {
    const [a, b] = key.split('|');
    if (a === id) rows.push({ id: b, score, reason: reason[locale] });
    else if (b === id) rows.push({ id: a, score: -score, reason: reason[locale] });
  }
  if (rows.length === 0) return null;
  return {
    good: rows.filter((r) => r.score > 0).sort((x, y) => y.score - x.score),
    bad: rows.filter((r) => r.score < 0).sort((x, y) => x.score - y.score),
  };
}
