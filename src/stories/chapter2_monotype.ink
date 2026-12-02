VAR steel_doctrine = "scarf_gholdengo"

-> campo_estandartes

=== campo_estandartes ===
Al cruzar el canal hacia la frontera ocupada de Kalos, un cartel improvisado cuelga entre dos ruinas de piedra: «CIRCUITO CLANDESTINO DE MONOTYPE — SOLO EQUIPOS DE UN MISMO TIPO». # bg: banner-battlefield # speaker: Narrador # char: prince # side: left # pokemon: zapdos # mood: serious
Una entrenadora con abanico táctico y cuaderno de tablas de tipos salta de una columna de piedra con los ojos brillando en cuanto reconoce tus Poké Balls. # bg: banner-battlefield # speaker: Narrador # char: poketopia_croupier # side: right # pokemon: hippowdon # mood: confident
«¡Alto ahí, Alteza! No me importa la política de Galar ni la CRU — aquí solo se habla el idioma sagrado del formato Monotype. Y hoy vas a vivir el verdadero examen de graduación.» # bg: banner-battlefield # speaker: Lady Terra (Fanática del Monotype) # char: poketopia_croupier # side: right # pokemon: excadrill # mood: confident
«Yo juego Monotype Tierra de Arena: Hippowdon, Excadrill, Landorus-T, Great Tusk, Gastrodon y Clodsire. Uno de los arquetipos más abusivos de toda la historia competitiva. ¿Y tú? Tú vas con Monotype Eléctrico.» # bg: banner-battlefield # speaker: Lady Terra (Fanática del Monotype) # char: poketopia_croupier # side: right # pokemon: landorustherian # mood: smug
«¡Ojo, no es una trampa injusta! Me encargué de que tus seis Eléctricos no traigan ni un solo ataque eléctrico inútil: tienes cuatro inmunidades a Tierra (Rotom-Wash, Zapdos, Kilowattrel y Eelektross), Competitivo en Kilowattrel para castigar a mi Landorus, Grass Knot + Psyshock en Raichu-Alola e Ice Punch en Iron Hands.» # bg: banner-battlefield # speaker: Lady Terra (Fanática del Monotype) # char: poketopia_croupier # side: right # pokemon: rotomwash # mood: confident
Zapdos y Rotom-Wash flotan a tu lado listos para el desafío. Antes de pasar al Team Preview y elegir tu Lead, defines con qué postura vas a romper su núcleo de Arena. # bg: banner-battlefield # speaker: Narrador # char: prince # side: left # pokemon: raichualola # mood: serious

* [Presión ofensiva máxima: Zapdos Timid + Raichu-Alola con Life Orb para reventar muros]
    ~ steel_doctrine = "scarf_gholdengo"
    «Si les dejo respirar, Excadrill y Clodsire van a controlar el tablero. Vamos a castigar cada cambio con Grass Knot, Psyshock y Hurricane.» # bg: banner-battlefield # speaker: Príncipe Heredero # char: prince # side: left # pokemon: raichualola # mood: confident
    -> cierre_monotype
* [Postura defensiva y desgaste: Zapdos Bold + Raichu-Alola con Focus Sash para asegurar Nasty Plot]
    ~ steel_doctrine = "bulky_steel"
    «Que gasten su Arena y sus Trampa Rocas. Quemo a sus atacantes físicos con Rotom-Wash, sostengo con Zapdos y remato cuando su núcleo esté roto.» # bg: banner-battlefield # speaker: Príncipe Heredero # char: prince # side: left # pokemon: rotomwash # mood: confident
    -> cierre_monotype

=== cierre_monotype ===
«¡Eso es espíritu Monotype! ¡Saca tus seis Pokémon al Team Preview y enséñame si un Eléctrico bien armado puede tumbar al rey de la Arena!» # bg: banner-battlefield # speaker: Lady Terra (Fanática del Monotype) # char: poketopia_croupier # side: right # pokemon: none # mood: confident
-> END
