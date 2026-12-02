import { Dex, toID } from '@pkmn/sim';
import type { WorldBlocId } from './worldGeopolitics';
import { WORLD_BLOCS } from './worldGeopolitics';
import { REGIONAL_FAUNA_POOLS } from '../engine/pricingEngine';

/* ============================================================================
 * ÍNDICE REAL DE WYNDON — POKÉDEX IMPERIAL EN 3 TOMOS (Bloque 3)
 *   Orden eurocéntrico de Galar:
 *     Galar → Kalos → Paldea → Alola → Teselia → Sinnoh → Johto → Kanto → Hoenn
 *   Tomo I: Fauna Imperial (Propaganda Real + Notas al Margen desbloqueables)
 *   Tomo II: Códice Mítico (Legendarios en 5 escalones de folklore: Arceus → Phione)
 *   Tomo III: Apéndice Negro (Expedientes UB clasificados estilo SCP)
 *   + Escaneo Biogeográfico de línea evolutiva completa (para Eviolite/NFE)
 * ============================================================================ */

export type ImperialRegionOrderId =
  | 'Galar'
  | 'Kalos'
  | 'Paldea'
  | 'Alola'
  | 'Teselia'
  | 'Sinnoh'
  | 'Johto'
  | 'Kanto'
  | 'Hoenn';

export const IMPERIAL_REGION_ORDER: ImperialRegionOrderId[] = [
  'Galar',
  'Kalos',
  'Paldea',
  'Alola',
  'Teselia',
  'Sinnoh',
  'Johto',
  'Kanto',
  'Hoenn',
];

export const IMPERIAL_REGION_RING_META: Record<
  ImperialRegionOrderId,
  { ring: string; crownBias: string; genNum: number }
> = {
  Galar: {
    ring: 'El Centro Imperial (Longitud 0°)',
    crownBias: 'Fauna civilizada y estándar de medida de la Real Sociedad de Wyndon.',
    genNum: 8,
  },
  Kalos: {
    ring: 'Anillo Vasallo Europeo',
    crownBias: 'Protectorado antiguo bajo supervisión de la Corona tras el Arma Definitiva.',
    genNum: 6,
  },
  Paldea: {
    ring: 'Anillo Vasallo Europeo',
    crownBias: 'Frontera sur no anexada; potencia vasalla con colonias propias en Mesoa.',
    genNum: 9,
  },
  Alola: {
    ring: 'Bloque Occidental de Ultramar',
    crownBias: 'Archipiélago estratégico catalogado con recelo por la CRU.',
    genNum: 7,
  },
  Teselia: {
    ring: 'Bloque Occidental de Ultramar',
    crownBias: 'Potencia rival de ultramar en conflicto permanente en la frontera con Aura (Orre).',
    genNum: 5,
  },
  Sinnoh: {
    ring: 'Bloque Oriental (Confederación)',
    crownBias: 'Provincia rebelde de supersticiones antiguas y mitología no reconocida.',
    genNum: 4,
  },
  Johto: {
    ring: 'Bloque Oriental (Confederación)',
    crownBias: 'Territorio tradicionalista bajo influencia de la Confederación Tohjo.',
    genNum: 2,
  },
  Kanto: {
    ring: 'Bloque Oriental (Confederación)',
    crownBias: 'Núcleo industrial oriental vigilado de cerca por la CRU.',
    genNum: 1,
  },
  Hoenn: {
    ring: 'El Fin del Mundo Conocido',
    crownBias: 'Región volcánica y remota relegada deliberadamente al último capítulo del libro.',
    genNum: 3,
  },
};

export interface ImperialMarginNote {
  species: string;
  region: ImperialRegionOrderId;
  crownPropaganda: string;
  marginAuthor: 'AZ' | 'Príncipe';
  marginNote: string;
}

export const FEATURED_FAUNA_PROPAGANDA: Record<string, ImperialMarginNote> = {
  copperajah: {
    species: 'Copperajah',
    region: 'Galar',
    crownPropaganda:
      'Bestia de carga traída de los territorios orientales de Tamra. Su fuerza bruta fue civilizada por los ingenieros de la Corona para levantar las metrópolis de Galar.',
    marginAuthor: 'AZ',
    marginNote:
      'Omiten que la Compañía Real de Ultramar saqueó manadas enteras de Tamra para construir las vías férreas de Wyndon.',
  },
  hawlucha: {
    species: 'Hawlucha',
    region: 'Kalos',
    crownPropaganda:
      'Especie belicosa originaria de las colonias de Mesoa, sometida durante la administración vasalla de Paldea. Se recomienda precaución: conserva instintos insurrectos.',
    marginAuthor: 'Príncipe',
    marginNote:
      'No son "insurrectos": defienden a sus pueblos y pelean con más honor que cualquier caballero de la corte.',
  },
  ludicolo: {
    species: 'Ludicolo',
    region: 'Hoenn',
    crownPropaganda:
      'Criatura ruidosa de humedales periféricos. Su tendencia festiva se considera impropia para el protocolo ceremonial de Wyndon.',
    marginAuthor: 'Príncipe',
    marginNote:
      'En Mesoa su danza mantiene vivos los canales de lluvia. Los académicos de Wyndon nunca salieron de su escritorio.',
  },
  corviknight: {
    species: 'Corviknight',
    region: 'Galar',
    crownPropaganda:
      'Orgullo aéreo del Imperio. Símbolo indiscutible del dominio comercial y del transporte de la Corona.',
    marginAuthor: 'AZ',
    marginNote:
      'Su blindaje natural fue perfeccionado para sobrevivir a las tormentas energéticas de la Primera Noche Oscura.',
  },
  ditto: {
    species: 'Ditto',
    region: 'Kanto',
    crownPropaganda:
      'Recurso genético bajo Monopolio Exclusivo de la Corona. Posesión no autorizada penada por el Consejo.',
    marginAuthor: 'AZ',
    marginNote:
      'Solo queda uno en el mundo libre de colapso celular, y la Corona construyó todo su poder económico sobre su espalda.',
  },
};

export type MythicFolkloreTier = 1 | 2 | 3 | 4 | 5;

export interface MythicCodexEntry {
  tier: MythicFolkloreTier;
  tierRoman: 'I' | 'II' | 'III' | 'IV' | 'V';
  tierName: string;
  species: string;
  region: ImperialRegionOrderId;
  crownPropaganda: string;
  marginAuthor: 'AZ' | 'Príncipe';
  marginNote: string;
}

export const MYTHIC_CODEX_TIERS: Record<
  MythicFolkloreTier,
  { roman: 'I' | 'II' | 'III' | 'IV' | 'V'; title: string; subtitle: string }
> = {
  1: { roman: 'I', title: 'El Absoluto', subtitle: 'El Génesis fuera del tiempo y la geografía' },
  2: { roman: 'II', title: 'Pilares de la Realidad', subtitle: 'Fuerzas cósmicas de espacio, tiempo y energía' },
  3: { roman: 'III', title: 'Deidades y Soberanos', subtitle: 'Guardianes mayores de reinos, sueños y clima' },
  4: { roman: 'IV', title: 'Bestias de Leyenda', subtitle: 'Fieras y guardianes terrenales de escala mortal' },
  5: { roman: 'V', title: 'Críptidos y Ecos', subtitle: 'Anomalías, experimentos y espíritus menores' },
};

export const MYTHIC_CODEX_ENTRIES: MythicCodexEntry[] = [
  // Escalón I: El Absoluto
  {
    tier: 1,
    tierRoman: 'I',
    tierName: 'El Absoluto',
    species: 'Arceus',
    region: 'Sinnoh',
    crownPropaganda:
      'Mito pagano de la provincia rebelde de Sinnoh; sin evidencia empírica registrada por la Real Sociedad.',
    marginAuthor: 'AZ',
    marginNote:
      'La Corona prefiere creer que el cielo está vacío porque un dios que mira desde arriba incomoda a un rey.',
  },
  // Escalón II: Pilares de la Realidad (Galar → Kalos → Paldea → Alola → Sinnoh → Hoenn)
  {
    tier: 2,
    tierRoman: 'II',
    tierName: 'Pilares de la Realidad',
    species: 'Eternatus',
    region: 'Galar',
    crownPropaganda:
      'Fenómeno energético ancestral domado por la sabiduría del Primer Rey para iluminar la prosperidad de Galar.',
    marginAuthor: 'AZ',
    marginNote:
      'No lo domaron. Lo encadenaron hambriento bajo el palacio mediante un pacto de sangre, y su energía es lo que hoy enciende sus estadios.',
  },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Xerneas', region: 'Kalos', crownPropaganda: 'Reliquia biológica vinculada a la antigua guerra de Kalos.', marginAuthor: 'AZ', marginNote: 'Su luz fue drenada para alimentar el Arma Definitiva hace 3,000 años.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Yveltal', region: 'Kalos', crownPropaganda: 'Amenaza de extinción registrada en crónicas de vasallaje.', marginAuthor: 'AZ', marginNote: 'El reverso exacto de la moneda que pagó Kalos.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Zygarde', region: 'Kalos', crownPropaganda: 'Anomalía celular subterránea sin utilidad industrial.', marginAuthor: 'AZ', marginNote: 'Vigila las grietas ecológicas cuando los reyes olvidan su lugar.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Terapagos', region: 'Paldea', crownPropaganda: 'Cristalización anómala del Cráter de Paldea.', marginAuthor: 'Príncipe', marginNote: 'La energía Tera que hoy se usa en torneos viene de su sueño roto.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Necrozma', region: 'Alola', crownPropaganda: 'Fenómeno lumínico hostil de ultramar.', marginAuthor: 'AZ', marginNote: 'Un devorador de luz que responde a las mismas brechas que Eternatus.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Solgaleo', region: 'Alola', crownPropaganda: 'Emisario solar de relatos insulares.', marginAuthor: 'Príncipe', marginNote: 'Viaja entre dimensiones como si fueran mares.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Lunala', region: 'Alola', crownPropaganda: 'Emisario lunar de relatos insulares.', marginAuthor: 'Príncipe', marginNote: 'Los navegantes antiguos le tenían más respeto que a la flota de Galar.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Dialga', region: 'Sinnoh', crownPropaganda: 'Folklore temporal de Sinnoh.', marginAuthor: 'AZ', marginNote: 'Ningún imperio sobrevive si intenta doblar el reloj.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Palkia', region: 'Sinnoh', crownPropaganda: 'Folklore espacial de Sinnoh.', marginAuthor: 'AZ', marginNote: 'Las brechas de Ultraentes son cicatrices sobre su dominio.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Giratina', region: 'Sinnoh', crownPropaganda: 'Entidad proscrita en manuscritos orientales.', marginAuthor: 'AZ', marginNote: 'Desterrado por violencia; ironía pura que Galar lo llame bárbaro.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Rayquaza', region: 'Hoenn', crownPropaganda: 'Serpiente estratosférica del fin del mundo conocido.', marginAuthor: 'Príncipe', marginNote: 'Vespera guarda su rastro para el desafío definitivo.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Groudon', region: 'Hoenn', crownPropaganda: 'Causa de inestabilidad tectónica en Hoenn.', marginAuthor: 'AZ', marginNote: 'La razón por la que la flota imperial jamás logró ocupar Hoenn.' },
  { tier: 2, tierRoman: 'II', tierName: 'Pilares de la Realidad', species: 'Kyogre', region: 'Hoenn', crownPropaganda: 'Anomalía oceánica de alto riesgo naval.', marginAuthor: 'AZ', marginNote: 'Hundió tres expediciones de la CRU sin siquiera despertar del todo.' },
  // Escalón III: Deidades y Soberanos
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Zacian', region: 'Galar', crownPropaganda: 'Espada fiel de la dinastía fundadora.', marginAuthor: 'AZ', marginNote: 'Debilitó a Eternatus hace 3,000 años; hoy desaparecida en manos clandestinas.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Zamazenta', region: 'Galar', crownPropaganda: 'Escudo protector del Trono de Wyndon.', marginAuthor: 'Príncipe', marginNote: 'Mi hermano corrompió su corazón con tecnología Shadow para blindar el golpe.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Calyrex', region: 'Galar', crownPropaganda: 'Antiguo monarca simbólico de las Nieves de la Corona.', marginAuthor: 'AZ', marginNote: 'Un rey que gobernaba dando cosechas, no cobrando tributos.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Reshiram', region: 'Teselia', crownPropaganda: 'Símbolo insurgente de la república de Teselia.', marginAuthor: 'Príncipe', marginNote: 'La verdad que nadie en Wyndon quiere escuchar.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Zekrom', region: 'Teselia', crownPropaganda: 'Símbolo ideológico de Teselia.', marginAuthor: 'Príncipe', marginNote: 'Idealismo que también se corrompió cuando Teselia abusó de Aura.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Darkrai', region: 'Sinnoh', crownPropaganda: 'Parásito onírico de puertos orientales.', marginAuthor: 'AZ', marginNote: 'No busca maldad; solo defiende su territorio con pesadillas.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Ho-Oh', region: 'Johto', crownPropaganda: 'Ave mítica de la Confederación Tohjo.', marginAuthor: 'AZ', marginNote: 'Solo aparece ante corazones que no buscan conquistar.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Lugia', region: 'Johto', crownPropaganda: 'Guardián abisal de corrientes marinas.', marginAuthor: 'Príncipe', marginNote: 'Los archivos de Orre mencionan un proyecto XD001 para corromperlo.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Mewtwo', region: 'Kanto', crownPropaganda: 'Experimento genético clasificado de Silph Co.', marginAuthor: 'AZ', marginNote: 'La primera prueba de que copiar a los dioses sale caro.' },
  { tier: 3, tierRoman: 'III', tierName: 'Deidades y Soberanos', species: 'Deoxys', region: 'Hoenn', crownPropaganda: 'Virus meteorítico de origen desconocido.', marginAuthor: 'Príncipe', marginNote: 'Incluso antes de los Ultraentes, el cielo ya nos vigilaba.' },
  // Escalón IV: Bestias de Leyenda
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Urshifu', region: 'Galar', crownPropaganda: 'Combatiente marcial traído de las montañas de Shentai.', marginAuthor: 'Príncipe', marginNote: 'Las guerras Shadow de la CRU están pudriendo sus templos.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Chien-Pao', region: 'Paldea', crownPropaganda: 'Reliquia maldita de comercio antiguo.', marginAuthor: 'AZ', marginNote: 'Nacida del rencor humano — el mismo veneno que los Pokémon Oscuros.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Koraidon', region: 'Paldea', crownPropaganda: 'Fiera prehistórica del Cráter.', marginAuthor: 'Príncipe', marginNote: 'Demasiado libre para llevar silla imperial.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Miraidon', region: 'Paldea', crownPropaganda: 'Máquina orgánica de voltaje extremo.', marginAuthor: 'Príncipe', marginNote: 'Despertó junto a los Paradox cuando Xurkitree abrió la brecha.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Regigigas', region: 'Sinnoh', crownPropaganda: 'Coloso dormido bajo santuarios antiguos.', marginAuthor: 'AZ', marginNote: 'Si despierta sin su letargo, mueve continentes enteros.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Suicune', region: 'Johto', crownPropaganda: 'Bestia purificadora de manantiales.', marginAuthor: 'Príncipe', marginNote: 'Ojalá pudiera limpiar los ríos envenenados de Vayra.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Zapdos', region: 'Kanto', crownPropaganda: 'Ave eléctrica de tormentas costeras.', marginAuthor: 'Príncipe', marginNote: 'Leyenda viva en los torneos de Orre Colosseum.' },
  { tier: 4, tierRoman: 'IV', tierName: 'Bestias de Leyenda', species: 'Latios', region: 'Hoenn', crownPropaganda: 'Avistamiento supersónico en aguas de Hoenn.', marginAuthor: 'Príncipe', marginNote: 'Vuela más rápido que cualquier escuadrón de Wyndon.' },
  // Escalón V: Críptidos y Ecos
  { tier: 5, tierRoman: 'V', tierName: 'Críptidos y Ecos', species: 'Kubfu', region: 'Galar', crownPropaganda: 'Cría marcial en custodia de dojos orientales.', marginAuthor: 'Príncipe', marginNote: 'Entrena con paciencia antes de elegir su camino.' },
  { tier: 5, tierRoman: 'V', tierName: 'Críptidos y Ecos', species: 'Type: Null', region: 'Alola', crownPropaganda: 'Prototipo sintético cazador de anomalías.', marginAuthor: 'AZ', marginNote: 'Creado para cazar Ultraentes con un casco que le aprisiona la mente.' },
  { tier: 5, tierRoman: 'V', tierName: 'Críptidos y Ecos', species: 'Victini', region: 'Teselia', crownPropaganda: 'Espíritu menor asociado a la suerte militar.', marginAuthor: 'AZ', marginNote: 'Ningún ejército merece monopolizar la victoria.' },
  { tier: 5, tierRoman: 'V', tierName: 'Críptidos y Ecos', species: 'Manaphy', region: 'Sinnoh', crownPropaganda: 'Príncipe menor de aguas profundas.', marginAuthor: 'Príncipe', marginNote: 'Al menos vive lejos de los puertos de la CRU.' },
  {
    tier: 5,
    tierRoman: 'V',
    tierName: 'Críptidos y Ecos',
    species: 'Phione',
    region: 'Sinnoh',
    crownPropaganda:
      'Anomalía marina menor de aguas orientales. Valor estratégico nulo; se conserva en el apéndice únicamente por su parentesco con Manaphy.',
    marginAuthor: 'Príncipe',
    marginNote: 'Al menos a este nadie intenta convertirlo en arma.',
  },
];

export interface UltraBeastDossier {
  code: string;
  species: string;
  chapterId: string;
  regionLabel: string;
  tramo: 1 | 2 | 3 | 4;
  threatLevel: 'CORONA-ALFA' | 'CORONA-OMEGA' | 'EXTINCIÓN';
  gimmickSummary: string;
  entourageSpecies: string[];
  classifiedLog: string;
}

export const BLACK_APPENDIX_UB_DOSSIERS: UltraBeastDossier[] = [
  {
    code: 'UB-09 Bloques',
    species: 'Stakataka',
    chapterId: 'ub-hunt-01-stakataka',
    regionLabel: 'Frontera de Kalos (Los Pirineos)',
    tramo: 1,
    threatLevel: 'CORONA-ALFA',
    gimmickSummary: 'Espacio Raro (Trick Room) permanente + séquito de muros de acero y roca.',
    entourageSpecies: ['Stakataka', 'Shuckle', 'Forretress', 'Bastiodon', 'Aggron', 'Garganacl'],
    classifiedLog: 'Bloquea el paso montañoso hacia Paldea. Los locales creen que es una fortaleza imperial viviente.',
  },
  {
    code: 'UB-03 Resplandor',
    species: 'Xurkitree',
    chapterId: 'ub-hunt-02-xurkitree',
    regionLabel: 'Paldea (Área Cero)',
    tramo: 1,
    threatLevel: 'CORONA-OMEGA',
    gimmickSummary: 'Campo Eléctrico permanente + Raichu-Alola (Surge Surfer) + Paradox del Futuro.',
    entourageSpecies: ['Xurkitree', 'Raichu-Alola', 'Iron Hands', 'Iron Thorns', 'Iron Boulder', 'Iron Valiant'],
    classifiedLog: 'Perforó el cráter de Paldea y despertó a las máquinas del futuro atrayéndolas con voltaje infinito.',
  },
  {
    code: 'UB-02 Elegancia',
    species: 'Pheromosa',
    chapterId: 'ub-hunt-03-pheromosa',
    regionLabel: 'Miraj / Kemetia (El Canal de Arena)',
    tramo: 2,
    threatLevel: 'CORONA-ALFA',
    gimmickSummary: 'Escuadrón Waifu (Tsareena bloquea prioridad + Mega-Lopunny + Mega-Gardevoir).',
    entourageSpecies: ['Pheromosa', 'Lopunny', 'Gardevoir', 'Tsareena', 'Lilligant-Hisui', 'Hatterene'],
    classifiedLog: 'Sus feromonas hipnotizaron a los Pokémon más elegantes de los palacios de Miraj.',
  },
  {
    code: 'UB-01 Parásito',
    species: 'Nihilego',
    chapterId: 'ub-hunt-04-nihilego',
    regionLabel: 'Isla Æos (Black Site de la CRU)',
    tramo: 2,
    threatLevel: 'CORONA-OMEGA',
    gimmickSummary: 'El Huésped: Dobles donde Nihilego cura/boostea/envenena mientras su huésped ataca como berserker.',
    entourageSpecies: ['Nihilego', 'Tyranitar', 'Toxapex', 'Clefable', 'Reuniclus', 'Muk-Alola'],
    classifiedLog: 'Origen del desastre moderno: experimentos de la CRU con Energía Æos y ADN del Último Ditto.',
  },
  {
    code: 'UB-07 Viscoso / Aguijón',
    species: 'Naganadel',
    chapterId: 'ub-hunt-05-naganadel',
    regionLabel: 'Vayra (Selvas del Monzón)',
    tramo: 3,
    threatLevel: 'CORONA-ALFA',
    gimmickSummary: 'Lluvia Ácida: 2× Púas Tóxicas T0 + Venoshock y Merciless.',
    entourageSpecies: ['Naganadel', 'Poipole', 'Toxapex', 'Glimmora', 'Salazzle', 'Scolipede'],
    classifiedLog: 'Nació en las selvas envenenadas por guerras proxy entre Galar y facciones locales.',
  },
  {
    code: 'UB-04 Tajo',
    species: 'Kartana',
    chapterId: 'ub-hunt-06-kartana',
    regionLabel: 'Shentai (Montañas de los Templos)',
    tramo: 3,
    threatLevel: 'EXTINCIÓN',
    gimmickSummary: 'Puzzle 1v1 con +6 Velocidad y +2 Ataque en Turno 0 (muerte instantánea).',
    entourageSpecies: ['Kartana'],
    classifiedLog: 'Una hoja de papel alienígena partiendo monasterios milenarios por la mitad.',
  },
  {
    code: 'UB-04 Cohete',
    species: 'Celesteela',
    chapterId: 'ub-hunt-07-celesteela',
    regionLabel: 'Confederación Tohjo (Bosques de Bambú)',
    tramo: 3,
    threatLevel: 'CORONA-ALFA',
    gimmickSummary: 'Leech Seed T0 + Stall aéreo/pesado (Skarmory, Corviknight, Ferrothorn, Toxapex).',
    entourageSpecies: ['Celesteela', 'Skarmory', 'Corviknight', 'Ferrothorn', 'Toxapex', 'Blissey'],
    classifiedLog: 'Los aldeanos creen que es un misil secreto de Galar a punto de despegar.',
  },
  {
    code: 'UB-02 Expansión',
    species: 'Buzzwole',
    chapterId: 'ub-hunt-08-buzzwole',
    regionLabel: 'Tarran (La Colonia Penal)',
    tramo: 3,
    threatLevel: 'CORONA-ALFA',
    gimmickSummary: 'Escuadrón Husbando / Gymbros (Mega-Gallade, Mega-Lucario, Incineroar, Conkeldurr, Urshifu).',
    entourageSpecies: ['Buzzwole', 'Gallade', 'Lucario', 'Incineroar', 'Conkeldurr', 'Urshifu'],
    classifiedLog: 'Aterrizó en la colonia penal y empezó a posar hasta que los Pokémon más mamados lo siguieron.',
  },
  {
    code: 'UB-05 Voracidad',
    species: 'Guzzlord',
    chapterId: 'ub-hunt-09-guzzlord',
    regionLabel: 'Aura (Orre)',
    tramo: 4,
    threatLevel: 'EXTINCIÓN',
    gimmickSummary: 'Raid Shadow Dobles: Guzzlord Oscuro + Cielo Oscuro + Ingrain + Aqua Ring T0 + 5 soportes.',
    entourageSpecies: ['Guzzlord', 'Comfey', 'Clefairy', 'Blissey', 'Alcremie', 'Grimmsnarl'],
    classifiedLog: 'Devoró un cargamento entero de Pokémon Oscuros de la CRU en Orre y mutó en un pozo corrupto.',
  },
  {
    code: 'UB-08 Explosivo',
    species: 'Blacephalon',
    chapterId: 'ub-hunt-10-blacephalon',
    regionLabel: 'Pokétopia (Coliseo Flotante del Atlántico)',
    tramo: 4,
    threatLevel: 'CORONA-OMEGA',
    gimmickSummary: 'Caos Explosivo: Mind Blown + Explosion / Misty Explosion / Aftermath.',
    entourageSpecies: ['Blacephalon', 'Electrode-Hisui', 'Glimmora', 'Drifblim', 'Garganacl', 'Glalie'],
    classifiedLog: 'Secuestró el casino flotante de los oligarcas de la CRU antes del regreso a Galar.',
  },
];

/**
 * Biogeographic Scanner: returns the FULL evolutionary line of any species
 * (pre-evolutions + base + evolutions) so Eviolite / NFE builds unlock alongside the gifted mon!
 */
export function getFullEvolutionLineSpecies(speciesName: string): string[] {
  const start = Dex.species.get(speciesName);
  if (!start.exists) return [speciesName];

  // Walk up to root prevo
  let root = start;
  let guard = 0;
  while (root.prevo && guard < 5) {
    const prev = Dex.species.get(root.prevo);
    if (!prev.exists) break;
    root = prev;
    guard++;
  }

  // BFS down all evos
  const result: string[] = [];
  const seen = new Set<string>();
  const queue = [root];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    const key = toID(cur.name);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cur.name);
    for (const evoName of cur.evos ?? []) {
      const evo = Dex.species.get(evoName);
      if (evo.exists && !seen.has(toID(evo.name))) {
        queue.push(evo);
      }
    }
  }
  return result;
}

/**
 * Maps a species generation to its Eurocentric Imperial Region order (0 = Galar .. 8 = Hoenn).
 * Regional forms (Alola/Galar/Hisui/Paldea) inherit their BASE species' region so they stay
 * grouped right alongside their original evolutionary line (e.g. Growlithe → Arcanine → Growlithe-Hisui → Arcanine-Hisui)
 * instead of hijacking the first 25 entries of Galar!
 */
export function getImperialRegionForSpecies(speciesName: string): {
  region: ImperialRegionOrderId;
  orderIndex: number;
} {
  const sp = Dex.species.get(speciesName);
  const baseSp = sp.exists && sp.baseSpecies ? Dex.species.get(sp.baseSpecies) : sp;
  const gen = baseSp.exists ? baseSp.gen : sp.exists ? sp.gen : 8;
  const genToRegion: Record<number, ImperialRegionOrderId> = {
    8: 'Galar',
    6: 'Kalos',
    9: 'Paldea',
    7: 'Alola',
    5: 'Teselia',
    4: 'Sinnoh',
    2: 'Johto',
    1: 'Kanto',
    3: 'Hoenn',
  };
  const region = genToRegion[gen] ?? 'Galar';
  return { region, orderIndex: IMPERIAL_REGION_ORDER.indexOf(region) };
}

/**
 * Computes regional shop discount (up to 15%) when the player clears regional missions.
 */
export function computeRegionalCompletionDiscount(completedRegionalCount: number): number {
  if (completedRegionalCount >= 8) return 0.15;
  if (completedRegionalCount >= 4) return 0.10;
  if (completedRegionalCount >= 2) return 0.05;
  return 0;
}

/* ============================================================================
 * POKÉDEX BIOGEOGRÁFICA COMPLETA (GEN 1–9 · 1,025+ ESPECIES)
 *   Combina datos completos de @pkmn/sim (Dex Nacional, Tipos, Base Stats, BST,
 *   Habilidades, Altura/Peso, Grupos Huevo, Color, Categoría) con:
 *     1) Región de desbloqueo in-game (WorldBlocId de los 18 bloques)
 *     2) Hábitat real en la Tierra del animal/criatura/objeto en que se basa
 *     3) Índice Imperial Eurocéntrico (Galar → Hoenn)
 * ============================================================================ */

export type RealWorldHabitatId =
  | 'british_isles'
  | 'western_europe'
  | 'iberia_mediterranean'
  | 'mesoamerica_caribbean'
  | 'amazon_neotropics'
  | 'andes_patagonia'
  | 'african_savanna_nile'
  | 'middle_east_desert'
  | 'indian_subcontinent'
  | 'southeast_asia_monsoon'
  | 'oceania_outback'
  | 'japanese_archipelago'
  | 'pacific_islands'
  | 'north_america'
  | 'arctic_boreal'
  | 'east_asia'
  | 'artificial_urban';

export const REAL_WORLD_HABITAT_META: Record<
  RealWorldHabitatId,
  { label: string; shortLabel: string; defaultBloc: WorldBlocId; emoji: string }
> = {
  british_isles: { label: 'Islas Británicas y Mar del Norte', shortLabel: 'Islas Británicas', defaultBloc: 'galar_empire', emoji: '🇬🇧' },
  western_europe: { label: 'Europa Occidental (Francia / Alpes)', shortLabel: 'Europa Occidental', defaultBloc: 'kalos', emoji: '🇫🇷' },
  iberia_mediterranean: { label: 'Península Ibérica y Mediterráneo', shortLabel: 'Iberia / Med.', defaultBloc: 'paldea', emoji: '🇪🇸' },
  mesoamerica_caribbean: { label: 'Mesoamérica y Caribe', shortLabel: 'Mesoamérica', defaultBloc: 'aztlan_caribe', emoji: '🇲🇽' },
  amazon_neotropics: { label: 'Selva Amazónica y Neotrópico', shortLabel: 'Amazonas', defaultBloc: 'amazonia_veracruz', emoji: '🌿' },
  andes_patagonia: { label: 'Cordillera de los Andes y Patagonia', shortLabel: 'Andes / Cono Sur', defaultBloc: 'andes_plata', emoji: '🏔️' },
  african_savanna_nile: { label: 'Sabana Africana, Sahel y Nilo', shortLabel: 'África / Sabana', defaultBloc: 'free_savanna', emoji: '🦁' },
  middle_east_desert: { label: 'Medio Oriente y Desiertos Áridos', shortLabel: 'Medio Oriente', defaultBloc: 'sand_crescent', emoji: '🏜️' },
  indian_subcontinent: { label: 'Subcontinente Indio y Bengala', shortLabel: 'India / Bengala', defaultBloc: 'poke_india', emoji: '🐘' },
  southeast_asia_monsoon: { label: 'Sudeste Asiático y Selvas del Monzón', shortLabel: 'Sudeste Asiático', defaultBloc: 'monsoon_archipelago', emoji: '🌧️' },
  oceania_outback: { label: 'Oceanía, Outback y Gran Barrera', shortLabel: 'Oceanía / Outback', defaultBloc: 'poke_australia', emoji: '🦘' },
  japanese_archipelago: { label: 'Archipiélago Japonés y Mares de Oriente', shortLabel: 'Japón / Oriente', defaultBloc: 'poke_japan', emoji: '⛩️' },
  pacific_islands: { label: 'Islas del Pacífico y Arrecifes Tropicales', shortLabel: 'Pacífico / Hawái', defaultBloc: 'alola', emoji: '🌺' },
  north_america: { label: 'Norteamérica (Praderas y Bosques)', shortLabel: 'Norteamérica', defaultBloc: 'unova', emoji: '🦅' },
  arctic_boreal: { label: 'Ártico, Tundra y Taiga Boreal', shortLabel: 'Ártico / Taiga', defaultBloc: 'poke_canada', emoji: '❄️' },
  east_asia: { label: 'Asia Oriental (China y Himalayas)', shortLabel: 'Asia Oriental', defaultBloc: 'poke_china', emoji: '🐉' },
  artificial_urban: { label: 'Entorno Artificial / Laboratorio / Urbano', shortLabel: 'Artificial / Urbano', defaultBloc: 'galar_empire', emoji: '⚙️' },
};

export const WORLD_BLOC_TO_HABITAT: Record<WorldBlocId, RealWorldHabitatId> = {
  galar_empire: 'british_isles',
  kalos: 'western_europe',
  paldea: 'iberia_mediterranean',
  aztlan_caribe: 'mesoamerica_caribbean',
  amazonia_veracruz: 'amazon_neotropics',
  andes_plata: 'andes_patagonia',
  poke_africa: 'african_savanna_nile',
  free_savanna: 'african_savanna_nile',
  sand_crescent: 'middle_east_desert',
  poke_india: 'indian_subcontinent',
  monsoon_archipelago: 'southeast_asia_monsoon',
  poke_australia: 'oceania_outback',
  poke_japan: 'japanese_archipelago',
  alola: 'pacific_islands',
  unova: 'north_america',
  poke_canada: 'arctic_boreal',
  northern_steppe: 'arctic_boreal',
  poke_china: 'east_asia',
};

export type PokedexSpeciesCategory =
  | 'Starter'
  | 'Baby'
  | 'Fossil'
  | 'Pseudo-Legendary'
  | 'Sub-Legendary'
  | 'Legendary'
  | 'Mythical'
  | 'Ultra Beast'
  | 'Paradox'
  | 'Estándar';

export interface FullImperialPokedexEntry {
  id: string;
  imperialNum: number;
  nationalNum: number;
  species: string;
  imperialRegion: ImperialRegionOrderId;
  gen: number;
  tome: 'fauna' | 'mythic' | 'ub';
  mythicTier?: MythicFolkloreTier;
  types: string[];
  baseStats: {
    hp: number;
    atk: number;
    def: number;
    spa: number;
    spd: number;
    spe: number;
    bst: number;
  };
  abilities: string[];
  hiddenAbility?: string;
  heightm: number;
  weightkg: number;
  eggGroups: string[];
  color: string;
  category: PokedexSpeciesCategory;
  worldBlocId: WorldBlocId;
  unlockRegionName: string;
  unlockRegionShort: string;
  realWorldHabitat: RealWorldHabitatId;
  realWorldHabitatLabel: string;
  animalBasis: string;
  isArtificial: boolean;
  crownPropaganda?: string;
  marginAuthor?: 'AZ' | 'Príncipe';
  marginNote?: string;
}

const STARTER_ROOT_IDS = new Set([
  'bulbasaur', 'charmander', 'squirtle',
  'chikorita', 'cyndaquil', 'totodile',
  'treecko', 'torchic', 'mudkip',
  'turtwig', 'chimchar', 'piplup',
  'snivy', 'tepig', 'oshawott',
  'chespin', 'fennekin', 'froakie',
  'rowlet', 'litten', 'popplio',
  'grookey', 'scorbunny', 'sobble',
  'sprigatito', 'fuecoco', 'quaxly',
  'pikachu', 'eevee',
]);

const FOSSIL_ROOT_IDS = new Set([
  'omanyte', 'kabuto', 'aerodactyl', 'lileep', 'anorith',
  'cranidos', 'shieldon', 'tirtouga', 'archen', 'tyrunt',
  'amaura', 'dracozolt', 'arctozolt', 'dracovish', 'arctovish',
]);

const PSEUDO_LEGENDARY_ROOT_IDS = new Set([
  'dratini', 'larvitar', 'bagon', 'beldum', 'gible',
  'deino', 'goomy', 'jangmoo', 'dreepy', 'frigibax',
]);

const BABY_SPECIES_IDS = new Set([
  'pichu', 'cleffa', 'igglybuff', 'togepi', 'tyrogue', 'smoochum', 'elekid', 'magby',
  'azurill', 'wynaut', 'budew', 'chingling', 'bonsly', 'mimejr', 'happiny', 'munchlax',
  'riolu', 'mantyke', 'toxel',
]);

const ARTIFICIAL_ROOT_IDS = new Set([
  'magnemite', 'voltorb', 'grimer', 'koffing', 'porygon', 'ditto', 'mewtwo',
  'unown', 'baltoy', 'castform', 'shuppet', 'beldum', 'bronzor', 'rotom',
  'trubbish', 'vanillite', 'klink', 'litwick', 'golett', 'genesect',
  'honedge', 'klefki', 'typenull', 'magearna', 'meltan', 'sinistea',
  'cufant', 'duraludon', 'varoom', 'gimmighoul', 'poltchageist',
]);

interface BioOverride {
  bloc: WorldBlocId;
  habitat: RealWorldHabitatId;
  basis: string;
}

/**
 * 1) Legendarios, Singulares y Ultraentes anclados estrictamente a su región canónica / lore.
 */
const CANONICAL_LEGENDARY_BLOC: Record<string, BioOverride> = {
  // Galar (Metrópoli)
  zacian: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Lobo artúrico de la Espada Real' },
  zamazenta: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Lobo artúrico del Escudo Real' },
  eternatus: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Dragón cósmico encadenado bajo Wyndon' },
  calyrex: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Rey ciervo de las Nieves de la Corona' },
  glastrier: { bloc: 'galar_empire', habitat: 'arctic_boreal', basis: 'Corcel glaciar de Galar' },
  spectrier: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Corcel espectral de Galar' },
  regieleki: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Gólem eléctrico de las ruinas de Galar' },
  regidrago: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Gólem dracónico de las ruinas de Galar' },
  // Shentai (Asia Oriental)
  kubfu: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Osezno marcial de los templos de Shentai' },
  urshifu: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Maestro oso de kung-fu de Shentai' },
  wochien: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Tablillas malditas de Asia Oriental' },
  chienpao: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Leopardo de las nieves y espada ritual' },
  tinglu: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Alce de vasija ceremonial ding' },
  chiyu: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Pez dorado de abalorios malditos' },
  tornadus: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Deidad del viento Fujin / genio oriental' },
  thundurus: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Deidad del trueno Raijin / genio oriental' },
  landorus: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Deidad de la fertilidad / tigre oriental' },
  enamorus: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Deidad primaveral / tortuga serpiente' },
  // Kalos
  xerneas: { bloc: 'kalos', habitat: 'western_europe', basis: 'Ciervo europeo de la vida eterna' },
  yveltal: { bloc: 'kalos', habitat: 'western_europe', basis: 'Ave rapaz mítica de la extinción' },
  zygarde: { bloc: 'kalos', habitat: 'western_europe', basis: 'Serpiente guardiana del ecosistema europeo' },
  diancie: { bloc: 'kalos', habitat: 'western_europe', basis: 'Princesa gema de las grutas de Kalos' },
  volcanion: { bloc: 'kalos', habitat: 'western_europe', basis: 'Bestia geotérmica de vapor' },
  // Paldea
  koraidon: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Dragón prehistórico del Cráter de Paldea' },
  miraidon: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Dragón bio-eléctrico del futuro' },
  terapagos: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Tortuga cristalina del Área Cero' },
  pecharunt: { bloc: 'paldea', habitat: 'japanese_archipelago', basis: 'Espíritu melocotón Momotaro' },
  // Alola
  tapukoko: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Espíritu guardián polinesio (Kū)' },
  tapulele: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Espíritu guardián polinesio (Kāne)' },
  tapubulu: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Espíritu guardián polinesio (Lono)' },
  tapufini: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Espíritu guardián polinesio (Kanaloa)' },
  cosmog: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Nebulosa interdimensional de Alola' },
  cosmoem: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Protoestrella de Alola' },
  solgaleo: { bloc: 'alola', habitat: 'pacific_islands', basis: 'León solar emisario del cosmos' },
  lunala: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Murciélago lunar emisario del cosmos' },
  necrozma: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Prisma devorador de luz' },
  typenull: { bloc: 'alola', habitat: 'artificial_urban', basis: 'Quimera sintética anti-Ultraentes' },
  silvally: { bloc: 'alola', habitat: 'artificial_urban', basis: 'Quimera sintética liberada' },
  magearna: { bloc: 'kalos', habitat: 'artificial_urban', basis: 'Autómata de relojería real' },
  marshadow: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Espíritu guerrero de las sombras' },
  zeraora: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Lince eléctrico de tormenta' },
  meltan: { bloc: 'galar_empire', habitat: 'artificial_urban', basis: 'Metal líquido experimental' },
  melmetal: { bloc: 'galar_empire', habitat: 'artificial_urban', basis: 'Coloso de metal líquido industrial' },
  // Ultra Beasts (anclados a su Cacería UB exacta)
  stakataka: { bloc: 'kalos', habitat: 'western_europe', basis: 'UB-09 Bloques · Fortaleza alienígena (Pirineos)' },
  xurkitree: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'UB-03 Resplandor · Cableado vivo (Área Cero)' },
  pheromosa: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'UB-02 Elegancia · Mantis/cucaracha alba (Miraj)' },
  nihilego: { bloc: 'galar_empire', habitat: 'artificial_urban', basis: 'UB-01 Parásito · Medusa de cristal (Isla Æos)' },
  poipole: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'UB-07 Viscoso · Aguijón tóxico (Vayra)' },
  naganadel: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'UB-07 Aguijón · Avispa dragón (Vayra)' },
  kartana: { bloc: 'poke_china', habitat: 'east_asia', basis: 'UB-04 Tajo · Origami letal (Shentai)' },
  celesteela: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'UB-04 Cohete · Bambú Kaguya (Tohjo)' },
  buzzwole: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'UB-02 Expansión · Mosquito colosal (Tarran)' },
  guzzlord: { bloc: 'unova', habitat: 'north_america', basis: 'UB-05 Voracidad · Pozo sin fondo (Aura/Orre)' },
  blacephalon: { bloc: 'galar_empire', habitat: 'artificial_urban', basis: 'UB-08 Explosivo · Arlequín pirotécnico (Pokétopia)' },
  // Teselia
  victini: { bloc: 'unova', habitat: 'north_america', basis: 'Espíritu de la victoria (Teselia)' },
  cobalion: { bloc: 'unova', habitat: 'north_america', basis: 'Antílope mosquetero de acero' },
  terrakion: { bloc: 'unova', habitat: 'north_america', basis: 'Buey mosquetero de roca' },
  virizion: { bloc: 'unova', habitat: 'north_america', basis: 'Gacela mosquetera de pradera' },
  keldeo: { bloc: 'unova', habitat: 'north_america', basis: 'Potro mosquetero de manantial' },
  reshiram: { bloc: 'unova', habitat: 'north_america', basis: 'Dragón blanco de la verdad' },
  zekrom: { bloc: 'unova', habitat: 'north_america', basis: 'Dragón negro de los ideales' },
  kyurem: { bloc: 'northern_steppe', habitat: 'arctic_boreal', basis: 'Cáscara glacial del dragón original' },
  meloetta: { bloc: 'unova', habitat: 'north_america', basis: 'Musa de la melodía y la danza' },
  genesect: { bloc: 'unova', habitat: 'artificial_urban', basis: 'Insecto paleozoico cibernetizado' },
  // Veridia / Amazonas & Medio Oriente
  mew: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Ancestro genético oculto en Guyana/Amazonas' },
  zarude: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Mandril/simio guardián de selva profunda' },
  hoopa: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Genio Djinn de anillos dimensionales' },
  // Confederación Tohjo (Kanto, Johto, Hoenn, Sinnoh, Kitakami)
  articuno: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Ave legendaria de ventisca boreal' },
  zapdos: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Ave del trueno de costas orientales' },
  moltres: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Ave fénix volcánica' },
  mewtwo: { bloc: 'poke_japan', habitat: 'artificial_urban', basis: 'Clon genético de Silph Co. / Isla Canela' },
  raikou: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Tigre dientes de sable del rayo' },
  entei: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'León guardián volcánico' },
  suicune: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Leopardo purificador de aguas' },
  lugia: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Guardián abisal de los mares de Tohjo' },
  hooh: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Fénix imperial Fenghuang de Johto' },
  celebi: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Espíritu guardián del bosque temporal' },
  regirock: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Gólem megalítico de roca' },
  regice: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Gólem antártico de hielo eterno' },
  registeel: { bloc: 'northern_steppe', habitat: 'arctic_boreal', basis: 'Gólem de aleación subterránea' },
  latias: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Dragón eón supersónico' },
  latios: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Dragón eón supersónico' },
  kyogre: { bloc: 'poke_japan', habitat: 'pacific_islands', basis: 'Orca primordial de los océanos' },
  groudon: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Behemot tectónico continental' },
  rayquaza: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Dragón estratosférico de Hoenn' },
  jirachi: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Estrella de los deseos (Tanabata)' },
  deoxys: { bloc: 'poke_japan', habitat: 'artificial_urban', basis: 'Virus espacial mutado por láser' },
  uxie: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Espíritu lacustre de la sabiduría' },
  mesprit: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Espíritu lacustre de la emoción' },
  azelf: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Espíritu lacustre de la voluntad' },
  dialga: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Deidad del tiempo de Sinnoh' },
  palkia: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Deidad del espacio de Sinnoh' },
  heatran: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Bestia magmática de Montaña Dura' },
  regigigas: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Titán creador de continentes' },
  giratina: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Dragón renegado del Mundo Distorsión' },
  cresselia: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Cisne lunar de los sueños' },
  phione: { bloc: 'poke_japan', habitat: 'pacific_islands', basis: 'Ángel marino (Clione) de aguas templadas' },
  manaphy: { bloc: 'poke_japan', habitat: 'pacific_islands', basis: 'Príncipe marino (Clione)' },
  darkrai: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Espíritu de las pesadillas (Isla Lunanueva)' },
  shaymin: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Erizo floral de gratitud' },
  arceus: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Deidad creadora del universo Pokémon' },
  okidogi: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Perro guardián de Kitakami' },
  munkidori: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Macaco táctico de Kitakami' },
  fezandipiti: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Faisán venenoso de Kitakami' },
  ogerpon: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Oni enmascarado de Kitakami' },
};

/**
 * 2) Mapeo biogeográfico por línea evolutiva raíz basado en el hábitat real del animal en la Tierra
 *    y alineado con el bloque regional donde se desbloquea en campaña.
 */
const ANIMAL_LINE_BIO_OVERRIDES: Record<string, BioOverride> = {
  // Oceanía / Tarran (poke_australia)
  kangaskhan: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Canguro marsupial del Outback' },
  komala: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Koala arborícola de eucalipto' },
  helioptile: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Lagarto con chorreras australiano' },
  mareanie: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Estrella corona de espinas (Gran Barrera)' },
  sandshrew: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Equidna / armadillo de desierto' },
  doduo: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Emú / ave corredora de llanura' },
  ekans: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Serpiente taipán / cobra venenosa' },
  spinarak: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Araña tejedora del Outback' },
  skorupi: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Escorpión árido venenoso' },
  salandit: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Salamandra/lagarto venenoso' },
  kecleon: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Camaleón críptico' },
  flittle: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Avestruz / casuario corredor' },
  orthworm: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Lombriz gigante de Gippsland' },
  // Subcontinente Indio / Tamra (poke_india)
  cufant: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Elefante indio (saqueado por la CRU)' },
  meditite: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Asceta yogui del subcontinente indio' },
  phanpy: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Elefante asiático blindado' },
  torkoal: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Tortuga carbonera de Tamra' },
  litten: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Tigre de Bengala de fuego' },
  zangoose: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Mangosta india' },
  seviper: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Víbora asiática' },
  yungoos: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Mangosta invasora' },
  abra: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Zorro/místico psíquico' },
  arrokuda: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Barracuda de costas índicas' },
  // Mesoamérica y Caribe / Mesoa (aztlan_caribe)
  mudkip: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Ajolote / pez del fango de humedales de Mesoa' },
  hawlucha: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Águila real y lucha libre mexicana' },
  lotad: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Nenúfar y danza de lluvia mesoamericana' },
  maractus: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Nopal / cactácea sonora' },
  wooper: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Ajolote de Xochimilco' },
  natu: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Quetzal y tótem solar' },
  sigilyph: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Geoglifo aéreo precolombino' },
  fuecoco: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Cocodrilo de pantano y Día de Muertos' },
  cacnea: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Cactus saguaro de desierto' },
  capsakid: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Chile habanero picante' },
  bramblin: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Planta rodadora de pradera seca' },
  flamigo: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Flamenco del Caribe' },
  zubat: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Murciélago vampiro de cenotes y cavernas' },
  krabby: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Cangrejo violinista del Caribe' },
  corphish: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Cangrejo de río americano' },
  cubone: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Cráneo ancestral de tierras áridas' },
  chatot: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Loro / guacamayo neotropical' },
  scraggy: { bloc: 'aztlan_caribe', habitat: 'mesoamerica_caribbean', basis: 'Lagarto mudapiel urbano' },
  // Más fauna terrestre realista distribuida por continentes (evitando saturar Tohjo)
  psyduck: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Ornitorrinco de ríos australianos' },
  chansey: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Marsupial protector de bolsa' },
  totodile: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Cocodrilo de agua salada (Outback)' },
  mareep: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Oveja merina eléctrica' },
  drowzee: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Tapir malayo devorador de sueños' },
  munna: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Tapir onírico del sudeste asiático' },
  torchic: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Gallo de combate del sudeste asiático' },
  oddish: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Mandrágora / Rafflesia de selva húmeda' },
  bellsprout: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Planta carnívora Nepenthes selvática' },
  exeggcute: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Palmera tropical neotropical' },
  chikorita: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Saurópodo herbívoro selvático' },
  carvanha: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Piraña del río Amazonas' },
  heracross: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Escarabajo hércules neotropical' },
  mankey: { bloc: 'poke_india', habitat: 'indian_subcontinent', basis: 'Macaco rhesus combativo' },
  growlithe: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Perro león guardián (Shisa / Fu)' },
  spinda: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Panda rojo mareado de bambú' },
  poochyena: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Hiena manchada de la sabana' },
  electrike: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Lobo / licaón eléctrico de llanura' },
  tauros: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Toro bravo ibérico / bisonte' },
  miltank: { bloc: 'kalos', habitat: 'western_europe', basis: 'Vaca lechera de praderas europeas' },
  ponyta: { bloc: 'northern_steppe', habitat: 'arctic_boreal', basis: 'Caballo salvaje de la estepa euroasiática' },
  pidgey: { bloc: 'kalos', habitat: 'western_europe', basis: 'Gorrión y halcón europeo' },
  starly: { bloc: 'unova', habitat: 'north_america', basis: 'Estornino / ave rapaz norteamericana' },
  taillow: { bloc: 'unova', habitat: 'north_america', basis: 'Golondrina migratoria americana' },
  spearow: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Caracara / ave rapaz de montaña' },
  geodude: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Roca mineral de cordillera' },
  onix: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Serpiente lítica de túneles andinos' },
  aron: { bloc: 'northern_steppe', habitat: 'arctic_boreal', basis: 'Bestia acorazada de minas de hierro' },
  houndour: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Dóberman / sabueso infernal mediterráneo' },
  murkrow: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Cuervo nocturno de bosques brumosos' },
  misdreavus: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Banshee / espíritu celta' },
  gastly: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Espectro de niebla industrial' },
  clefairy: { bloc: 'kalos', habitat: 'western_europe', basis: 'Duende lunar de colinas europeas' },
  ralts: { bloc: 'kalos', habitat: 'western_europe', basis: 'Danzarina psíquica de cortes europeas' },
  bagon: { bloc: 'kalos', habitat: 'western_europe', basis: 'Dragón clásico europeo alado' },
  absol: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Bestia presagio de altas cumbres' },
  snorlax: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Oso hibernante gigante de taiga' },
  lapras: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Plesiosaurio del Lago Ness (Escocia)' },
  squirtle: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Tortuga marina del Pacífico' },
  charmander: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Salamandra de fuego mediterránea' },
  wailmer: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Ballena azul del Pacífico' },
  sharpedo: { bloc: 'poke_australia', habitat: 'oceania_outback', basis: 'Tiburón blanco de arrecifes australianos' },
  wingull: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Gaviota y pelícano de costas atlánticas' },
  roselia: { bloc: 'kalos', habitat: 'western_europe', basis: 'Rosa de jardines franceses' },
  // Amazonas / Veridia (amazonia_veracruz)
  slakoth: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Perezoso gigante neotropical' },
  tropius: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Saurópodo bananero de selva' },
  pikipek: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Tucán y pájaro carpintero tropical' },
  oranguru: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Primate sabio de dosel selvático' },
  passimian: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Lémur/primate gregario de selva' },
  grookey: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Simio percusionista de selva' },
  bounsweet: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Mangostán tropical' },
  fomantis: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Mantis orquídea selvática' },
  aipom: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Mono araña neotropical' },
  bulbasaur: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Anfibio floral de selva húmeda' },
  treecko: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Gecko arborícola tropical' },
  // Andes y Cono Sur / Cordelia (andes_plata)
  skarmory: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Cóndor andino de acero' },
  piplup: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Pingüino emperador / de Magallanes' },
  eiscue: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Pingüino subantártico' },
  nosepass: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Moái magnético del Pacífico Sur' },
  nacli: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Cristal de sal (Salar de Uyuni)' },
  larvitar: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Coloso de alta montaña rocosa' },
  gligar: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Escorpión planeador de cañón' },
  glimmet: { bloc: 'andes_plata', habitat: 'andes_patagonia', basis: 'Mineral cristalino subterráneo' },
  // África — Sabana y Nilo (free_savanna / poke_africa)
  litleo: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'León africano de la sabana' },
  hippopotas: { bloc: 'poke_africa', habitat: 'african_savanna_nile', basis: 'Hipopótamo de arena y río' },
  girafarig: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Jirafa de la sabana' },
  blitzle: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Cebra eléctrica de llanura' },
  sandile: { bloc: 'poke_africa', habitat: 'african_savanna_nile', basis: 'Cocodrilo del Nilo / gavial' },
  yamask: { bloc: 'poke_africa', habitat: 'african_savanna_nile', basis: 'Máscara funeraria y sarcófago egipcio' },
  riolu: { bloc: 'poke_africa', habitat: 'african_savanna_nile', basis: 'Chacal egipcio (Anubis)' },
  shinx: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Lince/león eléctrico' },
  vullaby: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Buitre carroñero de sabana' },
  rhyhorn: { bloc: 'free_savanna', habitat: 'african_savanna_nile', basis: 'Rinoceronte acorazado' },
  rellor: { bloc: 'poke_africa', habitat: 'african_savanna_nile', basis: 'Escarabajo pelotero sagrado (Khepri)' },
  // Medio Oriente / Miraj (sand_crescent)
  numel: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Dromedario / camello bactriano' },
  silicobra: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Víbora cornuda del desierto' },
  darumaka: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Simio térmico de dunas' },
  trapinch: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Hormiga león de arenas' },
  gible: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Tiburón terrestre de cañón árido' },
  baltoy: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Ídolo de arcilla antiguo' },
  // Asia Oriental / Shentai (poke_china)
  pancham: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Oso panda gigante' },
  mienfoo: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Armiño de artes marciales' },
  dratini: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Dragón serpiente oriental' },
  tepig: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Jabalí guerrero (Zhu Bajie)' },
  chimchar: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Rey Mono (Sun Wukong)' },
  vulpix: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Zorro de nueve colas (Huli Jing / Kitsune)' },
  drampa: { bloc: 'poke_china', habitat: 'east_asia', basis: 'Dragón anciano de montaña' },
  // Sudeste Asiático / Vayra (monsoon_archipelago)
  croagunk: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Rana dardo venenosa de monzón' },
  feebas: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Serpiente marina / pez remo' },
  foongus: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Hongo húmedo de jungla' },
  jangmoo: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Dragón escamoso de archipiélago' },
  shroomish: { bloc: 'monsoon_archipelago', habitat: 'southeast_asia_monsoon', basis: 'Hongo boxeador de bosque lluvioso' },
  // Ártico y Taiga / Borelia & Kovaria (poke_canada / northern_steppe)
  cubchoo: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Oso polar ártico' },
  spheal: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Morsa y foca polar' },
  swinub: { bloc: 'northern_steppe', habitat: 'arctic_boreal', basis: 'Mamut lanudo de la estepa' },
  cryogonal: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Cristal de nieve boreal' },
  cetoddle: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Ballena terrestre ártica' },
  frigibax: { bloc: 'northern_steppe', habitat: 'arctic_boreal', basis: 'Dragón glacial de tundra' },
  snover: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Abeto nevado de taiga' },
  teddiursa: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Oso grizzly / pardo boreal' },
  bidoof: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Castor norteamericano' },
  stantler: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Reno / alce boreal' },
  bergmite: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Iceberg ártico' },
  seel: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Foca y dugongo boreal' },
  snom: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Polilla glaciar de tundra' },
  // Norteamérica / Teselia (unova)
  rufflet: { bloc: 'unova', habitat: 'north_america', basis: 'Águila calva norteamericana' },
  bouffalant: { bloc: 'unova', habitat: 'north_america', basis: 'Bisonte americano de las praderas' },
  patrat: { bloc: 'unova', habitat: 'north_america', basis: 'Perro de la pradera' },
  deerling: { bloc: 'unova', habitat: 'north_america', basis: 'Ciervo de cola blanca' },
  drilbur: { bloc: 'unova', habitat: 'north_america', basis: 'Topo excavador de túneles' },
  cottonee: { bloc: 'unova', habitat: 'north_america', basis: 'Semilla de algodón / diente de león' },
  larvesta: { bloc: 'unova', habitat: 'north_america', basis: 'Polilla solar (Saturniidae)' },
  deino: { bloc: 'unova', habitat: 'north_america', basis: 'Hidra dracónica de cuevas' },
  zorua: { bloc: 'unova', habitat: 'north_america', basis: 'Zorro ilusionista de bosques' },
  // Reino Unido / Galar (galar_empire)
  rookidee: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Cuervo real de la Torre de Londres' },
  wooloo: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Oveja de las Tierras Altas' },
  yamper: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Corgi galés de la Corona' },
  nickit: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Zorro rojo británico' },
  impidimp: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Duende/goblin del folklore celta' },
  dreepy: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Diplocaulus espectral y caza furtivo' },
  rolycoly: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Carbón de la Revolución Industrial' },
  toxel: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Salamandra punk británica' },
  sinistea: { bloc: 'galar_empire', habitat: 'artificial_urban', basis: 'Té negro encantado de Wyndon' },
  ditto: { bloc: 'galar_empire', habitat: 'artificial_urban', basis: 'Monopolio genético del Último Ditto (CRU)' },
  // Francia / Kalos (kalos)
  furfrou: { bloc: 'kalos', habitat: 'western_europe', basis: 'Caniche francés de salón' },
  klefki: { bloc: 'kalos', habitat: 'artificial_urban', basis: 'Llavero feérico de castillos' },
  flabebe: { bloc: 'kalos', habitat: 'western_europe', basis: 'Hada floral europea' },
  honedge: { bloc: 'kalos', habitat: 'artificial_urban', basis: 'Espada y escudo medieval encantados' },
  fletchling: { bloc: 'kalos', habitat: 'western_europe', basis: 'Petirrojo y halcón peregrino' },
  froakie: { bloc: 'kalos', habitat: 'western_europe', basis: 'Rana ninja de estanques' },
  skiddo: { bloc: 'kalos', habitat: 'western_europe', basis: 'Cabra montesa alpina' },
  smeargle: { bloc: 'kalos', habitat: 'western_europe', basis: 'Beagle pintor bohemio' },
  // Iberia / Paldea (paldea)
  lechonk: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Cerdo ibérico de dehesa' },
  smoliv: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Olivo mediterráneo' },
  fidough: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Perro panadero de masa madre' },
  sprigatito: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Lince ibérico / gato floral' },
  quaxly: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Pato bailarín ibérico' },
  charcadet: { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: 'Escudero de armadura flamígera' },
  gimmighoul: { bloc: 'paldea', habitat: 'artificial_urban', basis: 'Cofre de doblones encantado' },
  varoom: { bloc: 'paldea', habitat: 'artificial_urban', basis: 'Motor de combustión viviente' },
  // Pacífico / Alola (alola)
  comfey: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Guirnalda lei hawaiana' },
  rowlet: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Lechuza pueo hawaiana' },
  popplio: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Foca monje hawaiana / sirena' },
  cutiefly: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Mosca abeja tropical' },
  wishiwashi: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Cardumen de sardinas del Pacífico' },
  dewpider: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Araña acuática de burbuja' },
  mimikyu: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Entidad disfrazada de trapo' },
  // Japón / Tohjo (poke_japan)
  pikachu: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Pika / roedor eléctrico de Tohjo' },
  eevee: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Zorro fénec adaptable de Tohjo' },
  magikarp: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Carpa koi y leyenda de la Puerta del Dragón' },
  pawniard: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Samurái / shogun de acero' },
  nincada: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Cigarra ninja de bosques orientales' },
  duskull: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Yokai linterna/espectro' },
  porygon: { bloc: 'poke_japan', habitat: 'artificial_urban', basis: 'Software poligonal de Silph Co.' },
  magnemite: { bloc: 'poke_japan', habitat: 'artificial_urban', basis: 'Unidad electromagnética industrial' },
  rotom: { bloc: 'poke_japan', habitat: 'artificial_urban', basis: 'Plasma eléctrico de electrodomésticos' },
  beldum: { bloc: 'poke_japan', habitat: 'artificial_urban', basis: 'Supercomputadora metálica (Devon)' },
};

let cachedFullImperialDex: FullImperialPokedexEntry[] | null = null;

function getRootSpeciesId(speciesName: string): string {
  let cur = Dex.species.get(speciesName);
  let guard = 0;
  while (cur.exists && cur.prevo && guard < 5) {
    const prev = Dex.species.get(cur.prevo);
    if (!prev.exists) break;
    cur = prev;
    guard++;
  }
  return toID(cur.baseSpecies || cur.name);
}

function classifyPokedexCategory(sp: ReturnType<typeof Dex.species.get>, rootId: string): PokedexSpeciesCategory {
  const tags = sp.tags ?? [];
  if (tags.includes('Ultra Beast')) return 'Ultra Beast';
  if (tags.includes('Paradox')) return 'Paradox';
  if (tags.includes('Mythical')) return 'Mythical';
  if (tags.includes('Restricted Legendary')) return 'Legendary';
  if (tags.includes('Sub-Legendary')) return 'Sub-Legendary';
  if (PSEUDO_LEGENDARY_ROOT_IDS.has(rootId)) return 'Pseudo-Legendary';
  if (FOSSIL_ROOT_IDS.has(rootId)) return 'Fossil';
  if (STARTER_ROOT_IDS.has(rootId)) return 'Starter';
  if (BABY_SPECIES_IDS.has(toID(sp.name))) return 'Baby';
  return 'Estándar';
}

function buildShopSpeciesToBlocMap(): Map<string, WorldBlocId> {
  const map = new Map<string, WorldBlocId>();
  for (const [blocId, pool] of Object.entries(REGIONAL_FAUNA_POOLS) as Array<[WorldBlocId, Array<{ species: string }>]>) {
    for (const item of pool) {
      const spId = toID(item.species);
      if (!map.has(spId)) map.set(spId, blocId);
      const rootId = getRootSpeciesId(item.species);
      if (!map.has(rootId)) map.set(rootId, blocId);
    }
  }
  return map;
}

const EEVEE_BIOME_OVERRIDES: Record<string, BioOverride> = {
  eevee: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Zorro fénec adaptable de Tohjo' },
  vaporeon: { bloc: 'alola', habitat: 'pacific_islands', basis: 'Evolución acuática de arrecifes del Pacífico' },
  jolteon: { bloc: 'unova', habitat: 'north_america', basis: 'Evolución eléctrica de praderas tormentosas' },
  flareon: { bloc: 'sand_crescent', habitat: 'middle_east_desert', basis: 'Evolución ígnea de dunas áridas' },
  espeon: { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: 'Gato solar psíquico (Nekomata)' },
  umbreon: { bloc: 'galar_empire', habitat: 'british_isles', basis: 'Zorro nocturno de bosques brumosos' },
  leafeon: { bloc: 'amazonia_veracruz', habitat: 'amazon_neotropics', basis: 'Evolución fotosintética de selva tropical' },
  glaceon: { bloc: 'poke_canada', habitat: 'arctic_boreal', basis: 'Zorro ártico de tundra boreal' },
  sylveon: { bloc: 'kalos', habitat: 'western_europe', basis: 'Hada de lazos de cortes europeas' },
};

const TIER_2_PILLARS = new Set([
  'eternatus', 'xerneas', 'yveltal', 'zygarde', 'terapagos',
  'necrozma', 'solgaleo', 'lunala', 'dialga', 'palkia', 'giratina',
  'rayquaza', 'groudon', 'kyogre',
]);

const TIER_3_SOVEREIGNS = new Set([
  'zacian', 'zamazenta', 'calyrex', 'reshiram', 'zekrom', 'kyurem',
  'hooh', 'lugia', 'mewtwo', 'deoxys', 'darkrai', 'cresselia',
  'mew', 'celebi', 'jirachi', 'hoopa', 'koraidon', 'miraidon',
]);

const TIER_5_CRYPTIDS = new Set([
  'kubfu', 'typenull', 'silvally', 'cosmog', 'cosmoem',
  'victini', 'keldeo', 'meloetta', 'genesect', 'magearna',
  'meltan', 'melmetal', 'shaymin', 'manaphy', 'phione', 'pecharunt',
]);

function resolveMythicFolkloreTier(
  sp: ReturnType<typeof Dex.species.get>,
  mythicMap: Map<string, MythicCodexEntry>
): MythicFolkloreTier {
  const id = toID(sp.name);
  const baseId = toID(sp.baseSpecies || sp.name);
  const curated = mythicMap.get(id) ?? mythicMap.get(baseId);
  if (curated) return curated.tier;
  if (baseId === 'arceus') return 1;
  if (TIER_2_PILLARS.has(baseId)) return 2;
  if (TIER_3_SOVEREIGNS.has(baseId)) return 3;
  if (TIER_5_CRYPTIDS.has(baseId)) return 5;
  return 4;
}

let cachedRootBioOverrideMap: Map<string, BioOverride> | null = null;

function getRootBioOverrideMap(): Map<string, BioOverride> {
  if (cachedRootBioOverrideMap) return cachedRootBioOverrideMap;
  const map = new Map<string, BioOverride>();
  for (const [key, val] of Object.entries(ANIMAL_LINE_BIO_OVERRIDES)) {
    const rootId = getRootSpeciesId(key);
    if (!map.has(rootId)) map.set(rootId, val);
    if (!map.has(key)) map.set(key, val);
  }
  cachedRootBioOverrideMap = map;
  return map;
}

function resolveBiogeography(
  sp: ReturnType<typeof Dex.species.get>,
  rootId: string,
  category: PokedexSpeciesCategory,
  shopBlocMap: Map<string, WorldBlocId>,
): BioOverride & { isArtificial: boolean } {
  const id = toID(sp.name);
  const baseId = toID(sp.baseSpecies || sp.name);
  const rootSp = Dex.species.get(rootId);
  const effectiveSp = rootSp.exists ? rootSp : sp;
  const isArtificial = ARTIFICIAL_ROOT_IDS.has(rootId) || ARTIFICIAL_ROOT_IDS.has(baseId);

  // 1. Canonical Legendaries / Mythicals / Ultra Beasts
  const legendOverride = CANONICAL_LEGENDARY_BLOC[id] ?? CANONICAL_LEGENDARY_BLOC[baseId] ?? CANONICAL_LEGENDARY_BLOC[rootId];
  if (legendOverride) {
    return { ...legendOverride, isArtificial };
  }

  // Paradox Pokémon → Paldea (Área Cero)
  if (category === 'Paradox') {
    return {
      bloc: 'paldea',
      habitat: 'iberia_mediterranean',
      basis: 'Anomalía temporal del Cráter de Paldea (Área Cero)',
      isArtificial: sp.name.startsWith('Iron '),
    };
  }

  // Regional forms override (Alola / Galar / Hisui / Paldea)
  if (sp.forme === 'Alola') {
    return { bloc: 'alola', habitat: 'pacific_islands', basis: `Forma insular de Alola (${sp.types.join('/')})`, isArtificial };
  }
  if (sp.forme === 'Galar') {
    return { bloc: 'galar_empire', habitat: 'british_isles', basis: `Forma metropolitana de Galar (${sp.types.join('/')})`, isArtificial };
  }
  if (sp.forme === 'Hisui') {
    return { bloc: 'poke_japan', habitat: 'japanese_archipelago', basis: `Forma ancestral de Hisui/Tohjo (${sp.types.join('/')})`, isArtificial };
  }
  if (sp.forme === 'Paldea') {
    return { bloc: 'paldea', habitat: 'iberia_mediterranean', basis: `Forma regional de Paldea (${sp.types.join('/')})`, isArtificial };
  }

  // Eevee evolutionary line exception: each Eeveelution adapts to its elemental Earth biome!
  if (rootId === 'eevee' && EEVEE_BIOME_OVERRIDES[baseId]) {
    return { ...EEVEE_BIOME_OVERRIDES[baseId], isArtificial: false };
  }

  // 2. Curated Animal-Basis Evolution-Line Override (indexed by rootId so baby/mid/final ALL share 1 region!)
  const rootBioMap = getRootBioOverrideMap();
  const animalOverride = rootBioMap.get(rootId) ?? rootBioMap.get(baseId) ?? rootBioMap.get(id);
  if (animalOverride) {
    return { ...animalOverride, isArtificial };
  }

  // 3. Exact Shop Regional Fauna Pool match (keyed by rootId first so pre-evo & evo NEVER split regions!)
  const shopBloc = shopBlocMap.get(rootId) ?? shopBlocMap.get(baseId) ?? shopBlocMap.get(id);
  if (shopBloc) {
    const habitat = isArtificial ? 'artificial_urban' : WORLD_BLOC_TO_HABITAT[shopBloc];
    return {
      bloc: shopBloc,
      habitat,
      basis: isArtificial
        ? `Constructo / objeto regional (${sp.types.join('/')})`
        : `Fauna ${sp.types.join('/')} del bioma ${REAL_WORLD_HABITAT_META[habitat].shortLabel}`,
      isArtificial,
    };
  }

  // 4. Deterministic Biome + Type distribution computed on ROOT species (`effectiveSp`)
  //    so 100% of every evolutionary line (e.g. Chewtle → Drednaw) shares the EXACT SAME region!
  const types = effectiveSp.types;
  const num = effectiveSp.num;
  const gen = effectiveSp.gen;
  let bloc: WorldBlocId;
  if (types.includes('Ice')) {
    bloc = num % 2 === 0 ? 'poke_canada' : 'northern_steppe';
  } else if (types.includes('Ground') || (types.includes('Rock') && category !== 'Fossil')) {
    bloc = num % 3 === 0 ? 'sand_crescent' : num % 3 === 1 ? 'andes_plata' : 'poke_africa';
  } else if (category === 'Fossil') {
    const fossilBlocs: WorldBlocId[] = ['andes_plata', 'poke_africa', 'sand_crescent', 'poke_canada', 'galar_empire'];
    bloc = fossilBlocs[num % fossilBlocs.length];
  } else if (isArtificial) {
    const artBlocs: WorldBlocId[] = ['galar_empire', 'unova', 'kalos', 'northern_steppe', 'poke_japan'];
    bloc = artBlocs[num % artBlocs.length];
  } else if (gen === 8) {
    bloc = 'galar_empire';
  } else if (gen === 6) {
    bloc = 'kalos';
  } else if (gen === 9) {
    bloc = 'paldea';
  } else if (gen === 7) {
    bloc = 'alola';
  } else if (gen === 5) {
    bloc = 'unova';
  } else if (types.includes('Grass') || types.includes('Bug')) {
    bloc = num % 3 === 0 ? 'amazonia_veracruz' : num % 3 === 1 ? 'monsoon_archipelago' : 'aztlan_caribe';
  } else if (types.includes('Water')) {
    const waterBlocs: WorldBlocId[] = ['poke_australia', 'alola', 'aztlan_caribe', 'monsoon_archipelago', 'poke_japan'];
    bloc = waterBlocs[num % waterBlocs.length];
  } else if (types.includes('Fire') || types.includes('Fighting')) {
    const fireBlocs: WorldBlocId[] = ['poke_india', 'poke_china', 'free_savanna', 'sand_crescent'];
    bloc = fireBlocs[num % fireBlocs.length];
  } else if (types.includes('Poison') || types.includes('Dark')) {
    const darkBlocs: WorldBlocId[] = ['monsoon_archipelago', 'poke_australia', 'sand_crescent', 'galar_empire'];
    bloc = darkBlocs[num % darkBlocs.length];
  } else if (types.includes('Psychic') || types.includes('Fairy')) {
    const mysticBlocs: WorldBlocId[] = ['kalos', 'poke_india', 'poke_china', 'aztlan_caribe'];
    bloc = mysticBlocs[num % mysticBlocs.length];
  } else if (types.includes('Ghost') || types.includes('Dragon')) {
    const dracoBlocs: WorldBlocId[] = ['aztlan_caribe', 'poke_china', 'andes_plata', 'poke_japan'];
    bloc = dracoBlocs[num % dracoBlocs.length];
  } else if (types.includes('Electric') || types.includes('Steel')) {
    const techBlocs: WorldBlocId[] = ['unova', 'northern_steppe', 'galar_empire', 'free_savanna'];
    bloc = techBlocs[num % techBlocs.length];
  } else {
    const globalPlains: WorldBlocId[] = [
      'unova',
      'free_savanna',
      'kalos',
      'paldea',
      'poke_australia',
      'poke_canada',
      'andes_plata',
      'poke_india',
      'poke_china',
      'poke_japan',
    ];
    bloc = globalPlains[num % globalPlains.length];
  }

  const habitat = isArtificial ? 'artificial_urban' : WORLD_BLOC_TO_HABITAT[bloc];
  return {
    bloc,
    habitat,
    basis: isArtificial
      ? `Entidad artificial / urbana (${sp.types.join('/')})`
      : `Fauna ${sp.types.join('/')} · ${REAL_WORLD_HABITAT_META[habitat].shortLabel}`,
    isArtificial,
  };
}

/**
 * Returns the complete Gen 1–9 Biogeographic Imperial Pokédex (~1,080 entries: all 1,025 base
 * species + regional Alola/Galar/Hisui/Paldea formes), ordered by the Eurocentric Imperial Index
 * (Galar → Kalos → Paldea → Alola → Teselia → Sinnoh → Johto → Kanto → Hoenn).
 */
export function getFullImperialPokedexEntries(): FullImperialPokedexEntry[] {
  if (cachedFullImperialDex) return cachedFullImperialDex;

  const blocById = new Map(WORLD_BLOCS.map((b) => [b.id, b]));
  const shopBlocMap = buildShopSpeciesToBlocMap();
  const mythicMap = new Map(MYTHIC_CODEX_ENTRIES.map((m) => [toID(m.species), m]));
  const allowedFormes = new Set(['Alola', 'Galar', 'Hisui', 'Paldea']);

  const rawEntries: Array<
    Omit<FullImperialPokedexEntry, 'imperialNum'> & {
      orderIndex: number;
      lineAnchorNum: number;
      formeRank: number;
    }
  > = [];

  const formeRankMap: Record<string, number> = {
    '': 0,
    Alola: 1,
    Galar: 2,
    Hisui: 3,
    Paldea: 4,
  };

  for (const sp of Dex.species.all()) {
    if (!sp.exists || sp.num <= 0) continue;
    if (sp.isNonstandard === 'CAP' || sp.isNonstandard === 'Custom' || sp.isNonstandard === 'LGPE') continue;
    // Include all base species + major regional formes (skip cosmetic/battle-only clutter)
    if (sp.forme && !allowedFormes.has(sp.forme)) continue;

    const id = toID(sp.name);
    const rootId = getRootSpeciesId(sp.name);
    const rootSp = Dex.species.get(rootId);
    const { region: imperialRegion, orderIndex } = getImperialRegionForSpecies(sp.name);
    const rootRegion = rootSp.exists ? getImperialRegionForSpecies(rootSp.name).orderIndex : orderIndex;
    // Anchor regional forms to their same-region evolutionary line so e.g.
    // Growlithe → Arcanine → Growlithe-Hisui → Arcanine-Hisui appear cleanly together!
    const lineAnchorNum = rootSp.exists && rootRegion === orderIndex ? rootSp.num : sp.num;
    const formeRank = formeRankMap[sp.forme ?? ''] ?? 5;
    const category = classifyPokedexCategory(sp, rootId);
    const bio = resolveBiogeography(sp, rootId, category, shopBlocMap);
    const blocDef = blocById.get(bio.bloc);

    const abilities: string[] = [];
    if (sp.abilities['0']) abilities.push(sp.abilities['0']);
    if (sp.abilities['1']) abilities.push(sp.abilities['1']);
    const hiddenAbility = sp.abilities['H'] || undefined;

    const bst =
      sp.baseStats.hp +
      sp.baseStats.atk +
      sp.baseStats.def +
      sp.baseStats.spa +
      sp.baseStats.spd +
      sp.baseStats.spe;

    const featured = FEATURED_FAUNA_PROPAGANDA[id] ?? FEATURED_FAUNA_PROPAGANDA[toID(sp.baseSpecies || sp.name)];
    const mythic = mythicMap.get(id) ?? mythicMap.get(toID(sp.baseSpecies || sp.name));
    const tome: 'fauna' | 'mythic' | 'ub' =
      category === 'Ultra Beast'
        ? 'ub'
        : category === 'Legendary' || category === 'Sub-Legendary' || category === 'Mythical'
          ? 'mythic'
          : 'fauna';
    const mythicTier = tome === 'mythic' ? resolveMythicFolkloreTier(sp, mythicMap) : undefined;

    rawEntries.push({
      id,
      nationalNum: sp.num,
      species: sp.name,
      imperialRegion,
      orderIndex,
      lineAnchorNum,
      formeRank,
      gen: sp.gen,
      tome,
      mythicTier,
      types: [...sp.types],
      baseStats: {
        hp: sp.baseStats.hp,
        atk: sp.baseStats.atk,
        def: sp.baseStats.def,
        spa: sp.baseStats.spa,
        spd: sp.baseStats.spd,
        spe: sp.baseStats.spe,
        bst,
      },
      abilities,
      hiddenAbility,
      heightm: sp.heightm,
      weightkg: sp.weightkg,
      eggGroups: [...(sp.eggGroups ?? [])],
      color: sp.color ?? 'Unknown',
      category,
      worldBlocId: bio.bloc,
      unlockRegionName: blocDef?.name ?? bio.bloc,
      unlockRegionShort: blocDef?.shortName ?? bio.bloc,
      realWorldHabitat: bio.habitat,
      realWorldHabitatLabel: REAL_WORLD_HABITAT_META[bio.habitat].label,
      animalBasis: bio.basis,
      isArtificial: bio.isArtificial,
      crownPropaganda: featured?.crownPropaganda ?? mythic?.crownPropaganda,
      marginAuthor: featured?.marginAuthor ?? mythic?.marginAuthor,
      marginNote: featured?.marginNote ?? mythic?.marginNote,
    });
  }

  rawEntries.sort((a, b) => {
    if (a.orderIndex !== b.orderIndex) return a.orderIndex - b.orderIndex;
    if (a.lineAnchorNum !== b.lineAnchorNum) return a.lineAnchorNum - b.lineAnchorNum;
    if (a.formeRank !== b.formeRank) return a.formeRank - b.formeRank;
    if (a.nationalNum !== b.nationalNum) return a.nationalNum - b.nationalNum;
    return a.species.localeCompare(b.species);
  });

  cachedFullImperialDex = rawEntries.map((entry, idx) => {
    const { orderIndex: _ignored, lineAnchorNum: _ignored2, formeRank: _ignored3, ...rest } = entry;
    return {
      ...rest,
      imperialNum: idx + 1,
    };
  });

  return cachedFullImperialDex;
}

let cachedFaunaEntries: FullImperialPokedexEntry[] | null = null;
let cachedMythicEntries: FullImperialPokedexEntry[] | null = null;
let cachedUbEntries: FullImperialPokedexEntry[] | null = null;

/**
 * Tomo I — Fauna Imperial: ONLY mortal/non-legendary/non-UB species (zero Legendaries, Mythicals, or UBs!),
 * re-indexed cleanly from IMP #0001 (Grookey) onward.
 */
export function getFaunaImperialEntries(): FullImperialPokedexEntry[] {
  if (cachedFaunaEntries) return cachedFaunaEntries;
  cachedFaunaEntries = getFullImperialPokedexEntries()
    .filter((e) => e.tome === 'fauna')
    .map((e, idx) => ({ ...e, imperialNum: idx + 1 }));
  return cachedFaunaEntries;
}

/**
 * Tomo II — Códice Mítico: ALL Legendary, Sub-Legendary & Mythical species ordered by the
 * 5-tier folklore hierarchy (I. Arceus → V. Phione) and Eurocentric Imperial Region within each tier.
 */
export function getMythicCodexFullEntries(): FullImperialPokedexEntry[] {
  if (cachedMythicEntries) return cachedMythicEntries;
  cachedMythicEntries = getFullImperialPokedexEntries()
    .filter((e) => e.tome === 'mythic')
    .sort((a, b) => {
      const ta = a.mythicTier ?? 4;
      const tb = b.mythicTier ?? 4;
      if (ta !== tb) return ta - tb;
      const ra = IMPERIAL_REGION_ORDER.indexOf(a.imperialRegion);
      const rb = IMPERIAL_REGION_ORDER.indexOf(b.imperialRegion);
      if (ra !== rb) return ra - rb;
      return a.nationalNum - b.nationalNum || a.species.localeCompare(b.species);
    })
    .map((e, idx) => ({ ...e, imperialNum: idx + 1 }));
  return cachedMythicEntries;
}

/**
 * Tomo III — Apéndice Negro (UB): ALL Ultra Beasts exclusively (hidden until their UB Hunt chapter is cleared).
 */
export function getUltraBeastFullEntries(): FullImperialPokedexEntry[] {
  if (cachedUbEntries) return cachedUbEntries;
  cachedUbEntries = getFullImperialPokedexEntries()
    .filter((e) => e.tome === 'ub')
    .map((e, idx) => ({ ...e, imperialNum: idx + 1 }));
  return cachedUbEntries;
}
