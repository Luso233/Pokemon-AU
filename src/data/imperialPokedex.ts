import { Dex, toID } from '@pkmn/sim';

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
 */
export function getImperialRegionForSpecies(speciesName: string): {
  region: ImperialRegionOrderId;
  orderIndex: number;
} {
  const sp = Dex.species.get(speciesName);
  const gen = sp.exists ? sp.gen : 8;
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
