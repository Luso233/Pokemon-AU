import {
  CAMPAIGN_DOUBLES_FORMAT_ID,
  CAMPAIGN_SINGLES_FORMAT_ID,
  type DecisionTraceItem,
  type PersistedPartyState,
  type ResolvedBattleConfig,
  type SceneBackdropId,
  type ScriptedEnemyRule,
  type StoryFlags,
} from '../types/game';

export interface ShowdownSetBlock {
  nickname?: string;
  species: string;
  gender?: 'M' | 'F';
  item?: string;
  ability?: string;
  level: number;
  happiness?: number;
  shiny?: boolean;
  teraType?: string;
  evs?: string;
  ivs?: string;
  nature?: string;
  moves: string[];
}

/**
 * Compiles structured Pokémon set blocks into authentic Pokémon Showdown Teambuilder Paste text.
 * Supports Nickname, Gender, Tera Type, EVs, IVs (e.g. `0 Atk`), Nature, Level, Item, Ability, and Shiny.
 */
export function buildShowdownPaste(blocks: ShowdownSetBlock[]): string {
  return blocks
    .map((mon) => {
      const cleanNick = mon.nickname?.trim();
      const baseName =
        cleanNick && cleanNick.toLowerCase() !== mon.species.toLowerCase()
          ? `${cleanNick} (${mon.species})`
          : mon.species;
      const withGender =
        mon.gender === 'M' || mon.gender === 'F'
          ? `${baseName} (${mon.gender})`
          : baseName;
      const firstLine = mon.item ? `${withGender} @ ${mon.item}` : withGender;
      const lines = [firstLine];
      if (mon.ability) {
        lines.push(`Ability: ${mon.ability}`);
      }
      lines.push(`Level: ${mon.level}`);
      if (typeof mon.happiness === 'number') {
        lines.push(`Happiness: ${mon.happiness}`);
      }
      if (mon.shiny) {
        lines.push('Shiny: Yes');
      }
      if (mon.teraType) {
        lines.push(`Tera Type: ${mon.teraType}`);
      }
      if (mon.evs) {
        lines.push(`EVs: ${mon.evs}`);
      }
      if (mon.nature) {
        lines.push(`${mon.nature} Nature`);
      }
      if (mon.ivs) {
        lines.push(`IVs: ${mon.ivs}`);
      }
      for (const mv of mon.moves) {
        lines.push(`- ${mv}`);
      }
      return lines.join('\n');
    })
    .join('\n\n');
}

/* ===================== Exact Canonical 6v6 Teams (User Specification) ===================== */

function createBasePrinceTeam(): ShowdownSetBlock[] {
  return [
    {
      species: 'Arcanine',
      item: 'Sitrus Berry',
      ability: 'Intimidate',
      level: 100,
      teraType: 'Water',
      evs: '244 HP / 4 Atk / 108 Def / 4 SpA / 116 SpD / 32 Spe',
      nature: 'Careful',
      moves: ['Flare Blitz', 'Snarl', 'Will-O-Wisp', 'Protect'],
    },
    {
      species: 'Gardevoir',
      item: 'Light Clay',
      ability: 'Telepathy',
      level: 100,
      teraType: 'Steel',
      evs: '252 HP / 140 Def / 4 SpA / 108 SpD / 4 Spe',
      nature: 'Calm',
      ivs: '0 Atk',
      moves: ['Light Screen', 'Reflect', 'Dazzling Gleam', 'Heal Pulse'],
    },
    {
      species: 'Milotic',
      item: 'Leftovers',
      ability: 'Competitive',
      level: 100,
      teraType: 'Grass',
      evs: '252 HP / 172 Def / 4 SpA / 76 SpD / 4 Spe',
      nature: 'Calm',
      ivs: '0 Atk',
      moves: ['Scald', 'Icy Wind', 'Recover', 'Protect'],
    },
    {
      species: 'Corviknight',
      item: 'Rocky Helmet',
      ability: 'Mirror Armor',
      level: 100,
      teraType: 'Dragon',
      evs: '252 HP / 4 Atk / 164 Def / 84 SpD / 4 Spe',
      nature: 'Impish',
      moves: ['Brave Bird', 'Body Press', 'Tailwind', 'Roost'],
    },
    {
      species: 'Sylveon',
      item: 'Throat Spray',
      ability: 'Pixilate',
      level: 100,
      teraType: 'Fire',
      evs: '252 HP / 108 Def / 116 SpA / 28 SpD / 4 Spe',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Hyper Voice', 'Yawn', 'Helping Hand', 'Protect'],
    },
    {
      species: 'Rotom',
      item: 'Focus Sash',
      ability: 'Levitate',
      level: 100,
      teraType: 'Electric',
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Electroweb', 'Volt Switch', 'Will-O-Wisp', 'Protect'],
    },
  ];
}

function createBaseAssassinTeam(): ShowdownSetBlock[] {
  return [
    {
      species: 'Grafaiai',
      item: 'Focus Sash',
      ability: 'Prankster',
      level: 100,
      teraType: 'Dark',
      evs: '252 HP / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Taunt', 'Encore', 'Knock Off', 'Gunk Shot'],
    },
    {
      species: 'Kingambit',
      item: 'Black Glasses',
      ability: 'Defiant',
      level: 100,
      teraType: 'Dark',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Brick Break', 'Iron Head', 'Kowtow Cleave', 'Sucker Punch'],
    },
    {
      species: 'Slowking-Galar',
      item: 'Assault Vest',
      ability: 'Regenerator',
      level: 100,
      teraType: 'Water',
      evs: '252 HP / 4 Def / 252 SpA',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Psychic Noise', 'Sludge Bomb', 'Flamethrower', 'Ice Beam'],
    },
    {
      species: 'Gholdengo',
      item: 'Life Orb',
      ability: 'Good as Gold',
      level: 100,
      teraType: 'Steel',
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Make It Rain', 'Shadow Ball', 'Thunderbolt', 'Protect'],
    },
    {
      species: 'Chandelure',
      item: 'Leftovers',
      ability: 'Flash Fire',
      level: 100,
      teraType: 'Grass',
      evs: '252 HP / 4 Def / 252 SpA',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Heat Wave', 'Shadow Ball', 'Energy Ball', 'Protect'],
    },
    {
      species: 'Rillaboom',
      item: 'Miracle Seed',
      ability: 'Grassy Surge',
      level: 100,
      teraType: 'Fire',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Fake Out', 'Grassy Glide', 'Wood Hammer', 'High Horsepower'],
    },
  ];
}

/* ===================== Chapter 01: Wyndon Alley Chase (Prince vs Assassin 6v6 Doubles) ===================== */

export function resolveChapter1ChaseBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const chaseRoute = String(flags.chase_route ?? 'main_alley');
  const sabotagePlan = String(flags.sabotage_plan ?? 'no_trap');
  const princePrep = String(flags.prince_prep ?? 'palace_standard');
  const mindGame = String(flags.mind_game ?? 'cold_silence');

  const traces: DecisionTraceItem[] = [];
  let princeTeam = createBasePrinceTeam();
  let assassinTeam = createBaseAssassinTeam();

  let visibleSpeciesCount = 2;
  let arenaTheme: ResolvedBattleConfig['arenaTheme'] = 'clocktower-ruins';
  let intelNote =
    'Emboscada directa: el Asesino te acorraló sin darte tiempo de espiar su equipo. Solo 2 de 6 especies son visibles en el briefing.';

  /* --- Decision 1: Chase Route -> Lead order & Briefing Intel --- */
  if (chaseRoute === 'rooftops') {
    visibleSpeciesCount = 4;
    intelNote =
      'Desde los tejados identificaste 4 de sus 6 Pokémon y rompiste su apertura counter (forzaste un lead menos agresivo).';
    // Reorder Assassin team so Chandelure + Slowking-Galar lead instead of Grafaiai + Kingambit!
    const chandelure = assassinTeam.find((m) => m.species === 'Chandelure')!;
    const slowking = assassinTeam.find((m) => m.species === 'Slowking-Galar')!;
    const rest = assassinTeam.filter(
      (m) => m.species !== 'Chandelure' && m.species !== 'Slowking-Galar'
    );
    assassinTeam = [chandelure, slowking, ...rest];

    traces.push({
      id: 'chase-route',
      category: 'rival-team',
      choiceLabel: 'Escapar por los tejados con Corviknight',
      flagKey: 'chase_route',
      flagValue: 'rooftops',
      effectTitle: 'Inteligencia 4/6 + Lead rival desordenado',
      effectDetail:
        'Evitaste la apertura mortal Grafaiai + Kingambit; el Asesino entra descolocado y revelas 4 especies en el briefing.',
    });
  } else if (chaseRoute === 'aqueducts') {
    visibleSpeciesCount = 3;
    arenaTheme = 'aqueduct-tunnels';
    intelNote =
      'En los acueductos avistaste 3 de sus 6 especies y reordenaste tu equipo para abrir con Milotic + Rotom (esquivando Defiant en Turno 1).';
    // Reorder Prince team so Milotic + Rotom lead instead of Arcanine + Gardevoir (dodges Kingambit Defiant + Grafaiai Taunt!)
    const milotic = princeTeam.find((m) => m.species === 'Milotic')!;
    const rotom = princeTeam.find((m) => m.species === 'Rotom')!;
    const rest = princeTeam.filter(
      (m) => m.species !== 'Milotic' && m.species !== 'Rotom'
    );
    princeTeam = [milotic, rotom, ...rest];

    traces.push({
      id: 'chase-route',
      category: 'player-roster',
      choiceLabel: 'Bajar a los acueductos con Milotic y Rotom',
      flagKey: 'chase_route',
      flagValue: 'aqueducts',
      effectTitle: 'Lead seguro: Milotic + Rotom (+Inteligencia 3/6)',
      effectDetail:
        'Al guardar a Arcanine en la banca, no activas el Defiant (+2 Atk) de Kingambit al iniciar el combate.',
    });
  } else {
    arenaTheme = 'wyndon-alleys';
    traces.push({
      id: 'chase-route',
      category: 'rival-team',
      choiceLabel: 'Correr directo por el callejón principal',
      flagKey: 'chase_route',
      flagValue: 'main_alley',
      effectTitle: 'Emboscada frontal (Inteligencia mínima 2/6)',
      effectDetail:
        'El Asesino dicta la apertura con su pareja counter diseñada para castigar a Arcanine + Gardevoir.',
    });
  }

  /* --- Decision 2: Sabotage -> Weakens Assassin's Counter Sets/Items (or triggers Boss Ace Lv.103!) --- */
  let hasBossAce = false;
  let bossAceWarning: string | undefined;

  if (sabotagePlan === 'vapor_trap') {
    const grafaiai = assassinTeam.find((m) => m.species === 'Grafaiai');
    const gholdengo = assassinTeam.find((m) => m.species === 'Gholdengo');
    if (grafaiai) grafaiai.item = undefined;
    if (gholdengo) gholdengo.item = undefined;

    traces.push({
      id: 'chase-sabotage',
      category: 'rival-team',
      choiceLabel: 'Sobrecargar válvulas de vapor con Rotom',
      flagKey: 'sabotage_plan',
      flagValue: 'vapor_trap',
      effectTitle: 'Sabotaje exitoso: Objetos clave destruidos',
      effectDetail:
        'El vapor inutilizó el Focus Sash de Grafaiai y la Life Orb de Gholdengo, reduciendo enormemente su presión.',
    });
  } else if (sabotagePlan === 'rubble_decoy') {
    const kingambit = assassinTeam.find((m) => m.species === 'Kingambit');
    const rillaboom = assassinTeam.find((m) => m.species === 'Rillaboom');
    if (kingambit) {
      kingambit.item = undefined;
      kingambit.moves = kingambit.moves.map((m) =>
        m === 'Brick Break' ? 'Night Slash' : m
      );
    }
    if (rillaboom) rillaboom.item = undefined;

    traces.push({
      id: 'chase-sabotage',
      category: 'rival-team',
      choiceLabel: 'Derrumbar andamio sobre su vanguardia',
      flagKey: 'sabotage_plan',
      flagValue: 'rubble_decoy',
      effectTitle: 'Sabotaje exitoso: Rompepantallas anulado',
      effectDetail:
        'Kingambit perdió Black Glasses y Brick Break (ya no puede romper tus pantallas) y Rillaboom perdió Miracle Seed.',
    });
  } else {
    // Hardcore untouched rival -> Kingambit becomes Lv.103 Boss Ace!
    const kingambit = assassinTeam.find((m) => m.species === 'Kingambit');
    if (kingambit) {
      kingambit.nickname = 'Kingambit ★';
      kingambit.level = 103;
    }
    hasBossAce = true;
    bossAceWarning =
      'Sin sabotaje previo, el Asesino llega al 100% de su potencia: su Ace rompe el límite de nivel (Nv. 103) con sus sets counter intactos.';

    traces.push({
      id: 'chase-sabotage',
      category: 'rival-team',
      choiceLabel: 'No poner trampas (correr directo)',
      flagKey: 'sabotage_plan',
      flagValue: 'no_trap',
      effectTitle: 'Rival intacto + Ace Nv. 103 (Modo Desafío)',
      effectDetail:
        'El Asesino conserva todos sus objetos, EVs y movimientos counter exactos, y su Ace supera el cap Nv. 100.',
    });
  }

  /* --- Decision 3: Prince Tactical Prep -> Upgrades Prince's sets to fight back --- */
  if (princePrep === 'anti_taunt') {
    const gardevoir = princeTeam.find((m) => m.species === 'Gardevoir');
    const arcanine = princeTeam.find((m) => m.species === 'Arcanine');
    const sylveon = princeTeam.find((m) => m.species === 'Sylveon');
    if (gardevoir) gardevoir.item = 'Mental Herb';
    if (arcanine) {
      arcanine.moves = ['Flare Blitz', 'Close Combat', 'Snarl', 'Protect'];
    }
    if (sylveon) {
      sylveon.moves = ['Hyper Voice', 'Mystical Fire', 'Helping Hand', 'Protect'];
    }

    traces.push({
      id: 'chase-prep',
      category: 'player-set',
      choiceLabel: 'Protocolo Anti-Mofa y Cobertura',
      flagKey: 'prince_prep',
      flagValue: 'anti_taunt',
      effectTitle: 'Gardevoir @ Mental Herb + Close Combat / Mystical Fire',
      effectDetail:
        'Gardevoir ignora la Mofa Turno 1 de Grafaiai para poner pantallas gratis; Arcanine gana Close Combat (x4 vs Kingambit) y Sylveon gana Mystical Fire.',
    });
  } else if (princePrep === 'anti_steel') {
    const gardevoir = princeTeam.find((m) => m.species === 'Gardevoir');
    const arcanine = princeTeam.find((m) => m.species === 'Arcanine');
    const rotom = princeTeam.find((m) => m.species === 'Rotom');
    if (arcanine) {
      arcanine.moves = ['Flare Blitz', 'Close Combat', 'Will-O-Wisp', 'Protect'];
    }
    if (gardevoir) {
      gardevoir.moves = ['Light Screen', 'Reflect', 'Dazzling Gleam', 'Mystical Fire'];
    }
    if (rotom) {
      rotom.moves = ['Shadow Ball', 'Volt Switch', 'Will-O-Wisp', 'Protect'];
    }

    traces.push({
      id: 'chase-prep',
      category: 'player-set',
      choiceLabel: 'Reconfiguración Rompe-Acero',
      flagKey: 'prince_prep',
      flagValue: 'anti_steel',
      effectTitle: 'Cobertura directa vs Kingambit, Gholdengo y Chandelure',
      effectDetail:
        'Arcanine aprende Close Combat, Gardevoir cambia Heal Pulse por Mystical Fire y Rotom equipa Shadow Ball.',
    });
  } else {
    traces.push({
      id: 'chase-prep',
      category: 'player-set',
      choiceLabel: 'Mantener sets exactos de palacio',
      flagKey: 'prince_prep',
      flagValue: 'palace_standard',
      effectTitle: 'Equipo de Vida Diaria Original (6/6 exactos)',
      effectDetail:
        'Conservas tus 6 movesets y objetos originales de palacio sin alteraciones.',
    });
  }

  /* --- Decision 4: Mind Game -> Scripted Turn AI Rules (Trickable Patterns!) --- */
  const scriptedEnemyRules: ScriptedEnemyRule[] = [];
  let aiScriptHint: string | undefined;

  if (mindGame === 'provoke') {
    aiScriptHint =
      'Lectura psicológica: el Asesino está furioso. En Turno 1 forzará Mofa (o un golpe directo) al Slot 1, y su Kingambit usará Sucker Punch SIEMPRE que baje de 60% PS — ¡úsalo a tu favor con movimientos de estado/Protección!';

    scriptedEnemyRules.push(
      {
        id: 'provoked-t1-taunt',
        turn: 1,
        actorSpecies: 'Grafaiai',
        forceMoveId: 'taunt',
        targetSpec: 'slot:1',
        once: true,
        description:
          'Turno 1 scripteado: Grafaiai usa Taunt impulsivamente sobre tu Slot 1.',
        tauntLine:
          '«¡Dijiste trucos sucios?! ¡Te cerraré la boca desde el primer segundo! ¡Grafaiai, Mofa al frente!»',
      },
      {
        id: 'provoked-t1-heatwave',
        turn: 1,
        actorSpecies: 'Chandelure',
        forceMoveId: 'heatwave',
        once: true,
        description:
          'Turno 1 scripteado: Chandelure abre agresivamente con Heat Wave.',
        tauntLine:
          '«¡Ardan todos de una vez! ¡Chandelure, Onda Ígnea sin contemplaciones!»',
      },
      {
        id: 'provoked-kingambit-sucker-bait',
        actorSpecies: 'Kingambit',
        condition: 'hpBelow60',
        forceMoveId: 'suckerpunch',
        targetSpec: 'slot:1',
        description:
          'Patrón explotable: Kingambit (<60% PS) siempre fuerza Sucker Punch (falla si usas Estado o Protección).',
        tauntLine:
          '«¡No me importa recibir daño, caerás antes de parpadear! ¡Kingambit, Golpe Bajo!»',
      }
    );

    traces.push({
      id: 'chase-mindgame',
      category: 'ai-script',
      choiceLabel: 'Provocar el orgullo del Asesino',
      flagKey: 'mind_game',
      flagValue: 'provoke',
      effectTitle: 'IA Scripteada Impulsiva (Explotable)',
      effectDetail:
        'Su rabia telegrafía sus turnos: Grafaiai dispara Mofa a Slot 1 y Kingambit spamea Sucker Punch bajo 60% PS (burlable con Will-O-Wisp/Protect).',
    });
  } else if (mindGame === 'feign_panic') {
    aiScriptHint =
      'Lectura psicológica: el Asesino cree que estás aterrado. En Turno 1 enfocará toda su codicia en tu Slot 1 (Fake Out / Gunk Shot / Kowtow Cleave) — ¡un Protect en Slot 1 o cambio a Rotom desperdicia su turno!';

    scriptedEnemyRules.push(
      {
        id: 'panic-t1-gunkshot',
        turn: 1,
        actorSpecies: 'Grafaiai',
        forceMoveId: 'gunkshot',
        targetSpec: 'slot:1',
        once: true,
        description:
          'Turno 1 scripteado (Codicia): Grafaiai ataca directo con Gunk Shot a Slot 1 en vez de usar Mofa.',
        tauntLine:
          '«¡Está temblando! Ni siquiera necesita Mofa: ¡Grafaiai, Lanza Mugre directo al líder!»',
      },
      {
        id: 'panic-t1-kowtow',
        turn: 1,
        actorSpecies: 'Kingambit',
        forceMoveId: 'kowtowcleave',
        targetSpec: 'slot:1',
        once: true,
        description:
          'Turno 1 scripteado (Codicia): Kingambit intenta rematar a tu Slot 1 con Kowtow Cleave.',
        tauntLine:
          '«¡Acaba con su guardaespaldas primero! ¡Kingambit, Genuflexión!»',
      },
      {
        id: 'panic-rillaboom-fakeout',
        actorSpecies: 'Rillaboom',
        forceMoveId: 'fakeout',
        targetSpec: 'slot:1',
        once: true,
        description:
          'Patrón explotable: Rillaboom siempre usa Fake Out al entrar sobre tu Slot 1 (inmune si entra Rotom o usas Protect).',
        tauntLine:
          '«¡No te muevas! ¡Rillaboom, Sorpresa al flanco izquierdo!»',
      }
    );

    traces.push({
      id: 'chase-mindgame',
      category: 'ai-script',
      choiceLabel: 'Fingir pánico para atraerlo',
      flagKey: 'mind_game',
      flagValue: 'feign_panic',
      effectTitle: 'IA Scripteada Codiciosa (Trampa de Turno 1)',
      effectDetail:
        'Renuncia a Mofa en Turno 1 para atacar directo a tu Slot 1. Puedes anular su turno entero con Protect o pivote a Rotom.',
    });
  } else {
    aiScriptHint =
      'Sin lectura emocional: el Asesino ejecutará su protocolo táctico frío (Mofa sobre Gardevoir en Turno 1, Brick Break si levantas pantallas y Fake Out al entrar Rillaboom).';

    scriptedEnemyRules.push(
      {
        id: 'cold-t1-taunt-gardevoir',
        turn: 1,
        actorSpecies: 'Grafaiai',
        condition: 'playerHasSpecies',
        requiredPlayerSpecies: 'Gardevoir',
        forceMoveId: 'taunt',
        targetSpec: 'species:Gardevoir',
        once: true,
        description:
          'Turno 1 scripteado: Grafaiai prioriza Mofa directo sobre Gardevoir para bloquear pantallas.',
        tauntLine:
          '«¿Crees que te dejaré levantar Reflejo y Pantalla de Luz? ¡Grafaiai, Mofa a Gardevoir!»',
      },
      {
        id: 'cold-kingambit-brickbreak',
        actorSpecies: 'Kingambit',
        condition: 'playerHasScreens',
        forceMoveId: 'brickbreak',
        targetSpec: 'auto',
        once: true,
        description:
          'Reacción scripteada: Al detectar pantallas activas, Kingambit ejecuta Brick Break para destruirlas.',
        tauntLine:
          '«Barreras inútiles. ¡Kingambit, parte esas pantallas con Demolición!»',
      },
      {
        id: 'cold-rillaboom-fakeout',
        actorSpecies: 'Rillaboom',
        forceMoveId: 'fakeout',
        targetSpec: 'species:Milotic',
        once: true,
        description:
          'Entrada scripteada: Rillaboom intenta neutralizar a Milotic con Fake Out.',
        tauntLine:
          '«Control de ritmo. ¡Rillaboom, frena a ese Milotic con Sorpresa!»',
      }
    );

    traces.push({
      id: 'chase-mindgame',
      category: 'ai-script',
      choiceLabel: 'Guardar silencio absoluto',
      flagKey: 'mind_game',
      flagValue: 'cold_silence',
      effectTitle: 'IA Scripteada Metódica (Protocolo Óptimo)',
      effectDetail:
        'El Asesino sigue su guion profesional: Mofa a Gardevoir en Turno 1 y Demolición inmediata si levantas pantallas.',
    });
  }

  return {
    chapterId: 'ch1-wyndon-chase',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: '6v6 Dobles · Tera',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Asesino Carmesí',
    rivalTitle: 'Cazador de la Corona · Anti-Counter 6v6',
    rivalCharId: 'assassin',
    arenaTheme,
    playerTeamSummary:
      princePrep === 'palace_standard'
        ? 'Equipo de Vida Diaria (6/6 Sets Originales · Tera habilitado)'
        : princePrep === 'anti_taunt'
          ? 'Equipo de Vida Diaria (Gardevoir Mental Herb + Cobertura Anti-Acero)'
          : 'Equipo de Vida Diaria (Reconfiguración Rompe-Acero)',
    rivalTeamSummary: `Inteligencia: ${visibleSpeciesCount}/6 especies avistadas (sets ocultos)`,
    playerShowdownPaste: buildShowdownPaste(princeTeam),
    rivalShowdownPaste: buildShowdownPaste(assassinTeam),
    rivalIntel: {
      visibleSpeciesCount,
      totalSlots: assassinTeam.length,
      intelLabel: `Inteligencia · ${visibleSpeciesCount}/${assassinTeam.length} Especies`,
      intelNote,
      levelCap: 100,
      hasBossAce,
      bossAceWarning,
      aiScriptHint,
    },
    scriptedEnemyRules,
    traces,
    flags,
  };
}



/* ===================== Chapter 02 Bonus: Banquet Ambush (<=400 BST Showdown Dirty Sets) ===================== */

export function resolveChapter2BanquetBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const teamMode = String(flags.team_mode ?? 'daily');
  const mixedRole = String(flags.mixed_role ?? 'physical');
  const assassinPlan = String(flags.assassin_plan ?? 'sabotage');

  const traces: DecisionTraceItem[] = [];
  let playerBlocks: ShowdownSetBlock[];

  if (teamMode === 'combat') {
    const dragapultBlock: ShowdownSetBlock =
      mixedRole === 'special'
        ? {
            species: 'Dragapult',
            item: 'Choice Specs',
            ability: 'Clear Body',
            level: 100,
            teraType: 'Ghost',
            evs: '252 SpA / 4 SpD / 252 Spe',
            nature: 'Timid',
            moves: ['Draco Meteor', 'Shadow Ball', 'Flamethrower', 'U-turn'],
          }
        : {
            species: 'Dragapult',
            item: 'Life Orb',
            ability: 'Clear Body',
            level: 100,
            teraType: 'Dragon',
            evs: '252 Atk / 4 SpD / 252 Spe',
            nature: 'Jolly',
            moves: ['Dragon Darts', 'Phantom Force', 'U-turn', 'Protect'],
          };

    playerBlocks = [
      {
        species: 'Zacian-Crowned',
        item: 'Rusted Sword',
        ability: 'Intrepid Sword',
        level: 100,
        evs: '252 Atk / 4 SpD / 252 Spe',
        nature: 'Jolly',
        moves: ['Behemoth Blade', 'Play Rough', 'Sacred Sword', 'Protect'],
      },
      dragapultBlock,
      {
        species: 'Tyranitar',
        item: 'Assault Vest',
        ability: 'Sand Stream',
        level: 100,
        teraType: 'Flying',
        evs: '252 HP / 252 Atk / 4 SpD',
        nature: 'Adamant',
        moves: ['Rock Slide', 'Crunch', 'Low Kick', 'Sucker Punch'],
      },
      {
        species: 'Gallade',
        item: 'Life Orb',
        ability: 'Sharpness',
        level: 100,
        teraType: 'Fighting',
        evs: '252 Atk / 4 SpD / 252 Spe',
        nature: 'Jolly',
        moves: ['Sacred Sword', 'Psycho Cut', 'Wide Guard', 'Protect'],
      },
    ];

    traces.push({
      id: 'ch2-roster',
      category: 'player-roster',
      choiceLabel: 'Código Corona (Teletransporte)',
      flagKey: 'team_mode',
      flagValue: 'combat',
      effectTitle: 'Equipo de Combate del Heredero',
      effectDetail:
        'Despliegue de élite: Zacian-Crowned, Dragapult, Tyranitar y Gallade.',
    });
    traces.push({
      id: 'ch2-set',
      category: 'player-set',
      choiceLabel:
        mixedRole === 'special' ? 'Enfoque Especial' : 'Enfoque Físico',
      flagKey: 'mixed_role',
      flagValue: mixedRole,
      effectTitle:
        mixedRole === 'special'
          ? 'Dragapult Especial (Choice Specs)'
          : 'Dragapult Físico (Dragon Darts + Life Orb)',
      effectDetail:
        mixedRole === 'special'
          ? 'Configurado con 252 SpA, Draco Meteor, Shadow Ball y Flamethrower.'
          : 'Configurado con 252 Atk, Dragon Darts y Phantom Force.',
    });
  } else {
    playerBlocks = createBasePrinceTeam().slice(0, 4);
    if (mixedRole === 'special') {
      playerBlocks[0] = {
        ...playerBlocks[0],
        nature: 'Modest',
        evs: '244 HP / 140 SpA / 124 Spe',
        moves: ['Heat Wave', 'Snarl', 'Will-O-Wisp', 'Protect'],
      };
    }

    traces.push({
      id: 'ch2-roster',
      category: 'player-roster',
      choiceLabel: 'Protocolo Civil (Emboscada)',
      flagKey: 'team_mode',
      flagValue: 'daily',
      effectTitle: 'Equipo de Vida Diaria (Protección)',
      effectDetail:
        'Sobrevives la emboscada con Arcanine, Gardevoir, Milotic y Corviknight.',
    });
    traces.push({
      id: 'ch2-set',
      category: 'player-set',
      choiceLabel:
        mixedRole === 'special' ? 'Enfoque Especial' : 'Enfoque Físico',
      flagKey: 'mixed_role',
      flagValue: mixedRole,
      effectTitle:
        mixedRole === 'special'
          ? 'Arcanine Soporte Especial (Heat Wave + Snarl)'
          : 'Arcanine Guardaespaldas Físico (Flare Blitz + Snarl)',
      effectDetail: 'Ajuste de rol ofensivo/soporte en el equipo civil.',
    });
  }

  // TWO Lv.130 ILLUSION NUKES (Fighting/Ghost Bait + Psychic Bait)
  const zoroarkHisui: ShowdownSetBlock = {
    species: 'Zoroark-Hisui',
    item: 'Life Orb',
    ability: 'Illusion',
    level: 130,
    teraType: 'Ghost',
    evs: '4 HP / 252 SpA / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves: ['Bitter Malice', 'Hyper Voice', 'Focus Blast', 'Protect'],
  };
  const zoroarkUnova: ShowdownSetBlock = {
    species: 'Zoroark',
    item: 'Choice Specs',
    ability: 'Illusion',
    level: 130,
    teraType: 'Dark',
    evs: '4 HP / 252 SpA / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves: ['Night Daze', 'Sludge Bomb', 'Flamethrower', 'U-turn'],
  };

  // FOUR DIRTY UTILITY SUPPORTS (Type Baits for Fighting, Psychic & Ghost!)
  const gengarBait: ShowdownSetBlock = {
    species: 'Gengar',
    item: 'Choice Band',
    ability: 'Cursed Body',
    level: 100,
    teraType: 'Dark',
    evs: '252 HP / 4 Def / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves: ['Trick', 'Taunt', 'Icy Wind', 'Will-O-Wisp'],
  };
  const mausholdBait: ShowdownSetBlock = {
    species: 'Maushold',
    item: 'Focus Sash',
    ability: 'Friend Guard',
    level: 100,
    teraType: 'Ghost',
    evs: '252 HP / 4 Def / 252 Spe',
    nature: 'Jolly',
    moves: ['Follow Me', 'Encore', 'Taunt', 'Super Fang'],
  };
  const toxicroakBait: ShowdownSetBlock = {
    species: 'Toxicroak',
    item: 'Focus Sash',
    ability: 'Dry Skin',
    level: 100,
    teraType: 'Dark',
    evs: '252 HP / 4 Atk / 252 Spe',
    nature: 'Jolly',
    moves: ['Fake Out', 'Taunt', 'Feint', 'Sucker Punch'],
  };
  const gothitelleBait: ShowdownSetBlock = {
    species: 'Gothitelle',
    item: 'Sitrus Berry',
    ability: 'Shadow Tag',
    level: 100,
    teraType: 'Dark',
    evs: '252 HP / 140 Def / 116 SpD',
    nature: 'Calm',
    ivs: '0 Atk',
    moves: ['Fake Out', 'Thunder Wave', 'Taunt', 'Helping Hand'],
  };

  // 50/50 Unpredictable Illusion Shuffle:
  // Slot 1 = randomly Zoroark-Hisui OR Unova Zoroark (disguised as Slot 6!)
  // Slot 2 = distinct dirty support; Slot 4 = the OTHER Lv.130 Zoroark (also disguised as Slot 6!)
  // Slot 6 = Gengar OR Maushold (Illusion disguise target — keeps BOTH Zoroarks disguised!)
  const hisuiLeads = Math.random() < 0.5;
  const leadZoroark = hisuiLeads ? zoroarkHisui : zoroarkUnova;
  const reserveZoroark = hisuiLeads ? zoroarkUnova : zoroarkHisui;

  const gengarDisguise =
    assassinPlan === 'mirror' ? Math.random() < 0.35 : Math.random() < 0.6;
  const rivalBlocks: ShowdownSetBlock[] = gengarDisguise
    ? [
        leadZoroark, // Slot 1 -> enters disguised as Gengar!
        mausholdBait, // Slot 2 -> real Maushold (Friend Guard + Follow Me)
        toxicroakBait, // Slot 3 -> x4 Psychic bait (Fake Out + Feint)
        reserveZoroark, // Slot 4 -> 2nd Lv.130 Zoroark (also disguised as Gengar!)
        gothitelleBait, // Slot 5 -> Shadow Tag trapper
        gengarBait, // Slot 6 -> Illusion target (Choice Band Trick)
      ]
    : [
        leadZoroark, // Slot 1 -> enters disguised as Maushold!
        gengarBait, // Slot 2 -> real Gengar (Choice Band Trick T1!)
        gothitelleBait, // Slot 3 -> Shadow Tag trapper (locks Tricked victim!)
        reserveZoroark, // Slot 4 -> 2nd Lv.130 Zoroark (also disguised as Maushold!)
        toxicroakBait, // Slot 5 -> x4 Psychic bait (Fake Out + Feint)
        mausholdBait, // Slot 6 -> Illusion target (Friend Guard + Follow Me)
      ];

  traces.push({
    id: 'ch2-rival',
    category: 'rival-team',
    choiceLabel:
      assassinPlan === 'mirror'
        ? 'Exponer a quienes financian el atentado'
        : 'Observar en silencio al Hombre Rata',
    flagKey: 'assassin_plan',
    flagValue: assassinPlan,
    effectTitle:
      assassinPlan === 'mirror'
        ? 'El Hombre Rata: Doble Ilusión Nv. 130 (Trampa y Reflejo)'
        : 'El Hombre Rata: Doble Ilusión Nv. 130 (Circo de Cebos)',
    effectDetail:
      'Abre con un 50/50 imposible de leer: dos Zoroark Nv. 130 (Hisui + Teselia) disfrazados entre cuatro soportes diseñados para baitear Lucha, Psíquico y Fantasma.',
  });

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'rat-t1-gengar-trick',
      turn: 1,
      actorSpecies: 'Gengar',
      forceMoveId: 'trick',
      targetSpec: 'slot:1',
      once: true,
      description:
        'Truco Sucio Turno 1: Gengar le pasa su Cinta Elegida (Choice Band) a tu titular con Truco.',
      tauntLine:
        '«¡Jejeje! ¡Toma un regalito callejero, Alteza! ¡Disfruta tu nueva Cinta Elegida!»',
    },
    {
      id: 'rat-t1-maushold-followme',
      turn: 1,
      actorSpecies: 'Maushold',
      forceMoveId: 'followme',
      once: true,
      description:
        'Escolta de Cloaca Turno 1: Maushold (Compiescolta) redirige los golpes con Señuelo para cubrir al Zoroark Nv. 130 disfrazado.',
      tauntLine:
        '«¡Pégale a mis ratitas con Lucha si te atreves, principito! ¿O acaso esa no es una rata de verdad?»',
    },
    {
      id: 'rat-t1-toxicroak-fakeout',
      turn: 1,
      actorSpecies: 'Toxicroak',
      forceMoveId: 'fakeout',
      targetSpec: 'slot:1',
      once: true,
      description:
        'Emboscada de Toxicroak: frena a tu vanguardia con Sorpresa antes de romper Protección con Amago.',
      tauntLine:
        '«¿Un Psíquico contra mi rana? Adelante... reza para que no sea mi zorro de Teselia.»',
    },
    {
      id: 'rat-gothitelle-twave',
      actorSpecies: 'Gothitelle',
      onFirstActiveTurn: true,
      forceMoveId: 'thunderwave',
      targetSpec: 'slot:1',
      once: true,
      description:
        'Sombra Trampa + Parálisis: Gothitelle encierra a tu equipo en el campo y paraliza al objetivo.',
      tauntLine:
        '«¡Aquí nadie cambia! Sombra Trampa, parálisis y a rezar por no fallar el turno.»',
    },
  ];

  return {
    chapterId: 'ch2-banquet-ambush',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Dobles · Sin Reglas (Doble Ilusión)',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'El Hombre Rata',
    rivalTitle: 'Saboteador del Banquete · Doble Zoroark Nv. 130',
    rivalCharId: 'rat_saboteur',
    arenaTheme: 'banquet-hall',
    playerTeamSummary:
      teamMode === 'combat'
        ? `Equipo de Combate (Zacian + Dragapult ${mixedRole === 'special' ? 'SpA' : 'Atk'})`
        : `Equipo de Vida Diaria (Arcanine ${mixedRole === 'special' ? 'SpA' : 'Atk'})`,
    rivalTeamSummary:
      'Formación sin reglas · Doble Ilusión (1 silueta avistada, 5 ocultas)',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 1,
      totalSlots: rivalBlocks.length,
      intelLabel: 'Sin Reglas · 1/6 Especies',
      intelNote:
        'Ninguna silueta es de fiar: dos Zoroark Nv. 130 (Hisui y Teselia) se mezclan con cebos débiles a Lucha, Psíquico y Fantasma.',
      levelCap: 100,
      hasBossAce: true,
      bossAceWarning:
        'Doble As Nv. 130 con Ilusión (50/50 aleatorio en Turno 1). ¡Cuidado con apretar ataques súper eficaces a ciegas!',
    },
    puzzleConditions: {
      extractionVictoryTurns: 5,
      extractionLabel:
        '💼 Extracción del Maletín de Zacian · Sobrevive 5 turnos (o vence al Hombre Rata)',
      biomeLabel: '💼 Banquete de Wyndon · Condición Alternativa: Extracción (5 Turnos)',
      biomeCounterHint:
        'No estás obligado a tumbar a los dos Zoroark Nv. 130: sobrevive 5 turnos con al menos 1 Pokémon en pie para asegurar el Maletín de Zacian y escapar.',
    },
    scriptedEnemyRules,
    traces,
    flags,
  };
}



/* ===================== Puzzle 01: La Trampa del Sol (3v3 Dobles con PuzzleConditions) ===================== */

export function resolvePuzzle1SunTrapBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const showHint = String(flags.puzzle_hint ?? 'show') !== 'hide';

  const playerBlocks: ShowdownSetBlock[] = [
    {
      species: 'Inkay',
      item: 'Focus Sash',
      ability: 'Contrary',
      level: 100,
      evs: '252 HP / 4 Def / 252 SpD',
      nature: 'Sassy',
      moves: ['Topsy-Turvy', 'Trick Room', 'Foul Play', 'Protect'],
    },
    {
      species: 'Sableye',
      item: 'Sitrus Berry',
      ability: 'Prankster',
      level: 100,
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Fake Out', 'Foul Play', 'Quash', 'Protect'],
    },
    {
      species: 'Ditto',
      item: 'Choice Scarf',
      ability: 'Imposter',
      level: 100,
      evs: '252 HP / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Transform'],
    },
  ];

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Metagross-Mega',
      ability: 'Tough Claws',
      level: 100,
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Meteor Mash', 'Bullet Punch', 'Ice Punch', 'Protect'],
    },
    {
      species: 'Volcarona',
      item: 'Heavy-Duty Boots',
      ability: 'Flame Body',
      level: 100,
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Heat Wave', 'Bug Buzz', 'Giga Drain', 'Protect'],
    },
    {
      species: 'Garchomp',
      item: 'Life Orb',
      ability: 'Rough Skin',
      level: 100,
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Dragon Claw', 'Earthquake', 'Rock Slide', 'Protect'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'puzzle1-t1-volcarona-heatwave',
      turn: 1,
      actorSpecies: 'Volcarona',
      forceMoveId: 'heatwave',
      once: true,
      description: 'Turno 1 scripteado: Volcarona (+2 SpA/+2 Spe bajo Sol) usa Heat Wave.',
      tauntLine: '«¡Jajaja, qué calor hace allá afuera! ¡Yo aquí con el aire en 18 grados! ¡Volcarona, Onda Ígnea!»',
    },
    {
      id: 'puzzle1-t1-metagross-mash',
      turn: 1,
      actorSpecies: 'Metagross-Mega',
      forceMoveId: 'meteormash',
      targetSpec: 'species:Inkay',
      once: true,
      description: 'Turno 1 scripteado: Mega Metagross (+2 Atk/+1 Spe) lanza Meteor Mash sobre Inkay.',
      tauntLine: '«Cámara 1 fijada en ese calamar nivel tutorial. ¡Mega Metagross, Puño Meteoro a Inkay!»',
    },
    {
      id: 'puzzle1-t2-metagross-bp',
      turn: 2,
      actorSpecies: 'Metagross-Mega',
      forceMoveId: 'bulletpunch',
      targetSpec: 'species:Inkay',
      once: true,
      description: 'Turno 2 scripteado: Mega Metagross remata a Inkay con Bullet Punch.',
      tauntLine: '«¿Banda Focus? Bro, eso es de generación pasada. ¡Puño Bala para el clip!»',
    },
    {
      id: 'puzzle1-t2-volcarona-heatwave',
      turn: 2,
      actorSpecies: 'Volcarona',
      forceMoveId: 'heatwave',
      once: true,
      description: 'Turno 2 scripteado: Volcarona repite Heat Wave bajo el Sol Intenso.',
      tauntLine: '«¡Click, click, spam de Onda Ígnea! ¡Mi vínculo de fibra óptica no pierde contra nadie!»',
    },
    {
      id: 'puzzle1-t3-garchomp-eq',
      turn: 3,
      actorSpecies: 'Garchomp',
      forceMoveId: 'earthquake',
      once: true,
      description: 'Turno 3 scripteado: Garchomp entra presionando con Earthquake.',
      tauntLine: '«¡Espérate, se me cayó un cheeto al joystick! ¡Garchomp, Terremoto a todo!»',
    },
  ];

  const traces: DecisionTraceItem[] = [
    {
      id: 'pz1-field',
      category: 'rival-team',
      choiceLabel: 'Condiciones de Arena Pre-Combate',
      flagKey: 'puzzle_field',
      flagValue: 'sun+tw+sr',
      effectTitle: 'Sol Intenso + Viento Afín (Rival) + Trampa Rocas (Aliado)',
      effectDetail:
        'Comienzas en desventaja masiva: Sableye inicia herido al 65% PS y las rocas castigan cualquier cambio.',
    },
    {
      id: 'pz1-boosts',
      category: 'rival-team',
      choiceLabel: 'Amenazas Pre-Boosteadas',
      flagKey: 'puzzle_boosts',
      flagValue: 'mega+quiver',
      effectTitle: 'Mega Metagross (+2 Atk/+1 Spe) & Volcarona (+2 SpA/+2 SpD/+2 Spe)',
      effectDetail:
        'Ambas amenazas rivales ya están potenciadas desde el Turno 1. Fuerza bruta no basta: usa Topsy-Turvy, Fake Out, Foul Play y Ditto.',
    },
    {
      id: 'pz1-ai',
      category: 'ai-script',
      choiceLabel: showHint ? 'Analizar patrón del Puzzle' : 'Modo Puzzle Puro',
      flagKey: 'puzzle_hint',
      flagValue: showHint ? 'show' : 'hide',
      effectTitle: 'Turnos 1 y 2 100% Scripteados',
      effectDetail: showHint
        ? 'T1: Volcarona Heat Wave + Metagross Meteor Mash a Inkay. T2: Metagross Bullet Punch a Inkay + Volcarona Heat Wave.'
        : 'Ocultaste la pista táctica. Lee el comportamiento enemigo en vivo.',
    },
  ];

  return {
    chapterId: 'puzzle-01-sun-trap',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Puzzle 3v3 Dobles',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'El Estratega Solar',
    rivalTitle: 'Tirano del Ladder OU · Cabina con A/C',
    rivalCharId: 'solar_strategist',
    rivalProfile: {
      name: 'El Estratega Solar',
      title: 'Tirano del Ladder OU · Cabina con A/C',
      bio: 'Niño mimado en pijama manchada, pantuflas de Snorlax, visor VR y seis pantallas dentro de una cabina móvil con aire acondicionado. Obsesionado con el brainrot y los rankings de OU, pretende tomar el trono sin forjar jamás un vínculo real.',
      tacticalInsight:
        'Calcula sinergias de clima y boosts desde su sillón motorizado como si fuera una hoja de Excel, pero entra en pánico en cuanto le inviertes el guion.',
      archetypeTag: 'Puzzle · Sátira OU',
    },
    arenaTheme: 'sunlit-courtyard',
    playerTeamSummary: 'Inkay (Focus Sash), Sableye (65% PS), Ditto (Choice Scarf)',
    rivalTeamSummary: 'Mega Metagross (+2/+1), Volcarona (+2/+2/+2), Garchomp',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 3,
      intelLabel: 'Puzzle Táctico · 3/3 Especies',
      intelNote:
        'En los Puzzles Tácticos conoces las especies en campo y las condiciones iniciales para diseñar la jugada perfecta.',
      levelCap: 100,
      hasBossAce: false,
      aiScriptHint: showHint
        ? 'Guion confirmado — T1: Volcarona usa Heat Wave y Mega Metagross usa Meteor Mash a Inkay. T2: Mega Metagross usa Bullet Punch a Inkay y Volcarona usa Heat Wave.'
        : 'IA scripteada activa en Turnos 1 y 2 (pistas ocultas por tu elección).',
    },
    puzzleConditions: {
      weather: 'sunnyday',
      sideConditions: {
        p1: ['stealthrock'],
        p2: ['tailwind'],
      },
      pokemonModifiers: [
        {
          side: 'p2',
          slotOrSpecies: 'Metagross-Mega',
          preMega: true,
          boosts: { atk: 2, spe: 1 },
        },
        {
          side: 'p2',
          slotOrSpecies: 'Volcarona',
          boosts: { spa: 2, spd: 2, spe: 2 },
        },
        {
          side: 'p1',
          slotOrSpecies: 'Sableye',
          hpPercent: 65,
        },
      ],
    },
    scriptedEnemyRules,
    traces,
    flags,
  };
}



/* ===================== Flashback Little Cup: Príncipe 6 años (Nv. 5) vs Vespera (Nv. 6–7) ===================== */

export function resolveChampionLittleCupBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const rawLead = String(flags.lc_lead ?? 'larvesta');
  const leadChoice = rawLead === 'rookidee' ? 'riolu' : rawLead;

  let princeBlocks: ShowdownSetBlock[] = [
    {
      species: 'Deino',
      item: 'Assault Vest',
      ability: 'Hustle',
      level: 5,
      evs: '36 HP / 236 SpA / 236 Spe',
      ivs: '0 Atk',
      nature: 'Modest',
      moves: ['Dark Pulse', 'Draco Meteor', 'Incinerate', 'Earth Power'],
    },
    {
      species: 'Larvesta',
      item: 'Eviolite',
      ability: 'Flame Body',
      level: 5,
      evs: '76 HP / 156 Def / 36 SpD / 236 Spe',
      nature: 'Jolly',
      moves: ['Flare Blitz', 'Flame Charge', 'U-turn', 'Morning Sun'],
    },
    {
      species: 'Munchlax',
      item: 'Berry Juice',
      ability: 'Gluttony',
      level: 5,
      teraType: 'Ghost',
      evs: '236 HP / 76 Def / 236 SpD',
      nature: 'Sassy',
      moves: ['Recycle', 'Body Slam', 'Counter', 'Curse'],
    },
    {
      species: 'Larvitar',
      item: 'Flame Orb',
      ability: 'Guts',
      level: 5,
      evs: '196 HP / 244 Atk / 36 Def',
      nature: 'Adamant',
      moves: ['Crunch', 'Earthquake', 'Stone Edge', 'Dragon Dance'],
    },
    {
      species: 'Riolu',
      item: 'Focus Sash',
      ability: 'Prankster',
      level: 5,
      evs: '36 HP / 236 Atk / 236 Spe',
      nature: 'Jolly',
      moves: ['Close Combat', 'Swords Dance', 'Substitute', 'Bullet Punch'],
    },
    {
      species: 'Pikachu',
      gender: 'F',
      item: 'Light Ball',
      ability: 'Lightning Rod',
      level: 5,
      shiny: true,
      teraType: 'Flying',
      evs: '36 Atk / 236 SpA / 236 Spe',
      nature: 'Hasty',
      moves: ['Play Rough', 'Iron Tail', 'Thunderbolt', 'Quick Attack'],
    },
  ];

  // Move chosen lead to slot 1 (default larvesta -> Larvesta lead)
  const targetName =
    leadChoice === 'larvitar'
      ? 'Larvitar'
      : leadChoice === 'riolu'
        ? 'Riolu'
        : 'Larvesta';
  const picked = princeBlocks.find((m) => m.species === targetName);
  if (picked) {
    princeBlocks = [
      picked,
      ...princeBlocks.filter((m) => m.species !== targetName),
    ];
  }

  const championBlocks: ShowdownSetBlock[] = [
    {
      species: 'Onix',
      item: 'Berry Juice',
      ability: 'Sturdy',
      level: 6,
      evs: '76 HP / 236 Atk / 196 Spe',
      nature: 'Jolly',
      moves: ['Stealth Rock', 'Rock Blast', 'Earthquake', 'Taunt'],
    },
    {
      species: 'Mienfoo',
      item: 'Eviolite',
      ability: 'Regenerator',
      level: 6,
      evs: '156 Def / 116 SpD / 236 Spe',
      nature: 'Jolly',
      moves: ['Fake Out', 'High Jump Kick', 'Knock Off', 'U-turn'],
    },
    {
      species: 'Foongus',
      item: 'Eviolite',
      ability: 'Regenerator',
      level: 6,
      evs: '124 HP / 156 Def / 156 SpD / 72 Spe',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Spore', 'Giga Drain', 'Sludge Bomb', 'Clear Smog'],
    },
    {
      species: 'Gastly',
      item: 'Life Orb',
      ability: 'Levitate',
      level: 6,
      evs: '36 Def / 196 SpA / 76 SpD / 196 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Shadow Ball', 'Sludge Bomb', 'Dazzling Gleam', 'Energy Ball'],
    },
    {
      species: 'Pawniard',
      item: 'Eviolite',
      ability: 'Defiant',
      level: 6,
      evs: '156 Atk / 36 Def / 116 SpD / 196 Spe',
      nature: 'Jolly',
      moves: ['Swords Dance', 'Knock Off', 'Iron Head', 'Sucker Punch'],
    },
    {
      nickname: 'Vullaby ★',
      species: 'Vullaby',
      item: 'Eviolite',
      ability: 'Overcoat',
      level: 7,
      evs: '116 HP / 76 Atk / 76 Def / 236 Spe',
      nature: 'Jolly',
      moves: ['Brave Bird', 'Knock Off', 'Roost', 'Defog'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'lc-t1-onix-sr',
      turn: 1,
      actorSpecies: 'Onix',
      forceMoveId: 'stealthrock',
      once: true,
      description: 'Turno 1 scripteado: Onix Nv. 6 abre colocando Stealth Rock para romper Bandas Focus.',
      tauntLine: '«Primera lección de Little Cup, pequeño: controla el terreno. ¡Onix, Trampa Rocas!»',
    },
    {
      id: 'lc-t2-onix-rockblast',
      turn: 2,
      actorSpecies: 'Onix',
      forceMoveId: 'rockblast',
      once: true,
      description: 'Turno 2 scripteado: Onix presiona con Rock Blast.',
      tauntLine: '«Ahora veamos si sabes aguantar la presión. ¡Onix, Pedrada!»',
    },
    {
      id: 'lc-mienfoo-fakeout',
      actorSpecies: 'Mienfoo',
      forceMoveId: 'fakeout',
      once: true,
      description: 'Entrada scripteada: Mienfoo Nv. 6 siempre abre con Fake Out al pisar el campo.',
      tauntLine: '«Nunca descuides la prioridad. ¡Mienfoo, Sorpresa!»',
    },
  ];

  const traces: DecisionTraceItem[] = [
    {
      id: 'lc-lead-trace',
      category: 'player-roster',
      choiceLabel:
        leadChoice === 'larvitar'
          ? 'Abrir con Larvitar'
          : leadChoice === 'riolu'
            ? 'Abrir con Riolu'
            : 'Abrir con Larvesta',
      flagKey: 'lc_lead',
      flagValue: leadChoice,
      effectTitle: `Lead elegido: ${
        leadChoice === 'larvitar'
          ? 'Larvitar (Flame Orb + Guts)'
          : leadChoice === 'riolu'
            ? 'Riolu (Prankster + Focus Sash)'
            : 'Larvesta (Flame Body + Eviolite)'
      }`,
      effectDetail:
        'Reordena tu equipo Nivel 5 para enfrentar a Onix Nv. 6 desde el Turno 1.',
    },
    {
      id: 'lc-cap-trace',
      category: 'rival-team',
      choiceLabel: 'Regla de Flashback (gen9customgame)',
      flagKey: 'lc_cap',
      flagValue: '5-vs-6/7',
      effectTitle: 'Cap Little Cup roto: Nv. 5 vs Nv. 6–7',
      effectDetail:
        'Vespera usa 5 Pokémon Nv. 6 S-Tier y a su As Vullaby ★ Nv. 7. Aprovecha a Riolu (Focus Sash + Prankster), Pikachu ★ (Light Ball) o Munchlax Tera Ghost (Curse + Recycle + Counter).',
    },
    {
      id: 'lc-ai-trace',
      category: 'ai-script',
      choiceLabel: 'Lección de Vespera',
      flagKey: 'lc_script',
      flagValue: 'onix-t1-sr',
      effectTitle: 'IA Scripteada: Onix abre con Stealth Rock en T1',
      effectDetail:
        'Puedes presionar a Onix desde Turno 1 con Riolu (Close Combat / Substitute), Larvitar (Earthquake + Guts) o Deino especial antes de que entre Vullaby ★.',
    },
  ];

  return {
    chapterId: 'flashback-lc-champion',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: 'Little Cup Nv. 5 vs Nv. 6–7',
    playerName: 'Príncipe (6 años)',
    playerCharId: 'prince',
    rivalName: 'Vespera',
    rivalTitle: 'Campeona de Pokétopia · Meta LC Nv. 6–7',
    rivalCharId: 'champion',
    arenaTheme: 'royal-training-ground',
    playerTeamSummary: 'Crías Nv. 5 (Deino, Larvesta, Munchlax, Larvitar, Riolu, Pikachu ★)',
    rivalTeamSummary: 'Inteligencia parcial: 3/6 especies (Nv. 6 y Ace Nv. 7)',
    playerShowdownPaste: buildShowdownPaste(princeBlocks),
    rivalShowdownPaste: buildShowdownPaste(championBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 6,
      intelLabel: 'Flashback LC · 3/6 Especies',
      intelNote:
        'Corriendo en gen9customgame para permitir que La Campeona rompa el cap Nv. 5 de Little Cup con su escuadrón Nv. 6 y su As Nv. 7.',
      levelCap: 5,
      hasBossAce: true,
      bossAceWarning:
        'Jefe Final Little Cup: el equipo de La Campeona está en Nv. 6 y su As (Vullaby ★) rompe el límite llegando al Nivel 7.',
      aiScriptHint:
        'Turno 1 scripteado: Onix siempre coloca Trampa Rocas. Evita activar Defiant de Pawniard con Growlithe y conserva a Ralts con Focus Sash + Destiny Bond para Vullaby Nv. 7.',
    },
    scriptedEnemyRules,
    traces,
    flags,
  };
}



/* ===================== Duelo 01: Duelo de Honor (gen91v1 · Bring 3, Pick 1) ===================== */

export function resolveDuel1Honor1v1Battle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const rivalRead = String(flags.rival_read ?? 'ironcrown');
  const rivalSlot =
    rivalRead === 'skeledirge' ? 2 : rivalRead === 'urshifu' ? 3 : 1;

  const playerBlocks: ShowdownSetBlock[] = [
    {
      species: 'Gallade',
      item: 'Choice Band',
      ability: 'Sharpness',
      level: 100,
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Sacred Sword', 'Psycho Cut', 'Leaf Blade', 'Aqua Cutter'],
    },
    {
      species: 'Primarina',
      item: 'Choice Specs',
      ability: 'Torrent',
      level: 100,
      evs: '248 HP / 120 Def / 140 SpA',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Hydro Cannon', 'Moonblast', 'Psychic Noise', 'Icy Wind'],
    },
    {
      species: 'Metagross',
      item: 'Weakness Policy',
      ability: 'Clear Body',
      level: 100,
      evs: '252 HP / 176 Atk / 80 Def',
      nature: 'Adamant',
      moves: ['Meteor Mash', 'Earthquake', 'Bullet Punch', 'Iron Defense'],
    },
  ];

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Iron Crown',
      item: 'Booster Energy',
      ability: 'Quark Drive',
      level: 100,
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '20 Atk',
      moves: ['Tachyon Cutter', 'Psychic', 'Focus Blast', 'Calm Mind'],
    },
    {
      species: 'Skeledirge',
      item: 'Throat Spray',
      ability: 'Unaware',
      level: 100,
      evs: '248 HP / 84 Def / 176 SpA',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Torch Song', 'Shadow Ball', 'Slack Off', 'Encore'],
    },
    {
      species: 'Urshifu',
      item: 'Choice Band',
      ability: 'Unseen Fist',
      level: 100,
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Wicked Blow', 'Close Combat', 'Sucker Punch', 'Iron Head'],
    },
  ];

  const readNames: Record<string, string> = {
    ironcrown: 'Iron Crown (Booster Energy)',
    skeledirge: 'Skeledirge (Unaware)',
    urshifu: 'Urshifu (Choice Band)',
  };

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'duel1v1-t1-ironcrown',
      turn: 1,
      actorSpecies: 'Iron Crown',
      forceMoveId: 'tachyoncutter',
      once: true,
      description: 'Turno 1 1v1: Iron Crown presiona con doble golpe Tachyon Cutter.',
      tauntLine: '«¡Por cada frontera que tu imperio sometió! ¡Iron Crown, Taquión Cortante!»',
    },
    {
      id: 'duel1v1-t1-skeledirge',
      turn: 1,
      actorSpecies: 'Skeledirge',
      forceMoveId: 'torchsong',
      once: true,
      description: 'Turno 1 1v1: Skeledirge activa Throat Spray con Torch Song.',
      tauntLine: '«¡Que el fuego de los nuestros queme tu trono! ¡Skeledirge, Canto Ardiente!»',
    },
    {
      id: 'duel1v1-t1-urshifu',
      turn: 1,
      actorSpecies: 'Urshifu',
      forceMoveId: 'wickedblow',
      once: true,
      description: 'Turno 1 1v1: Urshifu busca OHKO crítico con Wicked Blow.',
      tauntLine: '«En un duelo a muerte basta un solo golpe limpio. ¡Urshifu, Golpe Oscuro!»',
    },
  ];

  return {
    chapterId: 'duel-01-honor-1v1',
    format: 'singles',
    formatId: 'gen91v1',
    formatLabel: '1v1 · Bring 3, Pick 1',
    interactiveTeamPreview: true,
    openTeamsheet: true,
    preferredRivalTeamOrder: `team ${rivalSlot}`,
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'La Duelista de la Frontera',
    rivalTitle: 'Guerrera Insumisa · Duelo a Muerte 1v1',
    rivalCharId: 'court_duelist',
    rivalProfile: {
      name: 'La Duelista de la Frontera',
      title: 'Guerrera Insumisa · Duelo a Muerte 1v1',
      bio: 'Guerrera curtida que cruzó medio continente hasta Galar para terminar con la subyugación de su pueblo. Desafía al heredero del imperio a un duelo 1v1 a muerte sin relevos ni clemencia.',
      tacticalInsight:
        'Pelea con convicción absoluta y cero miedo a arriesgarlo todo en el primer cruce. Si lees mal su postura antes de la campana, no habrá segundo turno.',
      archetypeTag: 'Duelo a Muerte · 1v1',
    },
    arenaTheme: 'honor-duel-hall',
    playerTeamSummary: 'Trío Real: Gallade, Primarina, Metagross (Elige 1)',
    rivalTeamSummary: 'Trío Rival: Iron Crown, Skeledirge, Urshifu (Elige 1)',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 3,
      intelLabel: 'Team Preview 1v1 · 3/3 Especies',
      intelNote:
        'En 1v1 ves los 3 Pokémon del rival y eliges solo 1 para combate a muerte súbita sin cambios. También puedes consultar el Teamsheet.',
      levelCap: 100,
      hasBossAce: false,
      aiScriptHint: `Pista de la escena Ink: todo indica que el rival elegirá a ${readNames[rivalRead] ?? 'Iron Crown'} en el Team Preview.`,
    },
    scriptedEnemyRules,
    traces: [
      {
        id: '1v1-read',
        category: 'ai-script',
        choiceLabel: `Pista observada: ${readNames[rivalRead] ?? 'Iron Crown'}`,
        flagKey: 'rival_read',
        flagValue: rivalRead,
        effectTitle: 'Lectura de Team Preview 1v1',
        effectDetail:
          'Elige el counter adecuado entre Gallade, Primarina y Metagross durante la selección interactiva 1 de 3.',
      },
      {
        id: '1v1-format',
        category: 'player-set',
        choiceLabel: 'Reglas oficiales gen91v1',
        flagKey: 'format',
        flagValue: 'gen91v1',
        effectTitle: 'Sin cambios · Objetos de burst y aguante',
        effectDetail:
          'Choice Band Gallade, Choice Specs Primarina y Weakness Policy Metagross forman un triángulo táctico completo.',
      },
    ],
    flags,
  };
}

/* ===================== Puzzle Monotype: Choque de Estandartes (gen9monotype · Eléctrico vs Tierra) ===================== */

export function resolveChapter2MonotypeBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const doctrine = String(flags.steel_doctrine ?? 'scarf_gholdengo');

  // Player: Monotype ELECTRIC anti-Tierra (0 ataques Eléctricos muertos · 4 inmunidades a Tierra + Competitive + Grass Knot/Psyshock/Ice Punch!)
  const playerBlocks: ShowdownSetBlock[] = [
    {
      species: 'Rotom-Wash',
      item: 'Leftovers',
      ability: 'Levitate',
      level: 100,
      evs: '252 HP / 212 Def / 44 Spe',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Hydro Pump', 'Will-O-Wisp', 'Pain Split', 'Nasty Plot'],
    },
    {
      species: 'Zapdos',
      item: 'Heavy-Duty Boots',
      ability: 'Static',
      level: 100,
      evs:
        doctrine === 'bulky_steel'
          ? '248 HP / 220 Def / 40 Spe'
          : '252 SpA / 4 SpD / 252 Spe',
      nature: doctrine === 'bulky_steel' ? 'Bold' : 'Timid',
      moves: ['Hurricane', 'Heat Wave', 'U-turn', 'Roost'],
    },
    {
      species: 'Kilowattrel',
      item: 'Focus Sash',
      ability: 'Competitive',
      level: 100,
      evs: '252 SpA / 4 SpD / 252 Spe',
      nature: 'Timid',
      moves: ['Hurricane', 'Air Slash', 'Tailwind', 'U-turn'],
    },
    {
      species: 'Iron Hands',
      item: 'Assault Vest',
      ability: 'Quark Drive',
      level: 100,
      evs: '248 HP / 252 Atk / 8 SpD',
      nature: 'Adamant',
      moves: ['Ice Punch', 'Drain Punch', 'Close Combat', 'Heavy Slam'],
    },
    {
      species: 'Raichu-Alola',
      item: doctrine === 'bulky_steel' ? 'Focus Sash' : 'Life Orb',
      ability: 'Surge Surfer',
      level: 100,
      evs: '252 SpA / 4 SpD / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Grass Knot', 'Psyshock', 'Surf', 'Nasty Plot'],
    },
    {
      species: 'Eelektross',
      item: 'Leftovers',
      ability: 'Levitate',
      level: 100,
      evs: '252 HP / 4 Atk / 252 SpA',
      nature: 'Quiet',
      moves: ['Giga Drain', 'Flamethrower', 'Knock Off', 'U-turn'],
    },
  ];

  // Rival: Monotype GROUND (uno de los arquetipos más dominantes y temidos de Smogon Monotype!)
  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Hippowdon',
      item: 'Leftovers',
      ability: 'Sand Stream',
      level: 100,
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Stealth Rock', 'Earthquake', 'Slack Off', 'Whirlwind'],
    },
    {
      species: 'Excadrill',
      item: 'Life Orb',
      ability: 'Sand Rush',
      level: 100,
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Earthquake', 'Iron Head', 'Rock Slide', 'Swords Dance'],
    },
    {
      species: 'Landorus-Therian',
      item: 'Choice Scarf',
      ability: 'Intimidate',
      level: 100,
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Earthquake', 'Stone Edge', 'U-turn', 'Crunch'],
    },
    {
      species: 'Great Tusk',
      item: 'Heavy-Duty Boots',
      ability: 'Protosynthesis',
      level: 100,
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Headlong Rush', 'Close Combat', 'Ice Spinner', 'Rapid Spin'],
    },
    {
      species: 'Gastrodon',
      item: 'Heavy-Duty Boots',
      ability: 'Storm Drain',
      level: 100,
      evs: '252 HP / 4 Def / 252 SpD',
      nature: 'Calm',
      ivs: '0 Atk',
      moves: ['Earth Power', 'Ice Beam', 'Recover', 'Clear Smog'],
    },
    {
      species: 'Clodsire',
      item: 'Black Sludge',
      ability: 'Water Absorb',
      level: 100,
      evs: '252 HP / 4 Def / 252 SpD',
      nature: 'Careful',
      moves: ['Earthquake', 'Poison Jab', 'Recover', 'Spikes'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'mono-t1-hippo-sr',
      turn: 1,
      actorSpecies: 'Hippowdon',
      forceMoveId: 'stealthrock',
      once: true,
      description: 'Turno 1 Monotype: Hippowdon desata Arena y coloca Stealth Rock contra tus Voladores.',
      tauntLine: '«¡Que la arena trague tus rayos! ¡Hippowdon, Trampa Rocas!»',
    },
    {
      id: 'mono-clodsire-spikes',
      actorSpecies: 'Clodsire',
      forceMoveId: 'spikes',
      once: true,
      description: 'Entrada de Clodsire: absorbe Agua y siembra Púas para castigar tus pivotes.',
      tauntLine: '«¿Agua contra mi estandarte? Clodsire la bebe entera. ¡Púas!»',
    },
  ];

  return {
    chapterId: 'ch2-monotype-banners',
    format: 'singles',
    formatId: 'gen9monotype',
    formatLabel: 'Puzzle Monotype · Eléctrico vs Tierra',
    interactiveTeamPreview: true,
    openTeamsheet: false,
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Lady Terra',
    rivalTitle: 'Fanática del Monotype · Tierra Meta (Arena)',
    rivalCharId: 'poketopia_croupier',
    arenaTheme: 'banner-battlefield',
    playerTeamSummary: 'Monotype Eléctrico (0 ataques Eléctricos muertos): Rotom-Wash, Zapdos, Kilowattrel (Competitive), Iron Hands, Raichu-Alola, Eelektross',
    rivalTeamSummary: 'Monotype Tierra Meta (Arena + Storm Drain + Water Absorb · 6 visibles en Team Preview)',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 6,
      totalSlots: 6,
      intelLabel: 'Puzzle Monotype · Eléctrico vs. Tierra',
      intelNote:
        'Cero ataques eléctricos muertos: cuentas con 4 inmunidades a Tierra (Rotom-Wash, Zapdos, Kilowattrel, Eelektross), Competitive en Kilowattrel contra Intimidate de Landorus-T, Grass Knot + Psyshock en Raichu-Alola e Ice Punch en Iron Hands.',
      levelCap: 100,
      hasBossAce: false,
      aiScriptHint:
        'Hippowdon abre con Arena + Stealth Rock; quema a Excadrill/Great Tusk con Rotom-Wash, entra con Kilowattrel ante Landorus-T para ganar +2 SpA gratis (Competitive), y revienta a Gastrodon/Hippowdon con Grass Knot / Giga Drain y a Clodsire con Psyshock.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'mono-doctrine',
        category: 'player-set',
        choiceLabel:
          doctrine === 'bulky_steel'
            ? 'Doctrina Resistencia (Zapdos Defensivo + Sash)'
            : 'Doctrina Ofensiva (Zapdos Timid + Life Orb)',
        flagKey: 'steel_doctrine',
        flagValue: doctrine,
        effectTitle:
          doctrine === 'bulky_steel'
            ? 'Zapdos Bold + Raichu-Alola Focus Sash'
            : 'Zapdos Timid + Raichu-Alola Life Orb',
        effectDetail:
          doctrine === 'bulky_steel'
            ? 'Maximiza aguante ante Excadrill/Landorus-T y asegura un Nasty Plot + Grass Knot.'
            : 'Presión ofensiva directa con Hurricane/Heat Wave y Grass Knot potenciado.',
      },
      {
        id: 'mono-matchup',
        category: 'rival-team',
        choiceLabel: 'Puzzle Monotype en Desventaja (gen9monotype)',
        flagKey: 'monotype',
        flagValue: 'electric-vs-ground',
        effectTitle: 'Eléctrico vs. Tierra Meta (100% legal en Showdown)',
        effectDetail:
          'Ambos equipos superan el TeamValidator oficial de gen9monotype.',
      },
    ],
    flags,
  };
}

/* ===================== Archivo VGC: Final Mundial 2024 — Luca Ceribelli vs. Yuta Ishigaki ===================== */

export function resolveVgcWorlds2024Battle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const selectedPlayer =
    String(flags.selected_player ?? 'luca') === 'yuta' ? 'yuta' : 'luca';
  const rivalPlan = String(flags.rival_plan ?? flags.yuta_plan ?? 'game1');

  const lucaBlocks: ShowdownSetBlock[] = [
    {
      species: 'Miraidon',
      item: 'Choice Specs',
      ability: 'Hadron Engine',
      level: 50,
      teraType: 'Fairy',
      evs: '44 HP / 4 Def / 244 SpA / 12 SpD / 204 Spe',
      nature: 'Modest',
      moves: ['Electro Drift', 'Draco Meteor', 'Volt Switch', 'Dazzling Gleam'],
    },
    {
      species: 'Whimsicott',
      item: 'Covert Cloak',
      ability: 'Prankster',
      level: 50,
      teraType: 'Dark',
      evs: '236 HP / 164 SpD / 108 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Moonblast', 'Tailwind', 'Light Screen', 'Encore'],
    },
    {
      species: 'Urshifu-Rapid-Strike',
      item: 'Focus Sash',
      ability: 'Unseen Fist',
      level: 50,
      teraType: 'Stellar',
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Adamant',
      moves: ['Surging Strikes', 'Close Combat', 'Aqua Jet', 'Detect'],
    },
    {
      species: 'Ogerpon-Hearthflame',
      item: 'Hearthflame Mask',
      ability: 'Mold Breaker',
      level: 50,
      teraType: 'Fire',
      evs: '188 HP / 76 Atk / 52 Def / 4 SpD / 188 Spe',
      nature: 'Adamant',
      moves: ['Ivy Cudgel', 'Wood Hammer', 'Follow Me', 'Spiky Shield'],
    },
    {
      species: 'Iron Hands',
      item: 'Assault Vest',
      ability: 'Quark Drive',
      level: 50,
      teraType: 'Bug',
      evs: '76 HP / 180 Atk / 12 Def / 236 SpD',
      nature: 'Brave',
      ivs: '0 Spe',
      moves: ['Drain Punch', 'Wild Charge', 'Fake Out', 'Low Kick'],
    },
    {
      species: 'Farigiraf',
      item: 'Electric Seed',
      ability: 'Armor Tail',
      level: 50,
      teraType: 'Water',
      evs: '204 HP / 164 Def / 4 SpA / 108 SpD / 28 Spe',
      nature: 'Bold',
      ivs: '6 Atk',
      moves: ['Psychic Noise', 'Foul Play', 'Helping Hand', 'Trick Room'],
    },
  ];

  const yutaBlocks: ShowdownSetBlock[] = [
    {
      species: 'Calyrex-Ice',
      item: 'Clear Amulet',
      ability: 'As One (Glastrier)',
      level: 50,
      teraType: 'Grass',
      evs: '252 HP / 172 Atk / 84 SpD',
      nature: 'Brave',
      ivs: '1 Spe',
      moves: ['Glacial Lance', 'High Horsepower', 'Protect', 'Trick Room'],
    },
    {
      species: 'Urshifu-Rapid-Strike',
      item: 'Focus Sash',
      ability: 'Unseen Fist',
      level: 50,
      teraType: 'Water',
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Adamant',
      moves: ['Surging Strikes', 'Close Combat', 'Aqua Jet', 'Detect'],
    },
    {
      species: 'Pelipper',
      item: 'Life Orb',
      ability: 'Drizzle',
      level: 50,
      teraType: 'Grass',
      evs: '252 HP / 252 SpA / 4 SpD',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Weather Ball', 'Hurricane', 'Helping Hand', 'Wide Guard'],
    },
    {
      species: 'Amoonguss',
      item: 'Rocky Helmet',
      ability: 'Regenerator',
      level: 50,
      teraType: 'Fire',
      evs: '236 HP / 228 Def / 44 SpD',
      nature: 'Relaxed',
      ivs: '0 Atk / 0 Spe',
      moves: ['Spore', 'Rage Powder', 'Clear Smog', 'Pollen Puff'],
    },
    {
      species: 'Iron Valiant',
      item: 'Booster Energy',
      ability: 'Quark Drive',
      level: 50,
      teraType: 'Ghost',
      evs: '204 HP / 4 Atk / 100 Def / 28 SpD / 172 Spe',
      nature: 'Jolly',
      moves: ['Spirit Break', 'Coaching', 'Wide Guard', 'Encore'],
    },
    {
      species: 'Landorus',
      item: 'Choice Scarf',
      ability: 'Sheer Force',
      level: 50,
      teraType: 'Ghost',
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Modest',
      moves: ['Earth Power', 'Sandsear Storm', 'Sludge Bomb', 'U-turn'],
    },
  ];

  const isPlayingAsYuta = selectedPlayer === 'yuta';

  // When playing as Luca -> Rival is Yuta (Iron Valiant + Landorus lead, Pelipper/Amoonguss + Calyrex-Ice back)
  // When playing as Yuta -> Rival is Luca (Whimsicott + Miraidon lead, Iron Hands + Farigiraf OR Urshifu-R + Ogerpon-H back)
  const preferredRivalTeamOrder = isPlayingAsYuta
    ? rivalPlan === 'game2'
      ? 'team 2134'
      : 'team 2156'
    : rivalPlan === 'game2'
      ? 'team 5641'
      : 'team 5631';

  const scriptedEnemyRules: ScriptedEnemyRule[] = isPlayingAsYuta
    ? [
        {
          id: 'vgc-luca-t1-tailwind',
          turn: 1,
          actorSpecies: 'Whimsicott',
          forceMoveId: 'tailwind',
          once: true,
          description:
            'Final Mundial T1: Whimsicott (Prankster) asegura velocidad con Tailwind para Miraidon.',
          tauntLine: '«¡Control del ritmo desde el inicio! ¡Whimsicott, Viento Afín!»',
        },
        {
          id: 'vgc-luca-t1-gleam',
          turn: 1,
          actorSpecies: 'Miraidon',
          forceMoveId: 'dazzlinggleam',
          once: true,
          description:
            'Final Mundial T1: Miraidon Choice Specs presiona a ambos rivales con Dazzling Gleam.',
          tauntLine: '«¡Presión en área con Gafas Elección! ¡Miraidon, Brillo Mágico!»',
        },
        {
          id: 'vgc-luca-hands-fakeout',
          actorSpecies: 'Iron Hands',
          forceMoveId: 'fakeout',
          targetSpec: 'species:Calyrex-Ice',
          once: true,
          description:
            'Entrada de Iron Hands: intenta frenar el Espacio Raro rival con Fake Out.',
          tauntLine: '«¡No tan rápido con ese Espacio Raro! ¡Ferropalmas, Sorpresa!»',
        },
        {
          id: 'vgc-luca-farigiraf-hh',
          actorSpecies: 'Farigiraf',
          forceMoveId: 'helpinghand',
          once: true,
          description:
            'Sinergia Mundial: Farigiraf potencia el ataque de su compañero con Helping Hand.',
          tauntLine: '«¡Refuerzo de Farigiraf para cerrar el turno!»',
        },
      ]
    : [
        {
          id: 'vgc-t1-valiant-spiritbreak',
          turn: 1,
          actorSpecies: 'Iron Valiant',
          forceMoveId: 'spiritbreak',
          targetSpec: 'species:Miraidon',
          once: true,
          description:
            'Final Mundial T1: Iron Valiant presiona con Spirit Break para bajar el SpA de Miraidon.',
          tauntLine:
            '«¡Presión directa sobre Miraidon! ¡Iron Valiant, Choque Anímico!»',
        },
        {
          id: 'vgc-t1-landorus-sandsear',
          turn: 1,
          actorSpecies: 'Landorus',
          forceMoveId: 'sandsearstorm',
          once: true,
          description:
            'Final Mundial T1: Landorus Choice Scarf presiona en área con Sandsear Storm.',
          tauntLine: '«¡Control total del centro! ¡Landorus, Simún de Arena!»',
        },
        {
          id: 'vgc-calyrex-tr',
          actorSpecies: 'Calyrex-Ice',
          forceMoveId: 'trickroom',
          once: true,
          description:
            'Mid-game Mundial: Calyrex-Ice intenta invertir velocidades con Trick Room.',
          tauntLine:
            '«Es hora de invertir el ritmo de la final. ¡Calyrex, Espacio Raro!»',
        },
        {
          id: 'vgc-pelipper-wideguard',
          actorSpecies: 'Pelipper',
          condition: 'playerHasSpecies',
          requiredPlayerSpecies: 'Miraidon',
          forceMoveId: 'helpinghand',
          once: true,
          description:
            'Sinergia Mundial: Pelipper potencia a su compañero con Helping Hand bajo Lluvia.',
          tauntLine: '«¡Lluvia y Refuerzo de Pelipper para asegurar el KO!»',
        },
      ];

  const playerName = isPlayingAsYuta ? 'Yuta Ishigaki' : 'Luca Ceribelli';
  const rivalName = isPlayingAsYuta ? 'Luca Ceribelli' : 'Yuta Ishigaki';

  return {
    chapterId: 'archive-vgc-2024',
    format: 'doubles',
    formatId: 'gen9vgc2024regg',
    formatLabel: 'VGC Reg G · Dobles 4v4 Nv. 50',
    interactiveTeamPreview: true,
    openTeamsheet: true,
    preferredRivalTeamOrder,
    playerName,
    playerCharId: isPlayingAsYuta ? 'champion' : 'prince',
    rivalName,
    rivalTitle: 'Final Mundial VGC 2024 · Honolulu',
    rivalCharId: isPlayingAsYuta ? 'prince' : 'champion',
    arenaTheme: 'vgc-worlds-stage',
    playerTeamSummary: isPlayingAsYuta
      ? 'Yuta Ishigaki (Calyrex-Ice, Urshifu-R, Pelipper, Amoonguss, Iron Valiant, Landorus)'
      : 'Luca Ceribelli (Miraidon, Whimsicott, Urshifu-R, Ogerpon-H, Iron Hands, Farigiraf)',
    rivalTeamSummary: isPlayingAsYuta
      ? 'Luca Ceribelli (Miraidon, Whimsicott, Urshifu-R, Ogerpon-H, Iron Hands, Farigiraf)'
      : 'Yuta Ishigaki (Calyrex-Ice, Urshifu-R, Pelipper, Amoonguss, Iron Valiant, Landorus)',
    playerShowdownPaste: buildShowdownPaste(
      isPlayingAsYuta ? yutaBlocks : lucaBlocks
    ),
    rivalShowdownPaste: buildShowdownPaste(
      isPlayingAsYuta ? lucaBlocks : yutaBlocks
    ),
    rivalIntel: {
      visibleSpeciesCount: 6,
      totalSlots: 6,
      intelLabel: 'Open Teamsheets Oficiales · 6/6',
      intelNote:
        'Reglamento oficial de Campeonato Mundial: ambos equipos tienen Open Teamsheets visibles (objetos, habilidades, teratipos y movimientos). Elige 4 de 6 en Team Preview.',
      levelCap: 50,
      hasBossAce: false,
      aiScriptHint: isPlayingAsYuta
        ? rivalPlan === 'game2'
          ? 'Plan Juego 2: Luca abre con Whimsicott (Tailwind) + Miraidon (Dazzling Gleam) y reserva Urshifu-R + Ogerpon-H.'
          : 'Plan Juego 1: Luca abre con Whimsicott (Tailwind) + Miraidon (Dazzling Gleam) y reserva Iron Hands + Farigiraf.'
        : rivalPlan === 'game2'
          ? 'Plan Juego 2: Yuta abre con Iron Valiant + Landorus y reserva Amoonguss + Calyrex-Ice (Espacio Raro).'
          : 'Plan Juego 1: Yuta abre con Iron Valiant + Landorus y reserva Pelipper (Lluvia) + Calyrex-Ice (Espacio Raro).',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'vgc-side',
        category: 'player-roster',
        choiceLabel: isPlayingAsYuta
          ? 'Bando elegido: Yuta Ishigaki'
          : 'Bando elegido: Luca Ceribelli',
        flagKey: 'selected_player',
        flagValue: selectedPlayer,
        effectTitle: isPlayingAsYuta
          ? 'Piloteas el núcleo de Calyrex-Ice (Japón)'
          : 'Piloteas el núcleo de Miraidon (Italia)',
        effectDetail: isPlayingAsYuta
          ? 'Controlas a Calyrex-Ice, Iron Valiant, Landorus, Pelipper, Amoonguss y Urshifu-R frente a la IA de Luca.'
          : 'Controlas a Miraidon, Whimsicott, Urshifu-R, Ogerpon-H, Iron Hands y Farigiraf frente a la IA de Yuta.',
      },
      {
        id: 'vgc-plan',
        category: 'ai-script',
        choiceLabel: isPlayingAsYuta
          ? rivalPlan === 'game2'
            ? 'Plan Rival Juego 2 (Urshifu-R + Ogerpon-H)'
            : 'Plan Rival Juego 1 (Iron Hands + Farigiraf)'
          : rivalPlan === 'game2'
            ? 'Plan Rival Juego 2 (Amoonguss + Calyrex-Ice)'
            : 'Plan Rival Juego 1 (Pelipper + Calyrex-Ice)',
        flagKey: 'rival_plan',
        flagValue: rivalPlan,
        effectTitle: isPlayingAsYuta
          ? 'Apertura oficial de Luca Ceribelli'
          : 'Apertura oficial de Yuta Ishigaki',
        effectDetail: isPlayingAsYuta
          ? 'Whimsicott + Miraidon en Turno 1 con Viento Afín y Brillo Mágico.'
          : 'Iron Valiant + Landorus en Turno 1, con pivote mid-game hacia Calyrex-Ice (Trick Room).',
      },
    ],
    flags,
  };
}

/* ===================== Archivo VGC 2014: Final Mundial Washington D.C. — Se Jun Park (Pachirisu ★) vs. Jeudy Azzarelli ===================== */

export function resolveVgcWorlds2014PachirisuBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const selectedPlayer =
    String(flags.selected_player ?? 'sejun') === 'jeudy' ? 'jeudy' : 'sejun';

  const sejunBlocks: ShowdownSetBlock[] = [
    {
      nickname: 'Pachirisu ★',
      species: 'Pachirisu',
      item: 'Sitrus Berry',
      ability: 'Volt Absorb',
      level: 50,
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Follow Me', 'Nuzzle', 'Super Fang', 'Protect'],
    },
    {
      species: 'Gyarados',
      item: 'Gyaradosite',
      ability: 'Intimidate',
      level: 50,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Adamant',
      moves: ['Waterfall', 'Earthquake', 'Dragon Dance', 'Protect'],
    },
    {
      species: 'Garchomp',
      item: 'Focus Sash',
      ability: 'Rough Skin',
      level: 50,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Dragon Claw', 'Earthquake', 'Rock Slide', 'Protect'],
    },
    {
      species: 'Gardevoir',
      item: 'Choice Scarf',
      ability: 'Telepathy',
      level: 50,
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Dazzling Gleam', 'Moonblast', 'Psychic', 'Shadow Ball'],
    },
    {
      species: 'Gothitelle',
      item: 'Leftovers',
      ability: 'Shadow Tag',
      level: 50,
      evs: '252 HP / 4 Def / 252 SpD',
      nature: 'Sassy',
      ivs: '0 Atk / 0 Spe',
      moves: ['Psychic', 'Tickle', 'Trick Room', 'Protect'],
    },
    {
      species: 'Talonflame',
      item: 'Life Orb',
      ability: 'Gale Wings',
      level: 50,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Adamant',
      moves: ['Brave Bird', 'Flare Blitz', 'Taunt', 'Protect'],
    },
  ];

  const jeudyBlocks: ShowdownSetBlock[] = [
    {
      species: 'Tyranitar',
      item: 'Tyranitarite',
      ability: 'Sand Stream',
      level: 50,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Rock Slide', 'Crunch', 'Dragon Dance', 'Protect'],
    },
    {
      species: 'Salamence',
      item: 'Choice Scarf',
      ability: 'Intimidate',
      level: 50,
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Draco Meteor', 'Dragon Pulse', 'Flamethrower', 'Hydro Pump'],
    },
    {
      species: 'Garchomp',
      item: 'Rocky Helmet',
      ability: 'Rough Skin',
      level: 50,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Dragon Claw', 'Earthquake', 'Rock Slide', 'Protect'],
    },
    {
      species: 'Zapdos',
      item: 'Sitrus Berry',
      ability: 'Pressure',
      level: 50,
      evs: '252 HP / 148 Def / 108 SpD',
      nature: 'Bold',
      ivs: '0 Atk / 30 Def',
      moves: ['Thunderbolt', 'Hidden Power Ice', 'Tailwind', 'Roost'],
    },
    {
      species: 'Aegislash',
      item: 'Leftovers',
      ability: 'Stance Change',
      level: 50,
      evs: '252 HP / 252 SpA / 4 SpD',
      nature: 'Quiet',
      ivs: '0 Atk / 0 Spe',
      moves: ['Shadow Ball', 'Flash Cannon', 'Substitute', 'King\'s Shield'],
    },
    {
      species: 'Rotom-Mow',
      item: 'Choice Specs',
      ability: 'Levitate',
      level: 50,
      evs: '252 HP / 252 SpA / 4 SpD',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Leaf Storm', 'Thunderbolt', 'Volt Switch', 'Trick'],
    },
  ];

  const isPlayingAsJeudy = selectedPlayer === 'jeudy';
  const playerBlocks = isPlayingAsJeudy ? jeudyBlocks : sejunBlocks;
  const rivalBlocks = isPlayingAsJeudy ? sejunBlocks : jeudyBlocks;

  const scriptedEnemyRules: ScriptedEnemyRule[] = isPlayingAsJeudy
    ? [
        {
          id: 'vgc14-sejun-t1-followme',
          turn: 1,
          actorSpecies: 'Pachirisu',
          forceMoveId: 'followme',
          once: true,
          description: 'Final Mundial 2014 T1: Pachirisu usa Follow Me para absorber Cometa Draco y proteger a Mega-Gyarados.',
          tauntLine: '«¡Pachirisu, Señuelo! ¡Ningún Cometa Draco va a tocar a Gyarados!»',
        },
        {
          id: 'vgc14-sejun-gyara-dd',
          turn: 1,
          actorSpecies: 'Gyarados',
          forceMoveId: 'dragondance',
          once: true,
          description: 'Final Mundial 2014 T1: Gyarados megaevoluciona y baila Danza Dragón detrás de Pachirisu.',
          tauntLine: '«¡Ahora, Gyarados: Megaevolución y Danza Dragón!»',
        },
      ]
    : [
        {
          id: 'vgc14-jeudy-t1-draco',
          turn: 1,
          actorSpecies: 'Salamence',
          forceMoveId: 'dracometeor',
          targetSpec: 'slot:1',
          once: true,
          description: 'Final Mundial 2014 T1: Salamence Choice Scarf dispara Draco Meteor sobre el campo.',
          tauntLine: '«¡Salamence, Cometa Draco a máxima potencia!»',
        },
        {
          id: 'vgc14-jeudy-ttar-rockslide',
          turn: 1,
          actorSpecies: 'Tyranitar',
          forceMoveId: 'rockslide',
          once: true,
          description: 'Final Mundial 2014 T1: Mega-Tyranitar presiona en área con Avalancha bajo la Arena.',
          tauntLine: '«¡Que caiga la Arena de Washington! ¡Mega-Tyranitar, Avalancha!»',
        },
      ];

  return {
    chapterId: 'archive-vgc-2014-pachirisu',
    format: 'doubles',
    formatId: 'gen6vgc2015' as ResolvedBattleConfig['formatId'],
    formatLabel: 'VGC 2014 Worlds · Bring 6 Pick 4 (Gen 6)',
    interactiveTeamPreview: true,
    openTeamsheet: true,
    preferredRivalTeamOrder: isPlayingAsJeudy ? 'team 1236' : 'team 2154',
    playerName: isPlayingAsJeudy ? 'Jeudy Azzarelli' : 'Se Jun Park',
    playerCharId: 'prince',
    rivalName: isPlayingAsJeudy ? 'Se Jun Park' : 'Jeudy Azzarelli',
    rivalTitle: isPlayingAsJeudy
      ? 'Campeón Mundial VGC 2014 · Pachirisu ★'
      : 'Finalista Mundial VGC 2014 · EE. UU.',
    rivalCharId: 'champion',
    arenaTheme: 'vgc-worlds-stage',
    playerTeamSummary: isPlayingAsJeudy
      ? 'Jeudy (EE. UU.): Tyranitar-Mega, Salamence, Garchomp, Zapdos, Aegislash, Rotom-Mow'
      : 'Se Jun Park (Corea): Pachirisu ★, Gyarados-Mega, Garchomp, Gardevoir, Gothitelle, Talonflame',
    rivalTeamSummary: isPlayingAsJeudy
      ? 'Se Jun Park (Open Teamsheet): Pachirisu ★, Gyarados-Mega, Garchomp, Gardevoir, Gothitelle, Talonflame'
      : 'Jeudy Azzarelli (Open Teamsheet): Tyranitar-Mega, Salamence, Garchomp, Zapdos, Aegislash, Rotom-Mow',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 6,
      totalSlots: 6,
      intelLabel: 'Open Teamsheet · Final Mundial VGC 2014 (Washington D.C.)',
      intelNote:
        'Reglas oficiales Gen 6 VGC 2014 (Bring 6, Pick 4, Nv. 50, Megaevolución activa). ¡Pachirisu con Follow Me + Sitrus Berry + Volt Absorb puede redirigir el Draco Meteor de Salamence!',
      levelCap: 50,
      hasBossAce: false,
      aiScriptHint: isPlayingAsJeudy
        ? 'Se Jun suele abrir con Pachirisu (Follow Me) + Mega-Gyarados (Dragon Dance) y cerrar con Garchomp + Talonflame.'
        : 'Jeudy suele abrir con Salamence (Scarf Draco Meteor) + Mega-Tyranitar (Rock Slide) y rematar con Aegislash + Zapdos.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'vgc14-side',
        category: 'player-roster',
        choiceLabel: isPlayingAsJeudy
          ? 'Bando elegido: Jeudy Azzarelli'
          : 'Bando elegido: Se Jun Park (Pachirisu ★)',
        flagKey: 'selected_player',
        flagValue: selectedPlayer,
        effectTitle: isPlayingAsJeudy
          ? 'Piloteas Mega-Tyranitar + Salamence Scarf (EE. UU.)'
          : 'Piloteas a Pachirisu ★ + Mega-Gyarados (Corea del Sur)',
        effectDetail: isPlayingAsJeudy
          ? 'Enfrentas al legendario Pachirisu de Se Jun Park bajo reglas oficiales Gen 6 VGC 2014.'
          : 'Revive la hazaña histórica de Washington D.C. 2014: Follow Me + Nuzzle + Super Fang + Mega-Gyarados.',
      },
    ],
    flags,
  };
}

/* ===================== CAPÍTULO A: El Último Bastión (1 vs 6 Dobles · La Milicia de los Muelles) ===================== */

export function resolveLastBastionBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const dockStance = String(flags.dock_stance ?? 'defiant');

  // Slot 0 = Raid Boss Annihilape; Slot 1 = Hidden empty slot auto-fainted before Turn 1 so @pkmn/sim runs pure 1 vs 6 Doubles!
  const playerBlocks: ShowdownSetBlock[] = [
    {
      species: 'Annihilape',
      item: 'Leftovers',
      ability: 'Defiant',
      level: 100,
      teraType: 'Fire',
      evs: '252 HP / 4 Atk / 252 SpD',
      nature: 'Careful',
      moves: ['Rage Fist', 'Drain Punch', 'Bulk Up', 'Protect'],
    },
    {
      nickname: 'Espacio Vacío',
      species: 'Rookidee',
      ability: 'Keen Eye',
      level: 1,
      moves: ['Peck'],
    },
  ];

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Krookodile',
      item: 'Soft Sand',
      ability: 'Intimidate',
      level: 90,
      teraType: 'Ground',
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Earthquake', 'Crunch', 'Rock Slide', 'Taunt'],
    },
    {
      species: 'Toxicroak',
      item: 'Black Sludge',
      ability: 'Dry Skin',
      level: 90,
      teraType: 'Poison',
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Poison Jab', 'Drain Punch', 'Sucker Punch', 'Fake Out'],
    },
    {
      species: 'Kilowattrel',
      item: 'Focus Sash',
      ability: 'Volt Absorb',
      level: 90,
      teraType: 'Electric',
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Discharge', 'Air Slash', 'Volt Switch', 'Tailwind'],
    },
    {
      species: 'Mudsdale',
      item: 'Assault Vest',
      ability: 'Stamina',
      level: 92,
      teraType: 'Ground',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['High Horsepower', 'Body Press', 'Rock Slide', 'Heavy Slam'],
    },
    {
      species: 'Grimmsnarl',
      item: 'Light Clay',
      ability: 'Prankster',
      level: 92,
      teraType: 'Dark',
      evs: '252 HP / 128 Def / 128 SpD',
      nature: 'Careful',
      moves: ['Spirit Break', 'Reflect', 'Light Screen', 'Thunder Wave'],
    },
    {
      nickname: 'Regirock ★',
      species: 'Regirock',
      item: 'Leftovers',
      ability: 'Clear Body',
      level: 96,
      teraType: 'Dark',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Body Press', 'Rock Slide', 'Iron Defense', 'Drain Punch'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'bastion-t1-krook-eq',
      turn: 1,
      actorSpecies: 'Krookodile',
      forceMoveId: 'earthquake',
      once: true,
      description:
        'Turno 1 Fuego Amigo: Krookodile (tras activar Defiant con Intimidate) usa Earthquake, dañando también a su propio Toxicroak y cargando Rage Fist.',
      tauntLine:
        '«¡Aplasta el puente entero, Krookodile! ¡Terremoto — no me importa si alcanza a Toxicroak!»',
    },
    {
      id: 'bastion-t1-toxicroak-fakeout',
      turn: 1,
      actorSpecies: 'Toxicroak',
      forceMoveId: 'poisonjab',
      targetSpec: 'species:Annihilape',
      once: true,
      description:
        'Turno 1: Toxicroak golpea a Annihilape con Poison Jab, sumando otra carga a Rage Fist.',
      tauntLine: '«¡Pínchalo sin descanso, Toxicroak!»',
    },
    {
      id: 'bastion-kilowattrel-discharge',
      actorSpecies: 'Kilowattrel',
      forceMoveId: 'discharge',
      once: true,
      description:
        'Entrada de Kilowattrel: descarga eléctrica en área sobre el puente (puede herir a su propio aliado).',
      tauntLine: '«¡Chispa al muelle! ¡Kilowattrel, Chispazo a todo lo que se mueva!»',
    },
  ];

  return {
    chapterId: 'challenge-last-bastion',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: '1 vs 6 · Dobles',
    emptyPlayerSlots: [1],
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Capataz de los Muelles',
    rivalTitle: 'La Milicia de los Muelles · Emboscada 1 vs 6',
    rivalCharId: 'dock_militia',
    arenaTheme: 'wyndon-docks',
    playerTeamSummary: '1 Pokémon en pie: Annihilape (Defiant · Tera Fuego · Rage Fist)',
    rivalTeamSummary: 'La Milicia de los Muelles: 6 mercenarios (Krookodile, Toxicroak, Kilowattrel, Mudsdale, Grimmsnarl, Regirock Tera Dark)',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 4,
      totalSlots: 6,
      intelLabel: 'Emboscada 1 vs 6 · Fuego Amigo',
      intelNote:
        'Solo Annihilape sigue consciente en el puente. Krookodile activa tu Defiant (+1 Atk) con Intimidate y dispara Earthquake sobre su propio compañero en Turno 1.',
      levelCap: 95,
      hasBossAce: true,
      bossAceWarning: 'Regirock ★ (Tera Dark) cierra la cuadrilla del muelle.',
      aiScriptHint:
        'En Turno 1 Krookodile tira Earthquake (fuego amigo a Toxicroak) y ambos ataques cargan la potencia de tu Rage Fist.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'bastion-stance',
        category: 'player-set',
        choiceLabel:
          dockStance === 'cautious'
            ? 'Postura prudente (Drain Punch + Protect)'
            : 'Postura Defiant (Bulk Up + Rage Fist)',
        flagKey: 'dock_stance',
        flagValue: dockStance,
        effectTitle: 'Raid Boss Aliado: Annihilape @ Leftovers',
        effectDetail:
          '252 HP / 252 SpD Careful con Tera Fuego para aguantar fuego, hada y quemaduras mientras escala Rage Fist.',
      },
      {
        id: 'bastion-friendly-fire',
        category: 'ai-script',
        choiceLabel: 'Milicia indisciplinada en puente estrecho',
        flagKey: 'militia_script',
        flagValue: 'friendly_fire',
        effectTitle: 'Intimidate → Defiant (+1 Atk) + Fuego Amigo',
        effectDetail:
          'Krookodile y Kilowattrel usan ataques de área descuidados que hieren a sus propios aliados.',
      },
    ],
    flags,
  };
}

/* ===================== CAPÍTULO B: Asedio en las Minas de Galar (Back-to-Back + Persistencia) ===================== */

function buildMinesPlayerSquad(minesLead: string): ShowdownSetBlock[] {
  const arcanine: ShowdownSetBlock = {
    species: 'Arcanine',
    item: 'Sitrus Berry',
    ability: 'Intimidate',
    level: 100,
    teraType: 'Water',
    evs: '244 HP / 4 Atk / 108 Def / 116 SpD / 36 Spe',
    nature: 'Careful',
    moves: ['Flare Blitz', 'Extreme Speed', 'Will-O-Wisp', 'Protect'],
  };
  const corviknight: ShowdownSetBlock = {
    species: 'Corviknight',
    item: 'Leftovers',
    ability: 'Mirror Armor',
    level: 100,
    teraType: 'Dragon',
    evs: '252 HP / 252 Def / 4 SpD',
    nature: 'Impish',
    moves: ['Brave Bird', 'Body Press', 'Iron Defense', 'Roost'],
  };
  const dragapult: ShowdownSetBlock = {
    species: 'Dragapult',
    item: 'Life Orb',
    ability: 'Clear Body',
    level: 100,
    teraType: 'Ghost',
    evs: '252 Atk / 4 SpD / 252 Spe',
    nature: 'Jolly',
    moves: ['Dragon Darts', 'Phantom Force', 'U-turn', 'Protect'],
  };
  const gardevoir: ShowdownSetBlock = {
    species: 'Gardevoir',
    item: 'Wise Glasses',
    ability: 'Trace',
    level: 100,
    teraType: 'Fairy',
    evs: '4 HP / 252 SpA / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves: ['Moonblast', 'Psychic', 'Mystical Fire', 'Protect'],
  };

  return minesLead === 'corviknight'
    ? [corviknight, arcanine, dragapult, gardevoir]
    : [arcanine, corviknight, dragapult, gardevoir];
}

export function resolveMinesWave1Battle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const minesLead = String(flags.mines_lead ?? 'arcanine');
  const playerBlocks = buildMinesPlayerSquad(minesLead);

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Excadrill',
      item: 'Focus Sash',
      ability: 'Mold Breaker',
      level: 95,
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Earthquake', 'Iron Head', 'Rock Tomb', 'Stealth Rock'],
    },
    {
      species: 'Coalossal',
      item: 'Heavy-Duty Boots',
      ability: 'Flame Body',
      level: 95,
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Bold',
      moves: ['Flamethrower', 'Power Gem', 'Will-O-Wisp', 'Rapid Spin'],
    },
    {
      nickname: 'Golem Demolición',
      species: 'Golem',
      item: 'Custap Berry',
      ability: 'Sturdy',
      level: 96,
      evs: '252 HP / 252 Atk / 4 Def',
      nature: 'Adamant',
      moves: ['Explosion', 'Earthquake', 'Stone Edge', 'Sucker Punch'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'mines-w1-excadrill-sr',
      turn: 1,
      actorSpecies: 'Excadrill',
      forceMoveId: 'stealthrock',
      once: true,
      description:
        'Oleada 1 T1: Excadrill intenta sembrar Trampa Rocas en el túnel para desgastarte.',
      tauntLine: '«¡Hagan caer el techo del túnel! ¡Excadrill, Trampa Rocas!»',
    },
    {
      id: 'mines-w1-golem-explosion',
      actorSpecies: 'Golem',
      condition: 'hpBelow35OrLast',
      forceMoveId: 'explosion',
      once: true,
      description:
        'Trampa Demolición: Golem (@ Custap Berry + Sturdy) detona EXPLOSION al bajar de 35% PS o quedar como último Pokémon.',
      tauntLine:
        '«¡Si caemos, te llevamos con nosotros! ¡Golem, Baya Chiri y EXPLOSIÓN!»',
    },
  ];

  return {
    chapterId: 'survival-galar-mines',
    battleStageId: 'mines_wave1',
    nextStageLabel: 'Continuar entre el humo → Oleada 2 (Sin Curación)',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: 'Oleada 1/2 · Back-to-Back',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Jefe Zapador Rebelde',
    rivalTitle: 'Oleada 1 · Zapadores Rebeldes (Demolición)',
    rivalCharId: 'mine_sapper',
    arenaTheme: 'galar-mines',
    playerTeamSummary: 'Escuadrón de Fuga (4 Pokémon · Sin curación entre oleadas)',
    rivalTeamSummary: 'Zapadores Rebeldes: Excadrill, Coalossal, Golem (Explosion)',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 3,
      intelLabel: 'Oleada 1/2 · Persistencia Activa',
      intelNote:
        'Todo daño, estado alterado y gasto de PP se transferirá intacto a la Oleada 2. Guarda Protect o Dragapult (Fantasma) para el Explosion de Golem.',
      levelCap: 96,
      hasBossAce: false,
      aiScriptHint:
        'Golem (@ Custap Berry + Sturdy) tiene scripteado usar Explosion cuando quede solo o baje de 35% PS.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'mines-lead',
        category: 'player-roster',
        choiceLabel:
          minesLead === 'corviknight'
            ? 'Lead: Corviknight (Muralla Acero)'
            : 'Lead: Arcanine (Intimidación + Protect)',
        flagKey: 'mines_lead',
        flagValue: minesLead,
        effectTitle: 'Orden de Fuga en las Minas',
        effectDetail:
          'Dragapult (Fantasma) es inmune a Explosion; Corviknight resiste Roca y Normal.',
      },
      {
        id: 'mines-persist-rule',
        category: 'ai-script',
        choiceLabel: 'Modo Supervivencia Back-to-Back',
        flagKey: 'persistence',
        flagValue: 'enabled',
        effectTitle: 'Sin Curación entre Oleada 1 y Oleada 2',
        effectDetail:
          'BattlePersistenceManager exportará tus PS, bajas, estados y PP exactos al terminar.',
      },
    ],
    flags,
  };
}

export function resolveMinesWave2Battle(
  flags: StoryFlags,
  persistedPartyState?: PersistedPartyState
): ResolvedBattleConfig {
  const minesLead = String(flags.mines_lead ?? 'arcanine');
  const playerBlocks = buildMinesPlayerSquad(minesLead);

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Grimmsnarl',
      item: 'Light Clay',
      ability: 'Prankster',
      level: 96,
      evs: '252 HP / 128 Def / 128 SpD',
      nature: 'Careful',
      moves: ['Reflect', 'Light Screen', 'Spirit Break', 'Parting Shot'],
    },
    {
      species: 'Corviknight',
      item: 'Rocky Helmet',
      ability: 'Pressure',
      level: 97,
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Brave Bird', 'Body Press', 'Iron Head', 'Roost'],
    },
    {
      nickname: 'Bisharp ★',
      species: 'Bisharp',
      item: 'Eviolite',
      ability: 'Defiant',
      level: 98,
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Kowtow Cleave', 'Iron Head', 'Sucker Punch', 'Swords Dance'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'mines-w2-grimm-reflect',
      turn: 1,
      actorSpecies: 'Grimmsnarl',
      forceMoveId: 'reflect',
      once: true,
      description:
        'Oleada 2 T1: Grimmsnarl aprovecha tu desgaste alzando Reflect con Prankster.',
      tauntLine:
        '«Tu escuadrón ya sangra. ¡Grimmsnarl, cierra el paso con Reflejo!»',
    },
    {
      id: 'mines-w2-bisharp-sucker',
      actorSpecies: 'Bisharp',
      condition: 'hpBelow60',
      forceMoveId: 'suckerpunch',
      once: true,
      description:
        'Capitán en apuros: Bisharp intenta rematar por prioridad con Sucker Punch.',
      tauntLine: '«¡Nadie sale vivo de estas minas! ¡Bisharp, Golpe Bajo!»',
    },
  ];

  return {
    chapterId: 'survival-galar-mines',
    battleStageId: 'mines_wave2',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: 'Oleada 2/2 · Persistencia Heredada',
    persistedPartyState,
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Capitán de la Guardia Corrupta',
    rivalTitle: 'Oleada 2 · Fuerza de Choque Fresca',
    rivalCharId: 'corrupt_captain',
    arenaTheme: 'galar-mines',
    playerTeamSummary: 'Sobrevivientes de Oleada 1 (PS, PP y Estados heredados sin curación)',
    rivalTeamSummary: 'Capitán Corrupto: Grimmsnarl, Corviknight, Bisharp ★ (Frescos)',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 3,
      intelLabel: 'Oleada 2/2 · Sin Curación',
      intelNote:
        'Inicias con los PS, estados, bajas y PP exactos que te quedaron tras sobrevivir a los Zapadores Rebeldes.',
      levelCap: 97,
      hasBossAce: true,
      bossAceWarning: 'Bisharp ★ Nv.98 (@ Eviolite · Defiant) lidera al Capitán Corrupto.',
      aiScriptHint:
        'Grimmsnarl abre con Reflect en Turno 1; Bisharp busca remate con Sucker Punch bajo 60% PS.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'mines-w2-persist',
        category: 'player-roster',
        choiceLabel: 'Estado heredado desde Oleada 1',
        flagKey: 'persist',
        flagValue: 'true',
        effectTitle: 'BattlePersistenceManager Activo',
        effectDetail:
          'HP exactos, Pokémon debilitados, estados alterados y PP restantes inyectados antes del Turno 1.',
      },
    ],
    flags,
  };
}

/* ===================== CAPÍTULO C: La Falange de Hammerlocke (Triples 6v6 · Gen 6) ===================== */

export function resolveTriplesPhalanxBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const plan = String(flags.phalanx_plan ?? 'gardevoir_center');

  const hitmontop: ShowdownSetBlock = {
    species: 'Hitmontop',
    item: 'Sitrus Berry',
    ability: 'Intimidate',
    level: 100,
    evs: '252 HP / 252 Atk / 4 SpD',
    nature: 'Adamant',
    moves: ['Fake Out', 'Wide Guard', 'Close Combat', 'Feint'],
  };
  const megaGardevoir: ShowdownSetBlock = {
    species: 'Gardevoir',
    item: 'Gardevoirite',
    ability: 'Trace',
    level: 100,
    evs: '4 HP / 252 SpA / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves: ['Hyper Voice', 'Psychic', 'Helping Hand', 'Protect'],
  };
  const talonflame: ShowdownSetBlock = {
    species: 'Talonflame',
    item: 'Sharp Beak',
    ability: 'Gale Wings',
    level: 100,
    evs: '4 HP / 252 Atk / 252 Spe',
    nature: 'Adamant',
    moves: ['Brave Bird', 'Flare Blitz', 'Tailwind', 'Protect'],
  };
  const bench: ShowdownSetBlock[] = [
    {
      species: 'Garchomp',
      item: 'Lum Berry',
      ability: 'Rough Skin',
      level: 100,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Dragon Claw', 'Rock Slide', 'Earthquake', 'Protect'],
    },
    {
      species: 'Rotom-Heat',
      item: 'Safety Goggles',
      ability: 'Levitate',
      level: 100,
      evs: '252 HP / 252 SpA / 4 SpD',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Overheat', 'Thunderbolt', 'Will-O-Wisp', 'Protect'],
    },
    {
      species: 'Milotic',
      item: 'Leftovers',
      ability: 'Competitive',
      level: 100,
      evs: '252 HP / 172 Def / 84 SpA',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Scald', 'Icy Wind', 'Recover', 'Protect'],
    },
  ];

  const playerBlocks =
    plan === 'flank_swap'
      ? [talonflame, megaGardevoir, hitmontop, ...bench]
      : [hitmontop, megaGardevoir, talonflame, ...bench];

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Kangaskhan',
      item: 'Kangaskhanite',
      ability: 'Scrappy',
      level: 100,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Jolly',
      moves: ['Fake Out', 'Return', 'Sucker Punch', 'Power-Up Punch'],
    },
    {
      species: 'Aegislash',
      item: 'Leftovers',
      ability: 'Stance Change',
      level: 100,
      evs: '252 HP / 252 SpA / 4 SpD',
      nature: 'Quiet',
      ivs: '0 Atk / 0 Spe',
      moves: ['Shadow Ball', 'Flash Cannon', 'Wide Guard', 'King\'s Shield'],
    },
    {
      species: 'Togekiss',
      item: 'Sitrus Berry',
      ability: 'Serene Grace',
      level: 100,
      evs: '252 HP / 164 Def / 92 SpD',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Air Slash', 'Dazzling Gleam', 'Follow Me', 'Tailwind'],
    },
    {
      species: 'Greninja',
      item: 'Life Orb',
      ability: 'Protean',
      level: 100,
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Dark Pulse', 'Scald', 'Ice Beam', 'Mat Block'],
    },
    {
      species: 'Landorus-Therian',
      item: 'Choice Scarf',
      ability: 'Intimidate',
      level: 100,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Adamant',
      moves: ['Rock Slide', 'Earthquake', 'U-turn', 'Superpower'],
    },
    {
      species: 'Rotom-Wash',
      item: 'Sitrus Berry',
      ability: 'Levitate',
      level: 100,
      evs: '252 HP / 140 Def / 116 SpD',
      nature: 'Calm',
      ivs: '0 Atk',
      moves: ['Hydro Pump', 'Thunderbolt', 'Will-O-Wisp', 'Protect'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'triples-t1-aegislash-wg',
      turn: 1,
      actorSpecies: 'Aegislash',
      forceMoveId: 'wideguard',
      once: true,
      description:
        'Falange T1: Aegislash en el Centro levanta Wide Guard para frenar el Hyper Voice de Mega Gardevoir.',
      tauntLine:
        '«¡Escudos al centro! ¡Aegislash, Vastaguardia para proteger toda la falange!»',
    },
    {
      id: 'triples-t1-togekiss-tailwind',
      turn: 1,
      actorSpecies: 'Togekiss',
      forceMoveId: 'tailwind',
      once: true,
      description:
        'Falange T1: Togekiss despega Tailwind para acelerar a Mega Kangaskhan y Greninja.',
      tauntLine: '«¡Viento a favor de Hammerlocke! ¡Togekiss, Viento Afín!»',
    },
  ];

  return {
    chapterId: 'showcase-triples-phalanx',
    format: 'triples',
    formatId: 'gen6triplescustomgame',
    formatLabel: 'Triples 6v6 · Gen 6',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Duque de Hammerlocke',
    rivalTitle: 'Caballería del Duque · Falange Triple 6v6',
    rivalCharId: 'hammerlocke_duke',
    arenaTheme: 'hammerlocke-field',
    playerTeamSummary:
      'Falange Real: Hitmontop · Mega Gardevoir (Centro) · Talonflame · Garchomp · Rotom-H · Milotic',
    rivalTeamSummary:
      'Caballería de Hammerlocke: Mega Kangaskhan · Aegislash · Togekiss · Greninja · Landorus-T · Rotom-W',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 6,
      totalSlots: 6,
      intelLabel: 'Triples 6v6 · Posicionamiento Gen 6',
      intelNote:
        'En Triples el Centro alcanza a los 3 rivales; las Esquinas solo alcanzan al frente y al centro, salvo ataques de alcance total como Brave Bird, Air Slash o Dark Pulse.',
      levelCap: 100,
      hasBossAce: false,
      aiScriptHint:
        'En Turno 1 Aegislash usa Wide Guard (rompible con Feint de Hitmontop) y Togekiss levanta Tailwind.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'triples-formation',
        category: 'player-roster',
        choiceLabel:
          plan === 'flank_swap'
            ? 'Flanqueo Veloz (Talonflame Izq · Gardevoir Centro · Hitmontop Der)'
            : 'Falange Clásica (Hitmontop Izq · Gardevoir Centro · Talonflame Der)',
        flagKey: 'phalanx_plan',
        flagValue: plan,
        effectTitle: 'Formación de 3 Líneas Activas + Megaevolución',
        effectDetail:
          'Mega Gardevoir en el Centro alcanza a toda la línea rival con Hyper Voice; Brave Bird de Talonflame cruza de esquina a esquina.',
      },
    ],
    flags,
  };
}

/* ===================== CAPÍTULO D: El Juicio de los Tres Caballeros (Triples 1 vs 3 · Gen 6) ===================== */

export function resolveThreeKnightsBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const aceChoice = String(flags.triad_ace ?? 'charizard');

  const aceBlock: ShowdownSetBlock =
    aceChoice === 'garchomp'
      ? {
          species: 'Garchomp',
          item: 'Life Orb',
          ability: 'Rough Skin',
          level: 100,
          evs: '4 HP / 252 Atk / 252 Spe',
          nature: 'Jolly',
          moves: ['Earthquake', 'Rock Slide', 'Dragon Claw', 'Protect'],
        }
      : {
          species: 'Charizard',
          item: 'Charizardite Y',
          ability: 'Blaze',
          level: 100,
          evs: '4 HP / 252 SpA / 252 Spe',
          nature: 'Timid',
          ivs: '0 Atk',
          moves: ['Heat Wave', 'Solar Beam', 'Air Slash', 'Protect'],
        };

  // Ace stands in CENTER (index 1) so it reaches ALL 3 Knights; slots 0 and 2 are hidden empty placeholders!
  const playerBlocks: ShowdownSetBlock[] = [
    {
      nickname: 'Flanco Izq Vacío',
      species: 'Fletchling',
      ability: 'Big Pecks',
      level: 1,
      moves: ['Tackle'],
    },
    aceBlock,
    {
      nickname: 'Flanco Der Vacío',
      species: 'Fletchling',
      ability: 'Big Pecks',
      level: 1,
      moves: ['Tackle'],
    },
  ];

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Escavalier',
      item: 'Assault Vest',
      ability: 'Overcoat',
      level: 95,
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Megahorn', 'Iron Head', 'Drill Run', 'Knock Off'],
    },
    {
      species: 'Aegislash',
      item: 'Leftovers',
      ability: 'Stance Change',
      level: 96,
      evs: '252 HP / 4 Def / 252 SpA',
      nature: 'Quiet',
      ivs: '0 Atk / 0 Spe',
      moves: ['Wide Guard', 'Shadow Ball', 'Flash Cannon', 'King\'s Shield'],
    },
    {
      species: 'Bisharp',
      item: 'Focus Sash',
      ability: 'Defiant',
      level: 95,
      evs: '4 HP / 252 Atk / 252 Spe',
      nature: 'Adamant',
      moves: ['Sucker Punch', 'Iron Head', 'Knock Off', 'Protect'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'triad-wideguard-t1-t3',
      turnList: [1, 3],
      actorSpecies: 'Aegislash',
      forceMoveId: 'wideguard',
      once: false,
      description:
        'Juicio T1 y T3: Aegislash alza Wide Guard para bloquear Heat Wave / Earthquake / Rock Slide — usa ataques individuales esos turnos.',
      tauntLine:
        '«¡Formación Escudo en Turnos impares! ¡Aegislash, Vastaguardia ante la Tríada!»',
    },
  ];

  return {
    chapterId: 'challenge-three-knights',
    format: 'triples',
    formatId: 'gen6triplescustomgame',
    formatLabel: '1 vs 3 · Triples',
    emptyPlayerSlots: [0, 2],
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Tríada de Élite del Duque',
    rivalTitle: 'El Juicio de los Tres Caballeros · 1 vs 3 Triples',
    rivalCharId: 'triad_knights',
    arenaTheme: 'triad-arena',
    playerTeamSummary:
      aceChoice === 'garchomp'
        ? '1 As en el Centro: Garchomp @ Life Orb (Earthquake · Rock Slide · Dragon Claw)'
        : '1 As en el Centro: Mega Charizard Y (Drought · Heat Wave · Solar Beam · Air Slash)',
    rivalTeamSummary: 'Tríada de Élite: Escavalier · Aegislash (Wide Guard T1/T3) · Bisharp',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 3,
      totalSlots: 3,
      intelLabel: 'Desafío 1 vs 3 · Lectura de Wide Guard',
      intelNote:
        'Tu As ocupa la posición Central con alcance a los 3 caballeros. Alterna ataques individuales en Turnos 1 y 3 (Wide Guard) con ataques de área en los turnos pares.',
      levelCap: 96,
      hasBossAce: false,
      aiScriptHint:
        'Aegislash tiene scripteado usar Wide Guard en Turno 1 y Turno 3 — evita tirar Heat Wave / Earthquake / Rock Slide en esos turnos.',
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'triad-ace',
        category: 'player-roster',
        choiceLabel:
          aceChoice === 'garchomp'
            ? 'As Elegido: Garchomp @ Life Orb'
            : 'As Elegido: Mega Charizard Y (Sequía)',
        flagKey: 'triad_ace',
        flagValue: aceChoice,
        effectTitle: 'Posición Central Solitaria (Alcance Total)',
        effectDetail:
          'Al estar en el Centro, todos tus ataques individuales y de área alcanzan a Escavalier, Aegislash y Bisharp.',
      },
    ],
    flags,
  };
}

/* ===================== CAPÍTULO E: Reliquia de Silph Co. (Gen 1 OU vs Mew & Mewtwo) ===================== */

export function resolveGen1SilphArchiveBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const leadChoice = String(flags.gen1_lead ?? 'tauros');

  const tauros: ShowdownSetBlock = {
    species: 'Tauros',
    level: 100,
    moves: ['Body Slam', 'Hyper Beam', 'Blizzard', 'Earthquake'],
  };
  const chansey: ShowdownSetBlock = {
    species: 'Chansey',
    level: 100,
    moves: ['Ice Beam', 'Thunder Wave', 'Light Screen', 'Soft-Boiled'],
  };
  const snorlax: ShowdownSetBlock = {
    species: 'Snorlax',
    level: 100,
    moves: ['Body Slam', 'Earthquake', 'Hyper Beam', 'Self-Destruct'],
  };
  const exeggutor: ShowdownSetBlock = {
    species: 'Exeggutor',
    level: 100,
    moves: ['Sleep Powder', 'Psychic', 'Stun Spore', 'Explosion'],
  };
  const starmie: ShowdownSetBlock = {
    species: 'Starmie',
    level: 100,
    moves: ['Surf', 'Thunderbolt', 'Thunder Wave', 'Recover'],
  };
  const alakazam: ShowdownSetBlock = {
    species: 'Alakazam',
    level: 100,
    moves: ['Psychic', 'Seismic Toss', 'Thunder Wave', 'Recover'],
  };

  let playerBlocks = [tauros, chansey, snorlax, exeggutor, starmie, alakazam];
  if (leadChoice === 'alakazam') {
    playerBlocks = [alakazam, tauros, chansey, snorlax, exeggutor, starmie];
  } else if (leadChoice === 'exeggutor') {
    playerBlocks = [exeggutor, tauros, chansey, snorlax, starmie, alakazam];
  }

  // Exact balanced Gen 1 Ubers rival (Mewtwo & Mew WITHOUT Amnesia or Recover!)
  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Mewtwo',
      level: 100,
      moves: ['Psychic', 'Blizzard', 'Thunderbolt', 'Submission'],
    },
    {
      species: 'Mew',
      level: 100,
      moves: ['Swords Dance', 'Body Slam', 'Earthquake', 'Hyper Beam'],
    },
    {
      species: 'Tauros',
      level: 100,
      moves: ['Body Slam', 'Hyper Beam', 'Blizzard', 'Earthquake'],
    },
    {
      species: 'Chansey',
      level: 100,
      moves: ['Ice Beam', 'Thunderbolt', 'Thunder Wave', 'Soft-Boiled'],
    },
    {
      species: 'Snorlax',
      level: 100,
      moves: ['Body Slam', 'Earthquake', 'Rest', 'Self-Destruct'],
    },
    {
      species: 'Exeggutor',
      level: 100,
      moves: ['Sleep Powder', 'Psychic', 'Mega Drain', 'Explosion'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'gen1-t1-mewtwo-psychic',
      turn: 1,
      actorSpecies: 'Mewtwo',
      forceMoveId: 'psychic',
      once: true,
      description:
        'Era Kanto T1: Mewtwo abre con Psychic aprovechando su estadística Especial masiva (sin Amnesia ni Recover).',
      tauntLine:
        '«Anomalía genética #150 en línea. ¡Mewtwo, Psíquico de Primera Generación!»',
    },
    {
      id: 'gen1-mew-sd',
      actorSpecies: 'Mew',
      forceMoveId: 'swordsdance',
      once: true,
      description:
        'Anomalía #151: Mew busca potenciar Body Slam y Hyper Beam con Swords Dance.',
      tauntLine:
        '«Patrón ancestral detectado: ¡Mew prepara Danza Espada!»',
    },
  ];

  return {
    chapterId: 'archive-gen1-silph',
    format: 'singles',
    formatId: 'gen1customgame',
    formatLabel: 'Gen 1 OU vs Ubers',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'El Archivista Real',
    rivalTitle: 'Reliquia de Silph Co. · Era Antigua de Kanto (RBY)',
    rivalCharId: 'royal_archivist',
    arenaTheme: 'silph-archive',
    playerTeamSummary:
      'Smogon Gen 1 OU Clásico: Tauros · Chansey · Snorlax · Exeggutor · Starmie · Alakazam',
    rivalTeamSummary:
      'Anomalías de Kanto: Mewtwo & Mew (sin Amnesia/Recover) + Tauros, Chansey, Snorlax, Exeggutor',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 1,
      totalSlots: 6,
      intelLabel: 'Simulación Gen 1 · Sin Objetos ni Habilidades',
      intelNote:
        'Reglas clásicas de la Era Antigua de Kanto: sin objetos ni habilidades, donde la velocidad y los estados alterados mandan el combate.',
      levelCap: 100,
      hasBossAce: false,
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'gen1-lead',
        category: 'player-roster',
        choiceLabel:
          leadChoice === 'alakazam'
            ? 'Lead: Alakazam (Thunder Wave + Psychic)'
            : leadChoice === 'exeggutor'
              ? 'Lead: Exeggutor (Sleep Powder + Explosion)'
              : 'Lead: Tauros (Body Slam + Hyper Beam)',
        flagKey: 'gen1_lead',
        flagValue: leadChoice,
        effectTitle: 'Apertura RBY Gen 1 OU',
        effectDetail:
          'Sin objetos ni habilidades: el control de estados y el timing de Hyper Beam deciden el combate.',
      },
    ],
    flags,
  };
}

/* ===================== Capítulo 03: El Domador Clandestino (Gimmick Frustration 102 BP) ===================== */

export function resolveClandestineTamerBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const allyChoice = String(flags.tamer_ally ?? 'rescued_ursaring');
  const scoutIntel = String(flags.scout_intel ?? 'listen');

  const rescuedUrsaring: ShowdownSetBlock = {
    species: 'Ursaring',
    item: 'Eviolite',
    ability: 'Guts',
    level: 60,
    happiness: 0,
    teraType: 'Normal',
    evs: '252 HP / 252 Atk / 4 SpD',
    nature: 'Adamant',
    moves: ['Frustration', 'Drain Punch', 'Crunch', 'Bulk Up'],
  };

  const royalCorviknight: ShowdownSetBlock = {
    species: 'Corviknight',
    item: 'Rocky Helmet',
    ability: 'Mirror Armor',
    level: 60,
    teraType: 'Steel',
    evs: '252 HP / 252 Def / 4 SpD',
    nature: 'Impish',
    moves: ['Body Press', 'Iron Defense', 'Brave Bird', 'Roost'],
  };

  const playerBlocks: ShowdownSetBlock[] = [
    allyChoice === 'royal_corviknight' ? royalCorviknight : rescuedUrsaring,
    {
      species: 'Archaludon',
      item: 'Assault Vest',
      ability: 'Stamina',
      level: 60,
      teraType: 'Fighting',
      evs: '252 HP / 160 Def / 96 SpA',
      nature: 'Bold',
      moves: ['Body Press', 'Draco Meteor', 'Flash Cannon', 'Foul Play'],
    },
    {
      species: 'Skarmory',
      item: 'Rocky Helmet',
      ability: 'Sturdy',
      level: 60,
      teraType: 'Ghost',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Body Press', 'Iron Defense', 'Spikes', 'Roost'],
    },
    {
      species: 'Gholdengo',
      item: 'Leftovers',
      ability: 'Good as Gold',
      level: 60,
      teraType: 'Fairy',
      evs: '252 SpA / 4 SpD / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Make It Rain', 'Shadow Ball', 'Nasty Plot', 'Recover'],
    },
    {
      species: 'Annihilape',
      item: 'Leftovers',
      ability: 'Defiant',
      level: 60,
      teraType: 'Water',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Drain Punch', 'Rage Fist', 'Bulk Up', 'Protect'],
    },
    {
      species: 'Dragapult',
      item: 'Choice Specs',
      ability: 'Infiltrator',
      level: 60,
      teraType: 'Dragon',
      evs: '252 SpA / 4 SpD / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Draco Meteor', 'Shadow Ball', 'Flamethrower', 'U-turn'],
    },
  ];

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Kangaskhan',
      item: 'Silk Scarf',
      ability: 'Scrappy',
      level: 60,
      happiness: 0,
      teraType: 'Normal',
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Frustration', 'Fake Out', 'Drain Punch', 'Sucker Punch'],
    },
    {
      species: 'Ursaring',
      item: 'Eviolite',
      ability: 'Guts',
      level: 60,
      happiness: 0,
      teraType: 'Normal',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Frustration', 'Close Combat', 'Crunch', 'Bulk Up'],
    },
    {
      species: 'Zangoose',
      item: 'Toxic Orb',
      ability: 'Toxic Boost',
      level: 60,
      happiness: 0,
      teraType: 'Normal',
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Frustration', 'Quick Attack', 'Close Combat', 'Knock Off'],
    },
    {
      species: 'Snorlax',
      item: 'Leftovers',
      ability: 'Thick Fat',
      level: 60,
      happiness: 0,
      teraType: 'Ghost',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Frustration', 'Earthquake', 'Curse', 'Rest'],
    },
    {
      species: 'Obstagoon',
      item: 'Flame Orb',
      ability: 'Guts',
      level: 60,
      happiness: 0,
      teraType: 'Dark',
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Frustration', 'Knock Off', 'Close Combat', 'Obstruct'],
    },
    {
      species: 'Lopunny',
      item: 'Choice Band',
      ability: 'Limber',
      level: 62,
      happiness: 0,
      teraType: 'Normal',
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Frustration', 'High Jump Kick', 'Switcheroo', 'U-turn'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'tamer-t1-fakeout',
      turn: 1,
      actorSpecies: 'Kangaskhan',
      forceMoveId: 'fakeout',
      once: true,
      description:
        'Apertura del Domador (T1): Kangaskhan (Scrappy) golpea incluso a Fantasmas con Fake Out para romper Focus Sash y ganar tempo.',
      tauntLine:
        '«¡Sorpresa con Intrépido! Ningún Fantasma de la Corona está a salvo en mi foso.»',
    },
    {
      id: 'tamer-t2-frustration',
      turn: 2,
      actorSpecies: 'Kangaskhan',
      forceMoveId: 'frustration',
      once: true,
      description:
        'Gimmick Vínculo Roto (T2): Kangaskhan desata Frustration a Poder Base 102 (183 con STAB + Silk Scarf) gracias a Felicidad: 0.',
      tauntLine:
        '«¡Siente el poder de un vínculo destruido! ¡Frustration al 100%!»',
    },
    {
      id: 'tamer-ursaring-bulkup',
      actorSpecies: 'Ursaring',
      onFirstActiveTurn: true,
      forceMoveId: 'bulkup',
      once: true,
      description:
        'Ursaring @ Eviolite refuerza su Defensa y Ataque en su primer turno activo antes de golpear con Frustration 102 BP.',
      tauntLine:
        '«Un Ursaring con Mineral Evol y cero afecto es una muralla imparable.»',
    },
  ];

  return {
    chapterId: 'ch3-clandestine-tamer',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: '6v6 Singles · Gimmick Rencor',
    reserveAsLastAceSpecies: 'Lopunny',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Lord Vexen',
    rivalTitle: 'Domador Clandestino',
    rivalCharId: 'clandestine_tamer',
    rivalProfile: {
      name: 'Lord Vexen',
      title: 'Domador Clandestino',
      bio: 'Noble caído que opera un foso ilegal bajo Wyndon. Rompe el vínculo de sus Pokémon para llevar Frustration al máximo poder.',
      tacticalInsight:
        'Sus Pokémon luchan con rabia contenida; evita intercambiar golpes físicos directos contra tipos Normal.',
      archetypeTag: 'Gimmick: Rencor',
    },
    arenaTheme: 'underground-ring',
    playerTeamSummary:
      allyChoice === 'royal_corviknight'
        ? 'Escuadrón Anti-Normal: Corviknight · Archaludon · Skarmory · Gholdengo · Annihilape · Dragapult'
        : 'Ursaring Rescatado (Felicidad 0 · Frustration 102 BP) + Archaludon · Skarmory · Gholdengo · Annihilape · Dragapult',
    rivalTeamSummary:
      'Equipo Vínculo Roto (Felicidad 0): Kangaskhan Scrappy · Ursaring · Zangoose · Snorlax · Obstagoon · Lopunny ★ Nv. 62',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: scoutIntel === 'listen' ? 2 : 1,
      totalSlots: 6,
      intelLabel:
        scoutIntel === 'listen'
          ? 'Avistamiento en el Foso (2/6)'
          : 'Sin inteligencia previa (1/6)',
      intelNote:
        'Las criaturas del foso pelean con una furia contenida fuera de lo común.',
      levelCap: 60,
      hasBossAce: true,
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'tamer-ally-choice',
        category: 'player-roster',
        choiceLabel:
          allyChoice === 'royal_corviknight'
            ? 'Liderar con Corviknight (Casco Dentado)'
            : 'Liberar al Ursaring rescatado (Felicidad: 0)',
        flagKey: 'tamer_ally',
        flagValue: allyChoice,
        effectTitle:
          allyChoice === 'royal_corviknight'
            ? 'Muralla Física Anti-Normal'
            : 'Ursaring @ Eviolite con Frustration (102 BP)',
        effectDetail:
          allyChoice === 'royal_corviknight'
            ? 'Corviknight castiga Fake Out y Frustration con Rocky Helmet + Iron Defense + Body Press.'
            : 'Ursaring entra con Felicidad: 0 y Frustration al máximo; inspecciona su MoveTooltip para ver el aviso de Vínculo roto.',
      },
      {
        id: 'tamer-intel-choice',
        category: 'ai-script',
        choiceLabel:
          scoutIntel === 'listen'
            ? 'Escuchar órdenes antes de bajar al foso'
            : 'Confrontar a Lord Vexen de frente',
        flagKey: 'scout_intel',
        flagValue: scoutIntel,
        effectTitle:
          scoutIntel === 'listen'
            ? '4 especies rivales identificadas'
            : 'Niebla de Guerra cerrada (2/6)',
        effectDetail:
          scoutIntel === 'listen'
            ? 'Anticipas Kangaskhan Scrappy, Ursaring, Zangoose y Snorlax antes del Turno 1.'
            : 'Entras a ciegas contra gran parte de los atacantes de Rencor de Lord Vexen.',
      },
    ],
    flags,
  };
}

/* ===================== PUZZLE 02: El Coloso Despertado (Regigigas Raid Boss) ===================== */

export function resolvePuzzle2RegigigasBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const leadPref = String(flags.puzzle2_lead ?? 'dragapult_farigiraf');

  const dragapult: ShowdownSetBlock = {
    species: 'Dragapult',
    item: 'Choice Specs',
    ability: 'Infiltrator',
    level: 55,
    teraType: 'Ghost',
    evs: '252 SpA / 4 SpD / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves: ['Draco Meteor', 'Dragon Pulse', 'Shadow Ball', 'Flamethrower'],
  };

  const farigiraf: ShowdownSetBlock = {
    species: 'Farigiraf',
    item: 'Sitrus Berry',
    ability: 'Armor Tail',
    level: 55,
    teraType: 'Fairy',
    evs: '252 HP / 116 Def / 140 SpA',
    nature: 'Modest',
    ivs: '0 Atk',
    moves: ['Psychic Noise', 'Helping Hand', 'Hyper Voice', 'Protect'],
  };

  const weavile: ShowdownSetBlock = {
    species: 'Weavile',
    item: 'Focus Sash',
    ability: 'Pressure',
    level: 55,
    teraType: 'Fighting',
    evs: '252 Atk / 4 Def / 252 Spe',
    nature: 'Jolly',
    moves: ['Brick Break', 'Knock Off', 'Triple Axel', 'Protect'],
  };

  const murkrow: ShowdownSetBlock = {
    species: 'Murkrow',
    item: 'Eviolite',
    ability: 'Prankster',
    level: 55,
    teraType: 'Ghost',
    evs: '252 HP / 140 Def / 116 SpD',
    nature: 'Calm',
    ivs: '0 Atk',
    moves: ['Haze', 'Tailwind', 'Taunt', 'Foul Play'],
  };

  const urshifu: ShowdownSetBlock = {
    species: 'Urshifu',
    item: 'Choice Band',
    ability: 'Unseen Fist',
    level: 55,
    teraType: 'Fighting',
    evs: '252 Atk / 4 Def / 252 Spe',
    nature: 'Jolly',
    moves: ['Wicked Blow', 'Close Combat', 'Sucker Punch', 'U-turn'],
  };

  const annihilape: ShowdownSetBlock = {
    species: 'Annihilape',
    item: 'Leftovers',
    ability: 'Defiant',
    level: 55,
    teraType: 'Fighting',
    evs: '252 HP / 252 Atk / 4 SpD',
    nature: 'Adamant',
    moves: ['Drain Punch', 'Rage Fist', 'Bulk Up', 'Protect'],
  };

  let playerBlocks: ShowdownSetBlock[];
  if (leadPref === 'murkrow_weavile') {
    playerBlocks = [murkrow, weavile, farigiraf, dragapult, urshifu, annihilape];
  } else if (leadPref === 'urshifu_farigiraf') {
    playerBlocks = [urshifu, farigiraf, murkrow, weavile, dragapult, annihilape];
  } else {
    playerBlocks = [dragapult, farigiraf, murkrow, weavile, urshifu, annihilape];
  }

  const rivalBlocks: ShowdownSetBlock[] = [
    {
      species: 'Regigigas',
      item: 'Leftovers',
      ability: 'Slow Start',
      level: 85,
      teraType: 'Normal',
      evs: '252 HP / 252 Atk / 4 SpD',
      nature: 'Adamant',
      moves: ['Crush Grip', 'Knock Off', 'Drain Punch', 'Protect'],
    },
    {
      species: 'Grimmsnarl',
      item: 'Light Clay',
      ability: 'Prankster',
      level: 50,
      teraType: 'Dark',
      evs: '252 HP / 128 Def / 128 SpD',
      nature: 'Careful',
      moves: ['Reflect', 'Light Screen', 'Parting Shot', 'Taunt'],
    },
    {
      species: 'Clefairy',
      item: 'Eviolite',
      ability: 'Friend Guard',
      level: 50,
      teraType: 'Fairy',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Follow Me', 'Helping Hand', 'After You', 'Protect'],
    },
    {
      species: 'Comfey',
      item: 'Sitrus Berry',
      ability: 'Triage',
      level: 50,
      teraType: 'Fairy',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Floral Healing', 'Helping Hand', 'Protect', 'Dazzling Gleam'],
    },
    {
      species: 'Alcremie',
      item: 'Covert Cloak',
      ability: 'Aroma Veil',
      level: 50,
      teraType: 'Fairy',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Decorate', 'Helping Hand', 'Recover', 'Dazzling Gleam'],
    },
    {
      species: 'Sableye',
      item: 'Focus Sash',
      ability: 'Prankster',
      level: 50,
      teraType: 'Ghost',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Quash', 'Fake Out', 'Will-O-Wisp', 'Foul Play'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'regi-t1-crushgrip',
      turn: 1,
      actorSpecies: 'Regigigas',
      forceMoveId: 'crushgrip',
      targetSpec: 'slot:1',
      once: true,
      description:
        'Coloso Despertado (T1): Regigigas ya sin Slow Start ataca a plena potencia con Crush Grip (+1 Atk).',
      tauntLine:
        '«¡El sello se ha roto! ¡Regigigas, aplasta al intruso con Agarrón!»',
    },
    {
      id: 'regi-t1-grimm-partingshot',
      turn: 1,
      actorSpecies: 'Grimmsnarl',
      forceMoveId: 'partingshot',
      targetSpec: 'slot:1',
      once: true,
      description:
        'Grimmsnarl (T1): usa Parting Shot con Prankster para debilitar a tu atacante y dar entrada gratuita a Clefairy (Friend Guard).',
      tauntLine:
        '«Grimmsnarl, Última Palabra y releva a los guardianes de apoyo.»',
    },
    {
      id: 'regi-comfey-heal',
      actorSpecies: 'Comfey',
      onFirstActiveTurn: true,
      forceMoveId: 'floralhealing',
      once: true,
      description:
        'Comfey (Triage +3 prioridad): cura a Regigigas con Floral Healing salvo que hayas aplicado Psychic Noise (Heal Block).',
      tauntLine:
        '«¡Comfey, Cura Floral! Mientras lata el santuario, el Coloso no caerá.»',
    },
    {
      id: 'regi-alcremie-decorate',
      actorSpecies: 'Alcremie',
      onFirstActiveTurn: true,
      forceMoveId: 'decorate',
      once: true,
      description:
        'Alcremie (primer turno activo): aplica Decorate (+2 Atk / +2 SpA) sobre Regigigas si no se neutraliza con Haze o Taunt.',
      tauntLine:
        '«¡Alcremie, Decoración! ¡Multiplica la furia del Titán!»',
    },
  ];

  return {
    chapterId: 'puzzle-02-regigigas',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: 'Puzzle 6v6 Dobles · Raid Boss',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'Guardián del Coloso',
    rivalTitle: 'Ente Antiguo · Portador de la Llave Rúnica',
    rivalCharId: 'colossus_keeper',
    rivalProfile: {
      name: 'Guardián del Coloso',
      title: 'Ente Antiguo · Portador de la Llave Rúnica',
      bio: 'Ser colosal, pálido y no humano cubierto de musgo vivo y runas doradas. Posee una inteligencia ancestral y la llave que rompe las ataduras de Regigigas, anulando su sopor.',
      tacticalInsight:
        'Su mente fría dirige al coro de guardianes con precisión absoluta para mantener inmortal al Coloso despertado. Romper sus barreras será inútil si no cortas su regeneración.',
      archetypeTag: 'Jefe · Santuario Antiguo',
    },
    arenaTheme: 'titan-sanctum',
    playerTeamSummary:
      'Herramientas Quirúrgicas Nv. 55: Dragapult (Infiltrator) · Farigiraf (Psychic Noise) · Weavile (Brick Break) · Murkrow (Haze) · Urshifu · Annihilape',
    rivalTeamSummary:
      'Regigigas ★ Nv. 85 (Sin Slow Start + Sub/Aqua Ring/Ingrain/+1) + Grimmsnarl · Clefairy · Comfey · Alcremie · Sableye Nv. 50',
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 1,
      totalSlots: 6,
      intelLabel: 'Jefe del Santuario · Regigigas',
      intelNote:
        'El coloso ya despertó en el centro de la cámara, rodeado por cinco guardianes ocultos en la penumbra.',
      levelCap: 55,
      hasBossAce: true,
    },
    puzzleConditions: {
      bannerLog:
        '🗿 ¡El Coloso Despertado (Turno 0)! Regigigas (Nv. 85) entra SIN Slow Start, con Sustituto (25% PS), Aqua Ring, Ingrain, Reflect, Light Screen y +1 Atk/Def/SpD.',
      sideConditions: {
        p2: ['reflect', 'lightscreen'],
      },
      pokemonModifiers: [
        {
          side: 'p2',
          slotOrSpecies: 'Regigigas',
          removeVolatiles: ['slowstart'],
          volatiles: ['aquaring', 'ingrain', 'substitute'],
          substituteHpRatio: 0.25,
          boosts: { atk: 1, def: 1, spd: 1 },
        },
      ],
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'puzzle2-lead-choice',
        category: 'player-roster',
        choiceLabel:
          leadPref === 'murkrow_weavile'
            ? 'Apertura: Murkrow (Haze) + Weavile (Brick Break)'
            : leadPref === 'urshifu_farigiraf'
              ? 'Apertura: Urshifu (Unseen Fist) + Farigiraf (Psychic Noise)'
              : 'Apertura: Dragapult (Infiltrator) + Farigiraf (Psychic Noise)',
        flagKey: 'puzzle2_lead',
        flagValue: leadPref,
        effectTitle: 'Plan de Desmantelamiento Turno 1',
        effectDetail:
          'Todas tus piezas Nv. 55 cubren una capa del Raid Boss: Psicorruido corta la regeneración, Niebla limpia boosts, Demolición rompe pantallas y Allanamiento atraviesa el Sustituto.',
      },
    ],
    flags,
  };
}

/* ===================== ARCHIVO ANIME: Liga de Sinnoh — Ash vs. Tobías (6v6) ===================== */

export function resolveAnimeAshVsTobiasBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const mindset = String(flags.ash_mindset ?? 'sinnoh_spirit');

  const ashBlocks: ShowdownSetBlock[] = [
    {
      species: 'Pikachu',
      item: 'Light Ball',
      ability: 'Static',
      level: 60,
      teraType: 'Electric',
      evs: '4 Atk / 252 SpA / 252 Spe',
      nature: 'Hasty',
      moves: ['Thunderbolt', 'Volt Tackle', 'Iron Tail', 'Quick Attack'],
    },
    {
      species: 'Heracross',
      item: 'Flame Orb',
      ability: 'Guts',
      level: 60,
      teraType: 'Bug',
      evs: '252 Atk / 4 Def / 252 Spe',
      nature: 'Jolly',
      moves: ['Megahorn', 'Close Combat', 'Sleep Talk', 'Facade'],
    },
    {
      species: 'Sceptile',
      item: 'Life Orb',
      ability: 'Overgrow',
      level: 60,
      teraType: 'Grass',
      evs: '4 Atk / 252 SpA / 252 Spe',
      nature: 'Timid',
      moves: ['Leaf Storm', 'Dragon Pulse', 'Focus Blast', 'Quick Attack'],
    },
    {
      species: 'Swellow',
      item: 'Focus Sash',
      ability: 'Guts',
      level: 60,
      teraType: 'Normal',
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Brave Bird', 'Facade', 'Quick Attack', 'Baton Pass'],
    },
    {
      species: 'Torkoal',
      item: 'Heavy-Duty Boots',
      ability: 'Drought',
      level: 60,
      teraType: 'Fire',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Relaxed',
      ivs: '0 Spe',
      moves: ['Lava Plume', 'Body Press', 'Yawn', 'Baton Pass'],
    },
    {
      species: 'Gible',
      item: 'Eviolite',
      ability: 'Rough Skin',
      level: 60,
      teraType: 'Dragon',
      evs: '252 Atk / 4 SpA / 252 Spe',
      nature: 'Naive',
      moves: ['Draco Meteor', 'Earthquake', 'Crunch', 'Stealth Rock'],
    },
  ];

  const tobiasBlocks: ShowdownSetBlock[] = [
    {
      species: 'Darkrai',
      item: 'Life Orb',
      ability: 'Bad Dreams',
      level: 60,
      teraType: 'Dark',
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Dark Void', 'Dark Pulse', 'Ice Beam', 'Dream Eater'],
    },
    {
      species: 'Latios',
      item: 'Expert Belt',
      ability: 'Levitate',
      level: 60,
      teraType: 'Dragon',
      evs: '4 HP / 252 SpA / 252 Spe',
      nature: 'Timid',
      ivs: '0 Atk',
      moves: ['Luster Purge', 'Dragon Pulse', 'Giga Impact', 'Light Screen'],
    },
    {
      species: 'Cresselia',
      item: 'Leftovers',
      ability: 'Levitate',
      level: 60,
      teraType: 'Psychic',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Lunar Blessing', 'Lunar Dance', 'Psych Up', 'Psyshock'],
    },
    {
      species: 'Latias',
      item: 'Assault Vest',
      ability: 'Levitate',
      level: 60,
      teraType: 'Fairy',
      evs: '252 HP / 4 Def / 252 SpD',
      nature: 'Calm',
      moves: ['Confusion', 'Draining Kiss', 'Scale Shot', 'Chilling Water'],
    },
    {
      species: 'Lucario',
      item: 'Focus Sash',
      ability: 'Inner Focus',
      level: 60,
      teraType: 'Fighting',
      evs: '252 Atk / 4 SpD / 252 Spe',
      nature: 'Jolly',
      moves: ['Close Combat', 'Meteor Mash', 'Extreme Speed', 'Swords Dance'],
    },
    {
      species: 'Giratina-Origin',
      item: 'Griseous Core',
      ability: 'Levitate',
      level: 60,
      teraType: 'Ghost',
      evs: '252 Atk / 4 SpA / 252 Spe',
      nature: 'Naive',
      moves: ['Shadow Force', 'Dragon Claw', 'Aura Sphere', 'Shadow Sneak'],
    },
  ];

  const scriptedEnemyRules: ScriptedEnemyRule[] = [
    {
      id: 'tobias-t1-darkvoid',
      turn: 1,
      actorSpecies: 'Darkrai',
      forceMoveId: 'darkvoid',
      once: true,
      description:
        'Apertura de Tobías (T1): Darkrai siempre abre buscando dormir a tu Líder con Brecha Negra (Dark Void).',
      tauntLine:
        '«¡Darkrai, sumérgelos en una pesadilla eterna! ¡Brecha Negra!»',
    },
    {
      id: 'tobias-cresselia-psychup',
      actorSpecies: 'Cresselia',
      onFirstActiveTurn: true,
      condition: 'foePositiveBoostsAtLeast4',
      forceMoveId: 'psychup',
      once: true,
      description:
        'Lectura de Cresselia (Primer turno activo): detecta tus mejoras acumuladas (≥ +4) y las copia íntegras con Más Psique (Psych Up).',
      tauntLine:
        '«¿Creíste que ese espíritu de Sinnoh era solo tuyo? ¡Cresselia, Más Psique!»',
    },
    {
      id: 'tobias-cresselia-lunardance',
      actorSpecies: 'Cresselia',
      condition: 'hpBelow35AndKeyAllyDamaged',
      allySpeciesList: ['Giratina-Origin', 'Darkrai'],
      forceMoveId: 'lunardance',
      once: true,
      description:
        'Sacrificio de Cresselia (<35% PS): usa Danza Lunar (Lunar Dance) para restaurar al siguiente compañero ante el desgaste de Darkrai/Giratina.',
      tauntLine:
        '«¡Cresselia, Danza Lunar! Que la luz de la luna restaure nuestro poder.»',
    },
  ];

  return {
    chapterId: 'anime-ash-vs-tobias',
    format: 'singles',
    formatId: CAMPAIGN_SINGLES_FORMAT_ID,
    formatLabel: '6v6 Singles · Omniboost',
    interactiveTeamPreview: true,
    preferredRivalTeamOrder: 'team 123456',
    reserveAsLastAceSpecies: 'Giratina-Origin',
    playerName: 'Ash Ketchum',
    playerCharId: 'ash_ketchum',
    rivalName: 'Tobías',
    rivalTitle: 'El Misterio del Valle Lirio',
    rivalCharId: 'tobias',
    rivalProfile: {
      name: 'Tobías',
      title: 'El Misterio del Valle Lirio',
      bio: 'Participante silencioso que barrió todos los gimnasios de Sinnoh sin mostrar jamás su equipo completo. Las gradas solo murmuran leyendas sobre él.',
      tacticalInsight:
        'Su poder individual parece sacado de un mito, pero los combates largos siempre revelan grietas cuando alguien depende solo de su fama.',
      archetypeTag: 'Archivo · Liga de Sinnoh',
    },
    arenaTheme: 'lily-of-the-valley',
    playerTeamSummary: 'Equipo de Sinnoh de Ash (6 Pokémon)',
    rivalTeamSummary: 'Solo un Pokémon visto en todo el torneo (5 ocultos)',
    playerShowdownPaste: buildShowdownPaste(ashBlocks),
    rivalShowdownPaste: buildShowdownPaste(tobiasBlocks),
    rivalIntel: {
      visibleSpeciesCount: 1,
      totalSlots: 6,
      intelLabel: 'Solo 1 Pokémon visto en el torneo (1/6)',
      intelNote:
        'Nadie en la Conferencia del Valle Lirio ha logrado ver más allá de su primer Pokémon.',
      levelCap: 60,
      hasBossAce: false,
    },
    puzzleConditions: {
      bannerLog:
        '⚡ ¡Espíritu de Sinnoh! El Pokémon elegido por Ash como Líder inicia con Omniboost (+2 Atk, +2 Def, +2 SpA, +2 SpD, +2 Spe).',
      pokemonModifiers: [
        {
          side: 'p1',
          slotOrSpecies: 'slot:1',
          boosts: { atk: 2, def: 2, spa: 2, spd: 2, spe: 2 },
        },
      ],
    },
    scriptedEnemyRules,
    traces: [
      {
        id: 'anime-sinnoh-spirit',
        category: 'player-set',
        choiceLabel:
          mindset === 'scout_tobias'
            ? 'Estudiar rumores de la Conferencia del Valle Lirio'
            : 'Despertar el Espíritu de Sinnoh',
        flagKey: 'ash_mindset',
        flagValue: mindset,
        effectTitle: 'Omniboost +2 al Líder elegido en Team Preview',
        effectDetail:
          'Puedes liderar directo con Heracross (Sleep Talk contra Dark Void) o pasar el +2 desde Swellow/Torkoal con Baton Pass.',
      },
    ],
    flags,
  };
}

/* ===================== DESAFÍO CLIMA: La Cabina de los 8 Elementos (4 Climas + 4 Terrenos · Castform ★ Ace) ===================== */

type WeatherTerrainModeKey =
  | 'sun'
  | 'rain'
  | 'sand'
  | 'snow'
  | 'electric'
  | 'grassy'
  | 'psychic'
  | 'misty';

interface WeatherTerrainSpec {
  key: WeatherTerrainModeKey;
  label: string;
  shortTag: string;
  arenaTheme: SceneBackdropId;
  weather?: 'sunnyday' | 'raindance' | 'sandstorm' | 'snow';
  terrain?: 'electricterrain' | 'grassyterrain' | 'psychicterrain' | 'mistyterrain';
  bannerLog: string;
  lessonNote: string;
  rivalSummary: string;
  rivalBlocks: ShowdownSetBlock[];
  scriptedRules: ScriptedEnemyRule[];
}

export function resolveWeatherTerrainsChallengeBattle(
  flags: StoryFlags
): ResolvedBattleConfig {
  const rawMode = String(flags.climate_mode ?? 'sun').toLowerCase();
  const modeKey: WeatherTerrainModeKey = (
    ['sun', 'rain', 'sand', 'snow', 'electric', 'grassy', 'psychic', 'misty'].includes(rawMode)
      ? rawMode
      : 'sun'
  ) as WeatherTerrainModeKey;

  const playerBlocks: ShowdownSetBlock[] = [
    {
      species: 'Gardevoir',
      item: 'Light Clay',
      ability: 'Trace',
      level: 100,
      teraType: 'Fairy',
      evs: '252 HP / 100 Def / 156 SpA',
      nature: 'Modest',
      ivs: '0 Atk',
      moves: ['Moonblast', 'Psychic', 'Light Screen', 'Protect'],
    },
    {
      species: 'Arcanine',
      item: 'Sitrus Berry',
      ability: 'Intimidate',
      level: 100,
      teraType: 'Water',
      evs: '244 HP / 4 Atk / 108 Def / 116 SpD / 36 Spe',
      nature: 'Careful',
      moves: ['Flare Blitz', 'Snarl', 'Will-O-Wisp', 'Protect'],
    },
    {
      species: 'Milotic',
      item: 'Leftovers',
      ability: 'Competitive',
      level: 100,
      teraType: 'Grass',
      evs: '252 HP / 172 Def / 84 SpA',
      nature: 'Bold',
      ivs: '0 Atk',
      moves: ['Scald', 'Icy Wind', 'Recover', 'Protect'],
    },
    {
      species: 'Corviknight',
      item: 'Rocky Helmet',
      ability: 'Mirror Armor',
      level: 100,
      teraType: 'Dragon',
      evs: '252 HP / 252 Def / 4 SpD',
      nature: 'Impish',
      moves: ['Brave Bird', 'Body Press', 'Tailwind', 'Roost'],
    },
  ];

  const makeCastformAce = (
    teraType: string,
    moves: string[]
  ): ShowdownSetBlock => ({
    nickname: 'Castform ★',
    species: 'Castform',
    item: 'Life Orb',
    ability: 'Forecast',
    level: 105,
    teraType,
    evs: '4 HP / 252 SpA / 252 Spe',
    nature: 'Timid',
    ivs: '0 Atk',
    moves,
  });

  const modeCatalog: Record<WeatherTerrainModeKey, WeatherTerrainSpec> = {
    sun: {
      key: 'sun',
      label: 'Sol Intenso',
      shortTag: 'Clima 1/4 · Sol',
      arenaTheme: 'sunlit-courtyard',
      weather: 'sunnyday',
      bannerLog:
        '☀️ ¡Proyector Solar Activo! Los ataques de Fuego ganan x1.5, Agua baja a x0.5, Clorofila duplica Velocidad y Castform muta a Forma Sol.',
      lessonNote:
        'Sol Intenso potencia Fuego (+50%), debilita Agua (-50%), activa Clorofila/Protosíntesis y permite Rayo Solar en un solo turno.',
      rivalSummary: 'Torkoal · Venusaur (Clorofila) · Walking Wake · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Torkoal',
          item: 'Heat Rock',
          ability: 'Drought',
          level: 96,
          teraType: 'Fire',
          evs: '252 HP / 252 SpA / 4 SpD',
          nature: 'Modest',
          ivs: '0 Atk',
          moves: ['Heat Wave', 'Earth Power', 'Yawn', 'Protect'],
        },
        {
          species: 'Venusaur',
          item: 'Focus Sash',
          ability: 'Chlorophyll',
          level: 96,
          teraType: 'Grass',
          evs: '4 HP / 252 SpA / 252 Spe',
          nature: 'Timid',
          ivs: '0 Atk',
          moves: ['Solar Beam', 'Sludge Bomb', 'Weather Ball', 'Sleep Powder'],
        },
        {
          species: 'Walking Wake',
          item: 'Booster Energy',
          ability: 'Protosynthesis',
          level: 96,
          teraType: 'Water',
          evs: '4 HP / 252 SpA / 252 Spe',
          nature: 'Timid',
          ivs: '0 Atk',
          moves: ['Hydro Steam', 'Draco Meteor', 'Flamethrower', 'Protect'],
        },
        makeCastformAce('Fire', ['Weather Ball', 'Solar Beam', 'Thunderbolt', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-sun-t1-torkoal',
          turn: 1,
          actorSpecies: 'Torkoal',
          forceMoveId: 'heatwave',
          once: true,
          description: 'Apertura Sol: Torkoal presiona ambos flancos con Heat Wave potenciado por Sol.',
          tauntLine: '«¡Aire acondicionado en 17 grados mientras allá te rostizas! ¡Torkoal, Onda Ígnea!»',
        },
        {
          id: 'wx-sun-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'weatherball',
          once: true,
          description: 'Entrada del As Castform ★: dispara Meteorobola de Fuego (100 BP + STAB + Sol).',
          tauntLine: '«¡Mira esa Forma Sol, npc! ¡Castform, Meteorobola para el montage!»',
        },
      ],
    },
    rain: {
      key: 'rain',
      label: 'Lluvia Torrencial',
      shortTag: 'Clima 2/4 · Lluvia',
      arenaTheme: 'wyndon-alleys',
      weather: 'raindance',
      bannerLog:
        '🌧️ ¡Proyector de Diluvio Activo! Agua gana x1.5, Fuego cae a x0.5, Trueno y Vendaval nunca fallan y Nado Rápido duplica Velocidad.',
      lessonNote:
        'Lluvia Torrencial potencia Agua (+50%), debilita Fuego (-50%), da 100% de precisión a Hurricane/Thunder y activa Swift Swim.',
      rivalSummary: 'Pelipper · Barraskewda · Archaludon · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Pelipper',
          item: 'Damp Rock',
          ability: 'Drizzle',
          level: 96,
          teraType: 'Water',
          evs: '252 HP / 252 SpA / 4 SpD',
          nature: 'Modest',
          ivs: '0 Atk',
          moves: ['Hurricane', 'Weather Ball', 'Tailwind', 'Protect'],
        },
        {
          species: 'Barraskewda',
          item: 'Choice Band',
          ability: 'Swift Swim',
          level: 96,
          teraType: 'Water',
          evs: '4 HP / 252 Atk / 252 Spe',
          nature: 'Adamant',
          moves: ['Liquidation', 'Close Combat', 'Aqua Jet', 'Flip Turn'],
        },
        {
          species: 'Archaludon',
          item: 'Assault Vest',
          ability: 'Stamina',
          level: 96,
          teraType: 'Steel',
          evs: '252 HP / 252 SpA / 4 SpD',
          nature: 'Modest',
          ivs: '0 Atk',
          moves: ['Electro Shot', 'Flash Cannon', 'Draco Meteor', 'Body Press'],
        },
        makeCastformAce('Water', ['Weather Ball', 'Hurricane', 'Thunder', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-rain-t1-pelipper',
          turn: 1,
          actorSpecies: 'Pelipper',
          forceMoveId: 'tailwind',
          once: true,
          description: 'Apertura Lluvia: Pelipper asegura velocidad total con Tailwind.',
          tauntLine: '«¡Lluvia gratis + Viento Afín! ¡A ver cómo alcanzas a mis cámaras!»',
        },
        {
          id: 'wx-rain-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'weatherball',
          once: true,
          description: 'Entrada del As Castform ★: Forma Lluvia dispara Meteorobola de Agua.',
          tauntLine: '«¡Forma Lluvia activada! ¡Castform, Meteorobola con 100% de estilo!»',
        },
      ],
    },
    sand: {
      key: 'sand',
      label: 'Tormenta de Arena',
      shortTag: 'Clima 3/4 · Arena',
      arenaTheme: 'banner-battlefield',
      weather: 'sandstorm',
      bannerLog:
        '🏜️ ¡Proyector de Arena Activo! Los tipo Roca ganan +50% Defensa Especial, el resto sufre desgaste cada turno e Ímpetu Arena duplica Velocidad.',
      lessonNote:
        'Tormenta de Arena da +50% SpD a los tipo Roca, daña 1/16 de PS por turno a quienes no sean Roca/Tierra/Acero y activa Sand Rush.',
      rivalSummary: 'Tyranitar · Excadrill (Sand Rush) · Gastrodon · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Tyranitar',
          item: 'Smooth Rock',
          ability: 'Sand Stream',
          level: 96,
          teraType: 'Flying',
          evs: '252 HP / 252 Atk / 4 SpD',
          nature: 'Adamant',
          moves: ['Rock Slide', 'Crunch', 'Low Kick', 'Protect'],
        },
        {
          species: 'Excadrill',
          item: 'Focus Sash',
          ability: 'Sand Rush',
          level: 96,
          teraType: 'Ground',
          evs: '4 HP / 252 Atk / 252 Spe',
          nature: 'Adamant',
          moves: ['High Horsepower', 'Iron Head', 'Rock Slide', 'Protect'],
        },
        {
          species: 'Gastrodon',
          item: 'Sitrus Berry',
          ability: 'Storm Drain',
          level: 96,
          teraType: 'Fire',
          evs: '252 HP / 140 Def / 116 SpD',
          nature: 'Calm',
          ivs: '0 Atk',
          moves: ['Earth Power', 'Ice Beam', 'Recover', 'Protect'],
        },
        makeCastformAce('Rock', ['Weather Ball', 'Shadow Ball', 'Ice Beam', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-sand-t1-ttar',
          turn: 1,
          actorSpecies: 'Tyranitar',
          forceMoveId: 'rockslide',
          once: true,
          description: 'Apertura Arena: Tyranitar busca flinch doble con Rock Slide.',
          tauntLine: '«¡SpD gratis para Roca y Avalancha doble! ¡Qué rico se siente el RNG en OU!»',
        },
        {
          id: 'wx-sand-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'weatherball',
          once: true,
          description: 'Entrada del As Castform ★: dispara Meteorobola de Roca (100 BP).',
          tauntLine: '«¡Aunque Game Freak nunca le dio forma de arena, mi Castform igual te deletea con Meteorobola Roca!»',
        },
      ],
    },
    snow: {
      key: 'snow',
      label: 'Nieve Helada',
      shortTag: 'Clima 4/4 · Nieve',
      arenaTheme: 'titan-sanctum',
      weather: 'snow',
      bannerLog:
        '❄️ ¡Proyector de Nieve Activo! Los tipo Hielo ganan +50% Defensa Física, Ventisca nunca falla, Velo Aurora reduce todo el daño y Castform muta a Forma Nieve.',
      lessonNote:
        'Nieve (Gen 9) otorga +50% Defensa a los tipo Hielo, permite Velo Aurora (pantallas dobles en 1 turno) y da 100% de precisión a Blizzard.',
      rivalSummary: 'Ninetales-Alola · Cetitan (Slush Rush) · Baxcalibur · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Ninetales-Alola',
          item: 'Light Clay',
          ability: 'Snow Warning',
          level: 96,
          teraType: 'Ice',
          evs: '4 HP / 252 SpA / 252 Spe',
          nature: 'Timid',
          ivs: '0 Atk',
          moves: ['Aurora Veil', 'Blizzard', 'Moonblast', 'Protect'],
        },
        {
          species: 'Cetitan',
          item: 'Sitrus Berry',
          ability: 'Slush Rush',
          level: 96,
          teraType: 'Ice',
          evs: '4 HP / 252 Atk / 252 Spe',
          nature: 'Adamant',
          moves: ['Icicle Crash', 'High Horsepower', 'Ice Shard', 'Protect'],
        },
        {
          species: 'Baxcalibur',
          item: 'Loaded Dice',
          ability: 'Thermal Exchange',
          level: 96,
          teraType: 'Dragon',
          evs: '4 HP / 252 Atk / 252 Spe',
          nature: 'Jolly',
          moves: ['Icicle Spear', 'Glaive Rush', 'Ice Shard', 'Protect'],
        },
        makeCastformAce('Ice', ['Weather Ball', 'Blizzard', 'Thunderbolt', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-snow-t1-ninetales',
          turn: 1,
          actorSpecies: 'Ninetales-Alola',
          forceMoveId: 'auroraveil',
          once: true,
          description: 'Apertura Nieve: Ninetales-Alola levanta Velo Aurora (Reflejo + Pantalla de Luz).',
          tauntLine: '«¡Velo Aurora en un solo clic y +50% Defensa! ¡Ninetales, congela este lobby!»',
        },
        {
          id: 'wx-snow-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'blizzard',
          once: true,
          description: 'Entrada del As Castform ★: Forma Nieve lanza Ventisca con 100% precisión.',
          tauntLine: '«¡Forma Nieve + Ventisca sin fallar! ¡Clippeado en 4K, Alteza!»',
        },
      ],
    },
    electric: {
      key: 'electric',
      label: 'Campo Eléctrico',
      shortTag: 'Terreno 1/4 · Eléctrico',
      arenaTheme: 'vgc-worlds-stage',
      terrain: 'electricterrain',
      bannerLog:
        '⚡ ¡Campo Eléctrico Activo! Impide dormir en tierra, potencia ataques Eléctricos (+30%) y despierta Carga Cuark (Quark Drive) en los Pokémon Paradoja.',
      lessonNote:
        'Campo Eléctrico bloquea el sueño a Pokémon en tierra, aumenta +30% el daño Eléctrico y activa Quark Drive / Hadron Engine.',
      rivalSummary: 'Pincurchin · Iron Bundle · Iron Hands · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Pincurchin',
          item: 'Terrain Extender',
          ability: 'Electric Surge',
          level: 96,
          teraType: 'Electric',
          evs: '252 HP / 252 SpA / 4 SpD',
          nature: 'Quiet',
          ivs: '0 Atk / 0 Spe',
          moves: ['Discharge', 'Scald', 'Sucker Punch', 'Protect'],
        },
        {
          species: 'Iron Bundle',
          item: 'Focus Sash',
          ability: 'Quark Drive',
          level: 96,
          teraType: 'Ice',
          evs: '4 HP / 252 SpA / 252 Spe',
          nature: 'Timid',
          ivs: '0 Atk',
          moves: ['Freeze-Dry', 'Hydro Pump', 'Icy Wind', 'Protect'],
        },
        {
          species: 'Iron Hands',
          item: 'Assault Vest',
          ability: 'Quark Drive',
          level: 96,
          teraType: 'Grass',
          evs: '252 HP / 252 Atk / 4 SpD',
          nature: 'Adamant',
          moves: ['Wild Charge', 'Drain Punch', 'Fake Out', 'Heavy Slam'],
        },
        makeCastformAce('Electric', ['Thunderbolt', 'Ice Beam', 'Flamethrower', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-elec-t1-bundle',
          turn: 1,
          actorSpecies: 'Iron Bundle',
          forceMoveId: 'icywind',
          once: true,
          description: 'Apertura Eléctrica: Iron Bundle (Quark Drive +Spe) controla velocidad con Icy Wind.',
          tauntLine: '«¡Carga Cuark gratis por el terreno! ¡Iron Bundle, Viento Hielo y speed control!»',
        },
        {
          id: 'wx-elec-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'thunderbolt',
          once: true,
          description: 'Entrada del As Castform ★: dispara Rayo potenciado por el Campo Eléctrico.',
          tauntLine: '«¡Castform Tera Eléctrico bajo Campo Eléctrico! ¡A ver si tu vínculo aguanta este voltaje!»',
        },
      ],
    },
    grassy: {
      key: 'grassy',
      label: 'Campo de Hierba',
      shortTag: 'Terreno 2/4 · Hierba',
      arenaTheme: 'royal-training-ground',
      terrain: 'grassyterrain',
      bannerLog:
        '🌿 ¡Campo de Hierba Activo! Cura 1/16 de PS cada turno, potencia Planta (+30%), reduce Terremoto a la mitad y da prioridad a Fitoimpulso.',
      lessonNote:
        'Campo de Hierba regenera PS cada turno a Pokémon en tierra, potencia Planta (+30%), debilita Earthquake a la mitad y da prioridad +1 a Grassy Glide.',
      rivalSummary: 'Rillaboom · Sneasler (Semilla) · Heatran · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Rillaboom',
          item: 'Miracle Seed',
          ability: 'Grassy Surge',
          level: 96,
          teraType: 'Grass',
          evs: '252 HP / 252 Atk / 4 SpD',
          nature: 'Adamant',
          moves: ['Grassy Glide', 'Wood Hammer', 'Fake Out', 'U-turn'],
        },
        {
          species: 'Sneasler',
          item: 'Grassy Seed',
          ability: 'Unburden',
          level: 96,
          teraType: 'Flying',
          evs: '4 HP / 252 Atk / 252 Spe',
          nature: 'Adamant',
          moves: ['Close Combat', 'Dire Claw', 'Acrobatics', 'Protect'],
        },
        {
          species: 'Heatran',
          item: 'Leftovers',
          ability: 'Flash Fire',
          level: 96,
          teraType: 'Grass',
          evs: '252 HP / 252 SpA / 4 SpD',
          nature: 'Modest',
          ivs: '0 Atk',
          moves: ['Heat Wave', 'Earth Power', 'Flash Cannon', 'Protect'],
        },
        makeCastformAce('Grass', ['Energy Ball', 'Flamethrower', 'Ice Beam', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-grassy-t1-rilla',
          turn: 1,
          actorSpecies: 'Rillaboom',
          forceMoveId: 'fakeout',
          targetSpec: 'slot:1',
          once: true,
          description: 'Apertura Hierba: Rillaboom frena al Slot 1 con Fake Out mientras Sneasler activa Unburden.',
          tauntLine: '«¡Semilla Hierba + Liviano + Sorpresa! ¡Combo de libro de OU mientras me tomo mi bebida energética!»',
        },
        {
          id: 'wx-grassy-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'energyball',
          once: true,
          description: 'Entrada del As Castform ★: dispara Energibola potenciada por el Campo de Hierba.',
          tauntLine: '«¡Cura gratis cada turno y Energibola Tera Planta! ¡Castform es el verdadero rey del meta!»',
        },
      ],
    },
    psychic: {
      key: 'psychic',
      label: 'Campo Psíquico',
      shortTag: 'Terreno 3/4 · Psíquico',
      arenaTheme: 'honor-duel-hall',
      terrain: 'psychicterrain',
      bannerLog:
        '🔮 ¡Campo Psíquico Activo! Bloquea toda prioridad contra Pokémon en tierra, potencia Psíquico (+30%) y convierte Vasta Fuerza (Expanding Force) en un ataque de área brutal.',
      lessonNote:
        'Campo Psíquico anula movimientos con prioridad (Fake Out, Sucker Punch, Extreme Speed) y multiplica Expanding Force convirtiéndolo en ataque doble.',
      rivalSummary: 'Indeedee-F · Armarouge · Hatterene · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Indeedee-F',
          item: 'Psychic Seed',
          ability: 'Psychic Surge',
          level: 96,
          teraType: 'Fairy',
          evs: '252 HP / 252 Def / 4 SpD',
          nature: 'Bold',
          ivs: '0 Atk',
          moves: ['Follow Me', 'Helping Hand', 'Dazzling Gleam', 'Trick Room'],
        },
        {
          species: 'Armarouge',
          item: 'Focus Sash',
          ability: 'Flash Fire',
          level: 96,
          teraType: 'Psychic',
          evs: '4 HP / 252 SpA / 252 Spe',
          nature: 'Modest',
          ivs: '0 Atk',
          moves: ['Expanding Force', 'Heat Wave', 'Armor Cannon', 'Protect'],
        },
        {
          species: 'Hatterene',
          item: 'Life Orb',
          ability: 'Magic Bounce',
          level: 96,
          teraType: 'Psychic',
          evs: '252 HP / 252 SpA / 4 SpD',
          nature: 'Quiet',
          ivs: '0 Atk / 0 Spe',
          moves: ['Expanding Force', 'Dazzling Gleam', 'Mystical Fire', 'Protect'],
        },
        makeCastformAce('Psychic', ['Shadow Ball', 'Flamethrower', 'Ice Beam', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-psy-t1-indeedee',
          turn: 1,
          actorSpecies: 'Indeedee-F',
          forceMoveId: 'helpinghand',
          once: true,
          description: 'Apertura Psíquica: Indeedee-F potencia el Expanding Force en área de Armarouge.',
          tauntLine: '«¡Psicospam de VGC en un botón! ¡Indeedee Refuerzo + Armarouge Vasta Fuerza!»',
        },
        {
          id: 'wx-psy-t1-arma',
          turn: 1,
          actorSpecies: 'Armarouge',
          forceMoveId: 'expandingforce',
          once: true,
          description: 'Apertura Psíquica: Armarouge dispara Expanding Force en área bajo Campo Psíquico.',
          tauntLine: '«¡Adiós a tus prioridades! ¡Vasta Fuerza doble a todo el campo!»',
        },
        {
          id: 'wx-psy-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'shadowball',
          once: true,
          description: 'Entrada del As Castform ★: cobertura especial protegida contra prioridad.',
          tauntLine: '«¡Ni con golpes prioritarios puedes tocar a mi Castform en Campo Psíquico!»',
        },
      ],
    },
    misty: {
      key: 'misty',
      label: 'Campo de Niebla',
      shortTag: 'Terreno 4/4 · Niebla',
      arenaTheme: 'banquet-hall',
      terrain: 'mistyterrain',
      bannerLog:
        '🌫️ ¡Campo de Niebla Activo! Bloquea todos los problemas de estado en tierra (quemadura, parálisis, sueño, veneno) y reduce a la mitad el daño Dragón.',
      lessonNote:
        'Campo de Niebla vuelve inmunes a estados alterados a los Pokémon en tierra (inutilizando Will-O-Wisp/Spore) y corta a la mitad el daño de tipo Dragón.',
      rivalSummary: 'Weezing-Galar · Goodra-Hisui · Grimmsnarl · Castform ★ Nv.105',
      rivalBlocks: [
        {
          species: 'Weezing-Galar',
          item: 'Sitrus Berry',
          ability: 'Misty Surge',
          level: 96,
          teraType: 'Steel',
          evs: '252 HP / 172 Def / 84 SpD',
          nature: 'Bold',
          ivs: '0 Atk',
          moves: ['Strange Steam', 'Sludge Bomb', 'Taunt', 'Protect'],
        },
        {
          species: 'Goodra-Hisui',
          item: 'Leftovers',
          ability: 'Shell Armor',
          level: 96,
          teraType: 'Water',
          evs: '252 HP / 252 Def / 4 SpD',
          nature: 'Bold',
          ivs: '0 Atk',
          moves: ['Heavy Slam', 'Body Press', 'Shelter', 'Protect'],
        },
        {
          species: 'Grimmsnarl',
          item: 'Light Clay',
          ability: 'Prankster',
          level: 96,
          teraType: 'Fairy',
          evs: '252 HP / 128 Def / 128 SpD',
          nature: 'Careful',
          moves: ['Reflect', 'Light Screen', 'Spirit Break', 'Parting Shot'],
        },
        makeCastformAce('Fairy', ['Flamethrower', 'Ice Beam', 'Thunderbolt', 'Protect']),
      ],
      scriptedRules: [
        {
          id: 'wx-misty-t1-weezing',
          turn: 1,
          actorSpecies: 'Weezing-Galar',
          forceMoveId: 'strangesteam',
          once: true,
          description: 'Apertura Niebla: Weezing-Galar presiona mientras la niebla bloquea quemaduras y venenos.',
          tauntLine: '«¿Intentas quemarme con Fuego Fatuo? ¡La niebla cancela estados, bro! ¡Weezing, Cautivapor!»',
        },
        {
          id: 'wx-misty-castform-entry',
          actorSpecies: 'Castform',
          onFirstActiveTurn: true,
          forceMoveId: 'icebeam',
          once: true,
          description: 'Entrada del As Castform ★: cobertura BoltBeam libre de problemas de estado.',
          tauntLine: '«¡Inmune a estados y con cobertura perfecta! ¡Mi Castform es nivel Uber en el corazón!»',
        },
      ],
    },
  };

  const spec = modeCatalog[modeKey];

  return {
    chapterId: 'challenge-weather-terrains',
    format: 'doubles',
    formatId: CAMPAIGN_DOUBLES_FORMAT_ID,
    formatLabel: `4v4 Dobles · ${spec.label}`,
    reserveAsLastAceSpecies: 'Castform',
    playerName: 'Príncipe Heredero',
    playerCharId: 'prince',
    rivalName: 'El Estratega Solar',
    rivalTitle: `Domo de Simulación · ${spec.shortTag}`,
    rivalCharId: 'solar_strategist',
    rivalProfile: {
      name: 'El Estratega Solar',
      title: `Tirano del Ladder OU · ${spec.label}`,
      bio: 'Niño mimado en pijama manchada, pantuflas de Snorlax, visor VR y seis pantallas dentro de una cabina con aire acondicionado. Jura que Castform es el verdadero dios del metagame.',
      tacticalInsight: spec.lessonNote,
      archetypeTag: `Desafío · ${spec.shortTag}`,
    },
    arenaTheme: spec.arenaTheme,
    playerTeamSummary: 'Escuadrón Versátil de Galar (Gardevoir, Arcanine, Milotic, Corviknight)',
    rivalTeamSummary: spec.rivalSummary,
    playerShowdownPaste: buildShowdownPaste(playerBlocks),
    rivalShowdownPaste: buildShowdownPaste(spec.rivalBlocks),
    rivalIntel: {
      visibleSpeciesCount: 4,
      totalSlots: 4,
      intelLabel: `${spec.shortTag} · 4/4 Especies`,
      intelNote: spec.lessonNote,
      levelCap: 100,
      hasBossAce: true,
      bossAceWarning: 'Castform ★ (Nv. 105 · Predicción) sale al final como el As pretencioso de su cabina.',
      aiScriptHint: `Condición inicial activa desde el Turno 0: ${spec.label}. Aprovecha o neutraliza sus multiplicadores.`,
    },
    puzzleConditions: {
      weather: spec.weather,
      terrain: spec.terrain,
      bannerLog: spec.bannerLog,
    },
    scriptedEnemyRules: spec.scriptedRules,
    traces: [
      {
        id: 'weather-terrain-mode',
        category: 'rival-team',
        choiceLabel: `Simulación elegida: ${spec.label}`,
        flagKey: 'climate_mode',
        flagValue: spec.key,
        effectTitle: `${spec.shortTag} + As Castform ★ (Nv. 105)`,
        effectDetail: spec.lessonNote,
      },
    ],
    flags,
  };
}
