VAR chase_route = "main_alley"
VAR sabotage_plan = "no_trap"
VAR prince_prep = "palace_standard"
VAR mind_game = "cold_silence"

-> prologo_inicio

=== prologo_inicio ===
Dicen los libros de las escuelas que el mundo se dividió en regiones por capricho de la naturaleza. Que al otro lado del mar solo había tierras vacías esperando ser civilizadas. # bg: wyndon-palace # speaker: Narrador # char: none # pokemon: none # mood: serious
Mentiras cómodas para quienes nunca han tenido que contar los cadáveres que sostienen su mesa. # bg: wyndon-palace # speaker: Narrador # char: none # pokemon: none # mood: serious
Hace tres mil años, tres potencias se desangraron en una guerra que partió la historia en dos: el fuego del Arma Definitiva, la Primera Noche Oscura y el pacto de sangre que selló a Eternatus bajo los cimientos de Wyndon. # bg: wyndon-palace # speaker: Narrador # char: none # pokemon: none # mood: tense
Desde entonces, el Imperio no ha soltado el timón. Siglos de guerras, saqueos de la Compañía Real de Ultramar y conflictos sembrados en ultramar para que nadie vuelva a mirar a la Corona a los ojos. # bg: wyndon-palace # speaker: Narrador # char: none # pokemon: none # mood: serious
En el centro exacto de ese privilegio creciste tú. # bg: wyndon-palace # speaker: Narrador # char: prince # side: left # pokemon: none # mood: calm
Apenas diez años, un apellido que pesa como plomo y un padre cuyo rostro conocías más por los retratos de mármol que por el calor de su voz. # bg: wyndon-palace # speaker: Narrador # char: prince # side: left # pokemon: none # mood: calm
Esta noche, el viejo orden se quebró por dentro. El Emperador ha muerto. El Consejo se desgarra entre ambición y traición, y tu medio hermano acaba de cerrar las puertas de palacio con tu nombre en una orden de ejecución. # bg: wyndon-palace # speaker: Narrador # char: prince # side: left # pokemon: none # mood: tense
Un cristal estalla al fondo del corredor. Las luces de emergencia parpadean en rojo sangre. No hay tiempo para la armería ni para despedidas: solo tus seis Poké Balls y la lluvia helada de Wyndon. # bg: wyndon-palace # speaker: Narrador # char: prince # side: left # pokemon: arcanine # mood: tense
-> persecucion_inicio

=== persecucion_inicio ===
La lluvia azota los callejones traseros de Wyndon como agujas heladas. Atrás, entre los tejados de pizarra, las sirenas de la guardia imperial aúllan cada vez más cerca. # bg: wyndon-alleys # speaker: Narrador # char: prince # side: left # pokemon: none # mood: tense
Tu capa azul real pesa el doble de lo normal, empapada y salpicada de barro hasta los hombros. Al escapar por la puerta de servicio apenas alcanzaste a rescatar tu cinturón de escolta. # bg: wyndon-alleys # speaker: Narrador # char: prince # side: left # pokemon: none # mood: serious
«Maldita sea... si al menos hubiéramos llegado a los muelles antes de que cerraran las compuertas.» Apoyas la palma sobre la Poké Ball de Arcanine buscando un poco de calor. # bg: wyndon-alleys # speaker: Príncipe Heredero # char: prince # side: left # pokemon: arcanine # mood: tense
Arcanine no ladra; solo deja escapar un gruñido bajo que te vibra en el pecho. Antes de que puedas ver nada, el aire cambia: tu Aura detecta una intención helada y quirúrgica cerrando la salida. # bg: wyndon-alleys # speaker: Narrador # char: prince # side: left # pokemon: arcanine # mood: tense
A treinta metros, bajo un farol roto, unos pasos marcan un compás tranquilo sobre los adoquines. Un joven alto de abrigo oscuro y cabello carmesí sale de la neblina. # bg: wyndon-alleys # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: serious
Entre los dedos hace girar una Poké Ball raspada, sin insignia imperial, tan gastada que apenas conserva la pintura. # bg: wyndon-alleys # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: smug
«No corras así, Alteza. Vas a arruinar esas botas que cuestan más que un mes de pan en los muelles.» Su voz es baja, seca y afilada por un rencor antiguo. # bg: wyndon-alleys # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: smug
«Pasé seis meses mirando tus paseos desde los tejados. Tus horarios, tus escoltas, el modo en que acaricias a tus mascotas de palacio como si allá afuera nadie pasara hambre.» # bg: wyndon-alleys # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: serious
Gardevoir roza tu mente con una advertencia punzante. No está fanfarroneando. Y lo más inquietante es lo que sientes al pulsar tu Aura: sus Pokémon no están rotos ni atados por miedo... confían en él. # bg: wyndon-alleys # speaker: Narrador # char: prince # side: left # pokemon: gardevoir # mood: serious
Frente a ti el callejón se abre en tres direcciones antes de la vieja Torre del Reloj. El cazador no acelera el paso; sabe que estás acorralado. # bg: wyndon-alleys # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: tense

* [Ganar altura por los tejados con Corviknight para no perderlo de vista]
    ~ chase_route = "rooftops"
    -> ruta_tejados
* [Bajar por la rejilla hacia los acueductos inundados junto a Milotic y Rotom]
    ~ chase_route = "aqueducts"
    -> ruta_acueductos
* [Apretar el paso de frente por el callejón principal rumbo a la plaza]
    ~ chase_route = "main_alley"
    -> ruta_callejon

=== ruta_tejados ===
Corviknight despliega sus alas de acero con un chasquido metálico y te arranca del suelo mojado antes de que el mercenario pueda cerrar el paso. # bg: wyndon-alleys # speaker: Narrador # char: prince # side: left # pokemon: corviknight # mood: confident
Desde las cornisas ves moverse su silueta carmesí entre los patios inferiores. Sin ubicarte de inmediato, libera varias sombras ágiles que cubren las bocacalles con precisión militar. # bg: wyndon-alleys # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: serious
«Qué lindo juguete te compró papi, Príncipe...» Alza la vista hacia el borde del tejado; la lluvia le pega el cabello rojo a la frente. «A ver cuánto te dura la altura cuando te quedes sin techo.» # bg: wyndon-alleys # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: smug
-> decision_sabotaje

=== ruta_acueductos ===
Levantas la rejilla oxidada y te dejas caer hacia los canales subterráneos de Wyndon. El agua helada te golpea los tobillos mientras la tormenta se vuelve un eco lejano arriba. # bg: aqueduct-tunnels # speaker: Narrador # char: prince # side: left # pokemon: milotic # mood: tense
«Aquí el fuego solo nos delataría... Milotic, Rotom, quédense conmigo al frente.» El eco trae pasos apresurados por el pasillo paralelo: conoce las cloacas mejor que los guardias reales. # bg: aqueduct-tunnels # speaker: Príncipe Heredero # char: prince # side: left # pokemon: rotom # mood: serious
Al salir por la compuerta vieja, el asesino ya te espera bajo el arco empapado, sacudiéndose el agua de la capa. «Las alcantarillas son mías desde que tenía tu edad, Alteza.» # bg: aqueduct-tunnels # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: smug
-> decision_sabotaje

=== ruta_callejon ===
Decides no regalarle terreno rodeando y corres de frente por la avenida angosta. Tus botas levantan chispas de agua turbia contra los muros cerrados. # bg: wyndon-alleys # speaker: Narrador # char: prince # side: left # pokemon: none # mood: tense
Apenas doblas hacia la plaza, una capa negra cae desde un balcón y bloquea la salida con un golpe seco. El mercenario se incorpora sin agitar la respiración. # bg: wyndon-alleys # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: serious
«En línea recta, sin mirar arriba ni a los lados.» Niega despacio con la cabeza, casi decepcionado. «Así pelean los niños a los que siempre les abrieron las puertas.» # bg: wyndon-alleys # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: smug
-> decision_sabotaje

=== decision_sabotaje ===
El camino desemboca en un patio de servicio abandonado junto a la Torre del Reloj. Viejas tuberías de caldera silban bajo la lluvia junto a un andamio podrido. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: rotom # mood: tense
Rotom chispea inquieto mirando los manómetros y luego la silueta que se acerca al umbral. Solo tienes unos segundos antes de que cruce. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: rotom # mood: serious

* [Dejar que Rotom sobrecargue las válvulas de vapor justo cuando cruce el umbral]
    ~ sabotage_plan = "vapor_trap"
    Rotom se funde con el tablero oxidado. Cuando la silueta carmesí atraviesa el arco, un chorro blanco y ardiente estalla a sus pies obligándolo a retroceder de golpe. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: rotom # mood: confident
    «Tsk...» Se sacude el abrigo humeante y arroja dos cápsulas carbonizadas al charco. Por una fracción de segundo, su gesto arrogante se transforma en sorpresa real. # bg: clocktower-ruins # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: angry
    -> decision_preparacion
* [Ordenar a Arcanine que embista los soportes del andamio sobre el pasaje]
    ~ sabotage_plan = "rubble_decoy"
    Arcanine arranca con un rugido y golpea la base podrida de madera. La estructura entera se desploma entre hierro y tablas mojadas justo frente al cazador. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: arcanine # mood: confident
    El polvo húmedo se asienta sobre el patio. El asesino mira primero que sus compañeros estén ilesos y luego clava sus ojos en ti con una calma peligrosa. # bg: clocktower-ruins # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: serious
    -> decision_preparacion
* [No gastar fuerzas en escaramuzas y asegurar posición en el centro del patio]
    ~ sabotage_plan = "no_trap"
    Dejas intactos los tubos y el andamio. Si vas a salir vivo de aquí, prefieres hacerlo con tu equipo entero y sin regalarles un solo rasguño antes de tiempo. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: none # mood: serious
    -> decision_preparacion

=== decision_preparacion ===
El patio circular de la Torre del Reloj no tiene otra salida. La lluvia rebota contra las losas agrietadas mientras sostienes tus Poké Balls frente al pecho. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: gardevoir # mood: serious
«Si pasó meses mirándonos entrenar en palacio, espera que pelee exactamente como me enseñaron los tutores.» Sientes el pulso firme de tu equipo esperando una orden. # bg: clocktower-ruins # speaker: Príncipe Heredero # char: prince # side: left # pokemon: gardevoir # mood: serious

* [Improvisar medidas de emergencia para proteger tu guardia y no dejar que te silencien el ritmo]
    ~ prince_prep = "anti_taunt"
    Rebuscas en el forro de tu capa y le entregas a Gardevoir una hierba seca de reserva, mientras le marcas con un gesto a Milotic que mantenga la guardia alta. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: gardevoir # mood: confident
    «Que intente ahogarnos desde el primer segundo. Esta noche no vamos a jugar a su compás.» # bg: clocktower-ruins # speaker: Príncipe Heredero # char: prince # side: left # pokemon: gardevoir # mood: confident
    -> decision_psicologica
* [Abandonar la postura defensiva de escolta y preparar a tu equipo para romper corazas]
    ~ prince_prep = "anti_steel"
    Intercambias miradas cortas con Arcanine, Gardevoir y Rotom. Nada de esperar tras muros corteses esta noche: si intenta encerrarte tras acero y disciplina, vas a partirlo por la mitad. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: arcanine # mood: confident
    «Si viene esperando a un príncipe que solo se esconde detrás de sus guardias, se va a equivocar de noche.» # bg: clocktower-ruins # speaker: Príncipe Heredero # char: prince # side: left # pokemon: arcanine # mood: confident
    -> decision_psicologica
* [Confiar en el entrenamiento exacto de palacio sin tocar un solo hábito]
    ~ prince_prep = "palace_standard"
    Respiras hondo y cierras la mano sobre las Poké Balls. «No voy a improvisar en medio de una tormenta. Ganaremos siendo exactamente quienes somos.» # bg: clocktower-ruins # speaker: Príncipe Heredero # char: prince # side: left # pokemon: none # mood: serious
    -> decision_psicologica

=== decision_psicologica ===
El Asesino Carmesí entra por fin en el círculo de piedra. La lluvia resbala por el borde de su capa negra mientras desengancha dos Poké Balls gastadas del cinturón. # bg: clocktower-ruins # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: serious
«¿Sabes qué es lo que más me enferma de ti, Alteza?» Da un paso lento hacia adelante; su voz pierde la burla y se vuelve cruda, casi personal. # bg: clocktower-ruins # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: angry
«Tu hermano pagó bien por tu cabeza, sí. Pero créeme: habría hecho este trabajo gratis solo para ver qué queda de un príncipe de cristal cuando se apagan las luces del palacio.» # bg: clocktower-ruins # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: angry
Lo miras directo a los ojos a través de la cortina de agua. Sientes el odio quemándole el pecho, pero también la soledad de alguien que aprendió a pelear sin que nadie lo cubriera jamás. # bg: clocktower-ruins # speaker: Narrador # char: prince # side: left # pokemon: none # mood: serious

* [Herir su orgullo: «Seis meses vigilando a un niño de diez años para traerle trucos a su escolta... qué oficio tan pequeño.»]
    ~ mind_game = "provoke"
    Un músculo se tensa bajo la cicatriz de su ojo izquierdo. La frialdad profesional se resquebraja de golpe y sus dedos aprietan las Poké Balls hasta blanquearse. # bg: clocktower-ruins # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: angry
    «Cuida esa lengua, mocoso. Te voy a arrancar la corona y la soberbia en el primer turno.» # bg: clocktower-ruins # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: angry
    -> cierre_combate
* [Dar un paso vacilante hacia atrás y fingir que el miedo te gana]
    ~ mind_game = "feign_panic"
    Bajas apenas los hombros y miras el muro cerrado detrás de ti. La boca del cazador se curva con una satisfacción amarga, relajando apenas el hombro adelantado. # bg: clocktower-ruins # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: smug
    «Ahí está el temblor que esperaba ver. No te preocupes, Alteza... prometo que será rápido.» # bg: clocktower-ruins # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: smug
    -> cierre_combate
* [No decir una palabra y alzar tus dos Poké Balls bajo la tormenta]
    ~ mind_game = "cold_silence"
    El silencio entre ambos solo se rompe con el golpe de la lluvia sobre la piedra. El cazador te sostiene la mirada un segundo más de la cuenta. # bg: clocktower-ruins # speaker: Narrador # char: assassin # side: right # pokemon: none # mood: serious
    «...No suplicas. Y tus Pokémon tampoco retroceden.» Suelta el aire despacio y adopta su guardia más cerrada. «Bien. Demuéstrame si mereces seguir respirando.» # bg: clocktower-ruins # speaker: Asesino Carmesí # char: assassin # side: right # pokemon: none # mood: serious
    -> cierre_combate

=== cierre_combate ===
Un relámpago parte el cielo sobre las agujas de la Torre del Reloj. Entre el barro, la lluvia y el eco lejano de un imperio que arde, ambos lanzan sus primeras Poké Balls al mismo tiempo. # bg: clocktower-ruins # speaker: Narrador # char: none # pokemon: none # mood: tense
-> END
