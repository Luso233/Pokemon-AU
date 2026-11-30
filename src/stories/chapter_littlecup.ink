VAR lc_lead = "larvesta"

-> recuerdo_inicio

=== recuerdo_inicio ===
Un recuerdo tibio de hace cuatro años. El Jardín de Entrenamiento del Palacio de Wyndon brilla bajo la luz ámbar de la tarde, con olor a pasto recién cortado y pétalos caídos sobre la arena blanca. # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: none # mood: calm
Tu abrigo ceremonial te queda un poco largo de las mangas. Te dijeron que hoy conocerías a tu nueva tutora de combate —alguien capaz de domar cualquier estadio del mundo sin despeinarse. # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: none # mood: calm
Entonces el sonido de unos tacones tranquilos cruza la grava. Una mujer alta, envuelta en sedas carmesí y oro, se detiene frente a ti con una sonrisa cálida. # bg: royal-training-ground # speaker: Narrador # char: champion # side: right # pokemon: none # mood: confident
«Vaya... Así que este es el famoso heredero de Galar.» Se inclina hasta quedar a tu altura, apoyando una rodilla en la arena blanca. # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: calm
Te acomoda con delicadeza el cuello torcido del abrigo. Sus manos son firmes, con callos de entrenadora, pero el gesto tiene una calidez que rara vez se siente en los pasillos de mármol. # bg: royal-training-ground # speaker: Narrador # char: champion # side: right # pokemon: none # mood: calm
«Me llamo Vespera. A partir de hoy soy tu instructora.» Su voz baja un tono, casi como un secreto compartido. «Tu padre quiere un estratega frío. Yo solo quiero asegurarme de que sobrevivas al mundo que vas a heredar.» # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: confident
-> entrega_equipo

=== entrega_equipo ===
Vespera desliza hacia ti un estuche oscuro con el sello de la Corona. Al abrirlo, seis Poké Balls nuevas descansan sobre terciopelo azul. # bg: royal-training-ground # speaker: Narrador # char: champion # side: right # pokemon: none # mood: calm
«Tu primer equipo. Seis crías elegidas especialmente para ti.» Se endereza y cruza los brazos con una sonrisa paciente. «Ábrelas. Ningún combate importa antes de que te miren a los ojos.» # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: confident
Presionas los botones uno por uno. Seis destellos blancos llenan la arena y, al instante, el jardín deja de sentirse vacío. # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: larvesta # mood: calm
Una pequeña Pikachu de pelaje dorado y brillante salta directo hacia tus rodillas soltando chispas alegres, mientras un Munchlax somnoliento olfatea tu bolsillo y un Deino muerde suavemente el borde de tu capa. # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: pikachu # mood: calm
Un paso detrás de todos, un pequeño Riolu se queda completamente quieto observándote... hasta que extiendes la mano sin pensarlo. Un pulso azul pálido, invisible para casi cualquiera, cruza entre los dos. # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: riolu # mood: calm
Riolu da un paso al frente respondiendo al instante a ese pulso, y al mismo tiempo los otros cinco Pokémon se alinean alrededor de ti con una confianza absoluta. # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: riolu # mood: confident
-> chispa_competitiva

=== chispa_competitiva ===
Al otro lado de la arena, la sonrisa maternal de Vespera se congela un segundo... y luego se ensancha con un brillo competitivo feroz. # bg: royal-training-ground # speaker: Narrador # char: champion # side: right # pokemon: none # mood: tense
«...Espera un segundo.» Da un paso hacia atrás, mirando cómo Riolu y los demás ajustan su postura alrededor de ti sin que digas una sola palabra. # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: serious
Una risa genuina, casi eléctrica, se le escapa del pecho. De golpe desaparece la etiqueta de palacio y aparece la bestia invicta de Pokétopia. # bg: royal-training-ground # speaker: Narrador # char: champion # side: right # pokemon: none # mood: smug
«¡Oh, qué maravilla! Pensé que iba a pasarme meses enseñándote a sostener una Poké Ball, ¡pero tienes fuego de verdad ahí adentro!» # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: confident
Se coloca en el extremo opuesto del círculo de arena. Aunque su tono vuelve a ser dulce por un instante, su postura ya no tiene nada de juego. # bg: royal-training-ground # speaker: Narrador # char: champion # side: right # pokemon: none # mood: serious
«Escúchame bien, cariño: te voy a cuidar siempre que salgamos de esta arena, pero aquí adentro no voy a tenerte piedad.» # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: smug
El polvo junto a sus botas vibra levemente, como si algo pesado esperara su señal. Tus seis nuevos compañeros se alinean a tu espalda. ¿Quién dará el primer paso? # bg: royal-training-ground # speaker: Narrador # char: prince # side: left # pokemon: riolu # mood: serious

* [Lanzar primero a Larvitar para responder golpe por golpe sobre la arena]
    ~ lc_lead = "larvitar"
    «¡Larvitar, ve tú primero! No vamos a retroceder ni un paso.» # bg: royal-training-ground # speaker: Príncipe Heredero # char: prince # side: left # pokemon: larvitar # mood: confident
    -> cierre_lc
* [Enviar primero a Riolu para marcar el ritmo desde el primer segundo]
    ~ lc_lead = "riolu"
    «¡Riolu, vamos al frente! No le demos respiro para acomodarse.» # bg: royal-training-ground # speaker: Príncipe Heredero # char: prince # side: left # pokemon: riolu # mood: confident
    -> cierre_lc
* [Abrir con Larvesta confiando en su temple frente a rivales más grandes]
    ~ lc_lead = "larvesta"
    «¡Larvesta, sal tú primero! Demostrémosle de qué estamos hechos.» # bg: royal-training-ground # speaker: Príncipe Heredero # char: prince # side: left # pokemon: larvesta # mood: confident
    -> cierre_lc

=== cierre_lc ===
«¡Así se habla, Alteza! ¡Muéstrame todo lo que tienes!» Vespera ríe fascinada y lanza su primera Poké Ball bajo el sol de la tarde. # bg: royal-training-ground # speaker: Vespera # char: champion # side: right # pokemon: none # mood: confident
-> END
