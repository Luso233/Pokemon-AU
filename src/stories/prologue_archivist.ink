VAR gender_choice = "boy"
VAR pronouns = "el"
VAR portrait_variant = "masculine"

-> inicio_archivo

=== inicio_archivo ===
Un foco amarillo parpadea en medio de la oscuridad. Se escucha el crujido de sillas viejas, el roce de pergaminos y un suspiro cansado de tres mil años. # bg: royal-archives # speaker: Narrador # char: none # pokemon: none # mood: calm
Una figura altísima, encorvada bajo un abrigo de terciopelo gastado, se acerca despacio al borde de la luz. Tiene el cabello largo, plateado y los ojos de alguien que ha visto caer demasiados imperios. # bg: royal-archives # speaker: Narrador # char: royal_archivist # side: right # pokemon: none # mood: calm
«Ah... ya despertaste. Qué alivio. Pensé que tendríamos que empezar el golpe de Estado sin protagonista.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: smug
El anciano saca una Poké Ball de su bolsillo y la hace rodar sobre la mesa de caoba. De un destello rosado brota una masa gelatinosa con dos puntitos por ojos y una sonrisa imperturbable. # bg: royal-archives # speaker: Narrador # char: royal_archivist # side: right # pokemon: ditto # mood: calm
«Este mundo está habitado por criaturas llamadas Pokémon...» Dice con el tono exacto de un burócrata leyendo un contrato que nadie pidió. # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: ditto # mood: calm
«Pero antes de abrir los archivos y arruinarte la noche, el protocolo sagrado de esta franquicia me obliga a hacerte la pregunta de siempre.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: ditto # mood: serious
«Dime, Alteza... ¿Eres un chico o una chica?» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: ditto # mood: calm

* [Un chico]
    ~ gender_choice = "boy"
    ~ pronouns = "el"
    «Anotado. Un heredero varón, como le gusta a los retratos aburridos del pasillo norte.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: calm
    -> seleccion_retrato
* [Una chica]
    ~ gender_choice = "girl"
    ~ pronouns = "ella"
    «Anotado. Una heredera. Qué bueno, hacía falta alguien que les acomodara las ideas a esos viejos del Consejo.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: confident
    -> seleccion_retrato
* [Algo más]
    ~ gender_choice = "something_else"
    -> twitter_rant

=== twitter_rant ===
La pluma del anciano se detiene en seco. Una gota de tinta cae sobre el pergamino. Sus ojos se abren de par en par y, por un segundo, parece que le va a dar un colapso nervioso de tres mil años acumulados. # bg: royal-archives # speaker: Narrador # char: royal_archivist # side: right # pokemon: ditto # mood: tense
«¿"Algo más"? Ah, claro, perfecto, déjame adivinar... ahorita me vas a abrir un hilo de cuarenta y siete partes a las tres de la mañana con capturas recortadas y música triste de fondo.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: angry
«¡Todo el maldito día es lo mismo en el timeline! Uno pone un comentario inocente sobre el clima en Wyndon y en cinco minutos ya te están citando cuentas con foto de anime diciéndote que eres parte del problema estructural de la Primera Noche Oscura!» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: angry
«¡Y ni se te ocurra matizar nada, porque te cae un ratio bíblico, te sacan una captura de pantalla de hace dos mil años y mañana amaneces cancelado hasta en Hoenn!» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: angry
El anciano se queda sin aire, apoyando ambas manos sobre el escritorio mientras Ditto lo observa con absoluta indiferencia. # bg: royal-archives # speaker: Narrador # char: royal_archivist # side: right # pokemon: ditto # mood: calm
«...Cof. Cof.» Se endereza despacio, se ajusta la solapa del abrigo y baja la mirada hacia el libro, visiblemente avergonzado. # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: serious
«Perdón. Dios, perdóname... Me dejé llevar por el timeline. Llevo tres mil años vivo y todavía caigo en el ragebait de internet.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: calm
Saca una hoja nueva, limpia y sin manchas de tinta. «Empecemos de nuevo, con el respeto que merece la Corona. ¿Con qué pronombres quieres que te registre en el acta real?» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: calm # ui: pronoun_dropdown

* [Él / Él]
    ~ pronouns = "el"
    -> confirmar_pronombres
* [Ella / Ella]
    ~ pronouns = "ella"
    -> confirmar_pronombres
* [Elle / Elle]
    ~ pronouns = "elle"
    -> confirmar_pronombres
* [They / Them]
    ~ pronouns = "they"
    -> confirmar_pronombres

=== confirmar_pronombres ===
«Perfecto. Queda asentado en el acta real sin más dramas ni hilos de madrugada.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: calm
-> seleccion_retrato

=== seleccion_retrato ===
El Archivista gira hacia ti un espejo de marco dorado cubierto por una neblina suave. «Ahora bien... los pintores de la corte necesitan saber cómo te ves antes de que empiece la cacería.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: calm # ui: portrait_select

* [Apariencia masculina (El Príncipe)]
    ~ portrait_variant = "masculine"
    «Clásico. Rubio, ojos azules, porte impecable... justo la clase de rostro que hace hervir de envidia a los mercenarios de los callejones.» # bg: royal-archives # speaker: El Archivista (AZ) # char: prince # side: left # pokemon: none # mood: confident
    -> cierre_creacion
* [Apariencia femenina (La Princesa)]
    ~ portrait_variant = "feminine"
    «Elegante y letal. Más de un noble del Consejo va a cometer el error mortal de subestimarte por esa mirada.» # bg: royal-archives # speaker: El Archivista (AZ) # char: prince_feminine # side: left # pokemon: none # mood: confident
    -> cierre_creacion
* [Apariencia andrógina (Heredero Real)]
    ~ portrait_variant = "androgynous"
    «Un rostro difícil de encasillar y todavía más difícil de olvidar. Los espías de tu hermano van a odiar tener que describirte en sus carteles de recompensa.» # bg: royal-archives # speaker: El Archivista (AZ) # char: prince_androgynous # side: left # pokemon: none # mood: confident
    -> cierre_creacion
* [Silueta humana con cara de Ditto]
    ~ portrait_variant = "ditto-silhouette"
    El anciano parpadea dos veces mirando el espejo, luego mira al Ditto sobre su mesa, y vuelve a mirar el espejo. # bg: royal-archives # speaker: Narrador # char: prince_ditto # side: left # pokemon: ditto # mood: calm
    «...¿En serio? Con lo caro que mantiene la Corona el monopolio genético del Último Ditto, y tú decides enfrentar una guerra civil con esa cara.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: ditto # mood: smug
    Una sonrisa genuina, la primera en toda la conversación, le cruza el rostro. «Me agrada tu estilo. Nadie sabrá jamás qué estás pensando.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: confident
    -> cierre_creacion

=== cierre_creacion ===
El Archivista cierra el pesado libro de cuero con un golpe seco. En ese instante, la luz amarilla del archivo se apaga y a lo lejos suenan las sirenas rojas del palacio. # bg: royal-archives # speaker: Narrador # char: royal_archivist # side: right # pokemon: none # mood: tense
«Listo. Los formularios están completos y el papeleo quedó en orden.» Su voz pierde todo rastro de broma. «Guarda esa calma, Alteza... porque esta noche empieza tu exilio.» # bg: royal-archives # speaker: El Archivista (AZ) # char: royal_archivist # side: right # pokemon: none # mood: serious
-> END
