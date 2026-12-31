define(['exports'], (function (exports) { 'use strict';

  // español: `npm run textos es` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const es = {
    // ── Menus and signs ──
    "Game screen": "Pantalla de juego",
    "Hull": "Casco",
    "Shield": "Escudo",
    "Threat": "Amenaza",
    "Cores": "Núcleos",
    "Map of the region": "Mapa de la región",
    "Fear": "Miedo",
    "The Devourer": "El Devorador",
    "Ship power": "Poder de la nave",
    "Pause": "Pausa",
    "Music: {v}/4": "Música: {v}/4",
    "Effects: {v}/4": "Efectos: {v}/4",
    "Music: off": "Música: no",
    "Effects: off": "Efectos: no",
    "Sound on": "Activar sonido",
    "Mute": "Silenciar",
    "Gamepad": "Mando",
    "Touch: calm": "Táctil: tranquilo",
    "Touch: normal": "Táctil: normal",
    "Touch: quick": "Táctil: rápido",
    "Full screen: on": "Pantalla completa: sí",
    "Full screen: off": "Pantalla completa: no",
    "Camera: near": "Cámara: cerca",
    "Camera: medium": "Cámara: media",
    "Camera: far": "Cámara: lejos",
    "Camera: very far": "Cámara: muy lejos",
    "Buttons saved": "Botones guardados",
    "Progress reset": "Progreso borrado",
    "Gamepad disconnected": "Mando desconectado",
    "Gamepad connected": "Mando conectado",
    "Gamepad connected. If a button is wrong, change it in Gamepad": "Mando conectado. Si algún botón no cuadra, cámbialo en Mando",
    "{ship} has joined the hangar": "{ship} se une al hangar",
    "The game could not start. Try Chrome, Edge or Firefox.": "El juego no ha podido arrancar. Prueba con Chrome, Edge o Firefox.",
    "Warning": "Alerta",
    "Unknown contact": "Contacto desconocido",
    "Stage {n} of {all}": "Fase {n} de {all}",
    "Secret stage": "Fase secreta",
    "Extra stage": "Fase extra",
    "Secret room": "Sala secreta",
    "Entering": "Entrando en",
    "{n} {n:gate token|gate tokens}": "{n} {n:ficha de portal|fichas de portal}",
    "Unknown mechanic": "Mecánica desconocida",
    "Costs {price}": "Cuesta {price}",
    "Yours": "Tuya",
    "Tier {n}": "Tier {n}",
    "Max": "Máx.",
    "Upgrade": "Mejora",
    "Weapon": "Arma",
    "{what} per level": "{what} por nivel",
    "Level {n} / {max}": "Nivel {n} / {max}",
    "+ level {n} of the main workshop": "+ nivel {n} del taller principal",
    "Complete": "Completa",
    "Need {price} more": "Faltan {price}",
    "Level {n}: {price}": "Nivel {n}: {price}",
    "Buy: {price}": "Comprar: {price}",
    "Back to 14:27": "Volver a las 14:27",
    "Fly on": "Seguir volando",
    "Workshop": "Taller",
    "The hold": "La bodega",
    "Between one 14:27 and the next": "Entre unas 14:27 y las siguientes",
    "<b>{n}</b> {n:gate token|gate tokens}": "<b>{n}</b> {n:ficha de portal|fichas de portal}",
    "Upgrades": "Mejoras",
    "Weapons": "Armas",
    "Go on": "Seguir",
    "Reach region {n} without dying to open this one for good.": "Llega a la región {n} sin morir para abrirla para siempre.",
    "Evolutions": "Evoluciones",
    "Evolution": "Evolución",
    "Two upgrades at level {n} become something new. Find this one in a run.": "Dos mejoras a nivel {n} se convierten en algo nuevo. Descúbrela en una partida.",
    "Evolved weapons": "Armas evolucionadas",
    "Evolved weapon": "Arma evolucionada",
    "A weapon at level {n} and the module it needs. Find this one in a run.": "Un arma a nivel {n} y el módulo que necesita. Descúbrela en una partida.",
    "Carry this weapon in a run to see it here.": "Lleva esta arma en una partida para verla aquí.",
    "Modules": "Módulos",
    "Module": "Módulo",
    "Carry this module in a run to see it here.": "Lleva este módulo en una partida para verlo aquí.",
    "Amplifiers": "Amplificadores",
    "Amplifier": "Amplificador",
    "Each level reaches farther.": "Cada nivel llega más lejos.",
    "It takes about two levels to double.": "Hacen falta unos dos niveles para doblarlo.",
    "Carry this amplifier in a run to see it here.": "Lleva este amplificador en una partida para verlo aquí.",
    "Permanent upgrade": "Mejora permanente",
    "Buy this upgrade in the workshop.": "Compra esta mejora en el taller.",
    "Not found yet": "Aún sin descubrir",
    "Best level {n} / {max}": "Mejor nivel {n} / {max}",
    "{n} / {all} found": "{n} / {all} descubiertas",
    "{n} {n:core|cores}": "{n} {n:núcleo|núcleos}",
    "<b>{n}</b> {n:core|cores}": "<b>{n}</b> {n:núcleo|núcleos}",
    "Back": "Volver",
    "SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.": "DIARIO DE A BORDO. Capitán ~{me}~ *{mate}* Marrow.",
    "Cargo: one box. Sender: blank. Recipient: blank.": "Carga: una caja. Remitente: en blanco. Destinatario: en blanco.",
    "Paid up front, which ~is great~ *worries me.*": "Nos han pagado por adelantado, ~qué majos~ *y no me gusta.*",
    "Paid up front, which ~worries me~ *is great.*": "Nos han pagado por adelantado, ~y no me gusta~ *qué majos.*",
    "Time: 14:27. ~Still.~ *Again.*": "Hora: 14:27. ~Todavía.~ *Otra vez.*",
    "Crew: two. Cargo: one box, ~one robot.~": "Tripulación: dos. Carga: una caja, ~un robot.~",
    "#CREW: THREE. I COUNTED.#": "#TRIPULACIÓN: TRES. LO HE CONTADO.#",
    "Chapter {n}": "Capítulo {n}",
    "SHIP'S LOG. Captain": "DIARIO DE A BORDO. Capitán",
    "Your name": "Tu nombre",
    "Sign": "Firmar",
    "Continue": "Continuar",
    "That one's taken.": "Ese está cogido.",
    "Nice try.": "Buen intento.",
    "Speed": "Velocidad",
    "Attack": "Ataque",
    "Armor: −{n} per hit": "Armadura: −{n} por golpe",
    "Bullet screen: −{n}%": "Pantalla de balas: −{n} %",
    "Shield back {n}% faster": "El escudo vuelve un {n} % antes",
    "Evolved from the start": "Evolucionada de salida",
    "Fast": "Rápida",
    "Very slow": "Muy lenta",
    "{weapon}, from level {n}: <b>{name}</b> · {text}": "{weapon} a nivel {n}: <b>{name}</b> · {text}",
    "Secret ship, locked": "Nave secreta, bloqueada",
    "{name}, locked": "{name}, bloqueada",
    "Selected / {role}": "Elegida / {role}",
    "Secret": "Secreta",
    "Locked / {role}": "Bloqueada / {role}",
    "Unknown ship": "Nave desconocida",
    "Slipstream: {name}": "Corriente: {name}",
    "{n} of {all}": "{n} de {all}",
    "Choose region": "Elegir región",
    "Locked": "Bloqueada",
    "Hangar": "Hangar",
    "{n} / {all} ships available": "{n} / {all} naves disponibles",
    "Ship": "Nave",
    "Power and accept": "Poder y aceptar",
    "Zoom out": "Alejar la cámara",
    "Zoom in": "Acercar la cámara",
    "8BitDo: turn it off and hold <b>Start + X</b> to turn it on, or set its switch to <b>X</b>. Windows must see it as an Xbox controller.": "8BitDo: apágalo y mantén <b>Start + X</b> para encenderlo, o pon su interruptor en <b>X</b>. Windows tiene que verlo como un mando de Xbox.",
    "Browsers only allow gamepads on pages that are on this computer or use https. Open <b>index.html</b> from its folder.": "Los navegadores solo permiten mandos en páginas que están en este ordenador o usan https. Abre <b>index.html</b> desde su carpeta.",
    "This window does not allow gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox, not in a preview.": "Esta ventana no permite mandos. Abre <b>index.html</b> en Chrome, Edge o Firefox, no en una vista previa.",
    "This browser does not support gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox.": "Este navegador no admite mandos. Abre <b>index.html</b> en Chrome, Edge o Firefox.",
    "The browser receives keys ({keys}) but no gamepad.": "El navegador recibe teclas ({keys}), pero ningún mando.",
    "If you are pressing the gamepad and not the keyboard, another program is turning it into a keyboard. It is usually Steam: close it from its icon next to the clock.": "Si estás pulsando el mando y no el teclado, otro programa lo está convirtiendo en teclado. Suele ser Steam: ciérralo desde su icono, junto al reloj.",
    "In Steam you can also turn it off for good: Settings, Controller, Steam Input.": "También puedes quitarlo para siempre en Steam: Parámetros, Mando, Steam Input.",
    "Then reload the page and press a button.": "Después recarga la página y pulsa un botón.",
    "Nothing yet. Press a button on the gamepad: browsers hide it until then.": "Nada todavía. Pulsa un botón del mando: los navegadores lo esconden hasta entonces.",
    "Check that it is on and connected, by cable or Bluetooth.": "Comprueba que está encendido y conectado, por cable o por Bluetooth.",
    "Click on this page and press a button, not just the stick.": "Haz clic en esta página y pulsa un botón, no solo la palanca.",
    "Still nothing? Press <b>{button}</b> below and pick it from the list.": "¿Sigue sin salir? Pulsa <b>{button}</b> aquí abajo y elígelo en la lista.",
    "Choose gamepad": "Elegir mando",
    "Close Steam: it can take over the gamepad and turn it into a keyboard.": "Cierra Steam: puede quedarse con el mando y convertirlo en teclado.",
    "If you just plugged it in, reload the page.": "Si lo acabas de enchufar, recarga la página.",
    "If it stays the same, press Copy report.": "Si sigue igual, pulsa Copiar informe.",
    "The browser sees several gamepads. The last one you touch is in charge.": "El navegador ve varios mandos. Manda el último que toques.",
    "The browser sees the gamepad.": "El navegador ve el mando.",
    "In use": "En uso",
    "Buttons: {list}": "Botones: {list}",
    "Buttons: none pressed": "Botones: ninguno pulsado",
    "Report copied": "Informe copiado",
    "Select the text and copy it": "Selecciona el texto y cópialo",
    "You are using your own setup.": "Usas tu propia configuración.",
    "The buttons are recognized.": "Los botones se reconocen.",
    "The browser does not fully recognize this gamepad. If a button is wrong, change it here.": "El navegador no reconoce del todo este mando. Si algún botón no cuadra, cámbialo aquí.",
    "Report": "Informe",
    "Copy report": "Copiar informe",
    "Change buttons": "Cambiar botones",
    "Undo my changes": "Deshacer mis cambios",
    "Vibration: on": "Vibración: sí",
    "Vibration: off": "Vibración: no",
    "Gamepad open. Press a button.": "Mando abierto. Pulsa un botón.",
    "No gamepad chosen": "No se ha elegido ningún mando",
    "That does not look like a gamepad": "Eso no parece un mando",
    "It could not be opened: {why}": "No se ha podido abrir: {why}",
    "Press the button on the gamepad for:": "Pulsa en el mando el botón para:",
    "Cancel": "Cancelar",
    "Find the access pass": "Encuentra el pase de acceso",
    "Hold at the console to open its door": "Aguanta junto a la consola para abrir su puerta",
    "Take down the guard of the door": "Derriba al guardián de la puerta",
    "The pass opens the amber door": "El pase abre la puerta ámbar",
    "Last ship": "Última nave",
    "{n} ships": "{n} naves",
    "Survive to the end of the current": "Sobrevive hasta el final de la corriente",
    "Go on to the next stage": "Sigue hasta la próxima fase",
    "Choose a portal": "Elige un portal",
    "Go to the end of the region": "Ve al final de la región",
    "The charge blows in {n} s": "La carga estalla en {n} s",
    "Transmitting {n}%": "Transmitiendo {n} %",
    "Repeater {n}%": "Repetidor {n} %",
    "Probe {n}%": "Sonda {n} %",
    "Unlocking {n}%": "Abriendo {n} %",
    "Aboard {n}. {score}": "A bordo {n}. {score}",
    "Mission {n} of 2. {now}": "Misión {n} de 2. {now}",
    "Stage {n}": "Fase {n}",
    "Lv {n}": "Nv. {n}",
    "Best {n}": "Récord {n}",
    "{n} {n:credit|credits}": "{n} {n:crédito|créditos}",
    "No signal": "Sin señal",
    "Takes {n} {n:hit|hits}": "Aguanta {n} {n:golpe|golpes}",
    "+1 in {t}": "+1 en {t}",
    "Back in {t}": "Vuelve en {t}",
    "{n} ships left": "Quedan {n} naves",
    "The Reaper arrives in {n} s": "El Segador llega en {n} s",
    "The Reaper is after you": "El Segador va a por ti",
    "Open": "Abierto",
    "Hide": "Coraza",
    "Inside {boss}": "Dentro de {boss}",
    "New evolution discovered": "Nueva evolución descubierta",
    "From now on you will see this recipe": "Desde ahora verás esta receta",
    "All clear": "Despejado",
    "Classic mode": "Modo clásico",
    "{n} side stages": "{n} fases laterales",
    "Best runs": "Mejores partidas",
    "Active ship / {role}": "Nave activa / {role}",
    "{n} side stages in a row, and {ships} ships.": "{n} fases laterales seguidas, y {ships} naves.",
    "A hit without a shield <b>destroys the ship</b>.": "Un golpe sin escudo <b>destruye la nave</b>.",
    "What you pick up is yours <b>to the end</b>: guns, missiles, options, extra ships.": "Lo que coges es tuyo <b>hasta el final</b>: cañones, misiles, satélites, naves extra.",
    "Whole squadrons raise the multiplier. Losing a ship ends it.": "Los escuadrones enteros suben el multiplicador. Perder una nave lo corta.",
    "The workshop does not count here.": "Aquí el taller no cuenta.",
    "Launch": "Despegar",
    "points": "puntos",
    "All": "Todas",
    "stages": "fases",
    "stage": "fase",
    "time": "tiempo",
    "destroyed": "destruidos",
    "cores": "núcleos",
    "Number <b>{n}</b> in the ranking": "Puesto <b>{n}</b> en la clasificación",
    "Your initials": "Tus iniciales",
    "Letter {n}: {l}": "Letra {n}: {l}",
    "Save": "Guardar",
    "Prosperity in Sight": "Prosperity a la vista",
    "Game over": "Fin de la partida",
    "Route": "Ruta",
    "Play again": "Jugar otra vez",
    "Change ship": "Cambiar de nave",
    "Main screen": "Pantalla principal",
    "Play {what}": "Ver {what}",
    "Missed call": "Llamada perdida",
    "the whole chapter": "el capítulo entero",
    "Story so far": "La historia hasta aquí",
    "Conversations": "Conversaciones",
    "Decisions": "Decisiones",
    "Nothing decided yet.": "Todavía no has decidido nada.",
    "Nobody has said anything yet.": "Todavía nadie ha dicho nada.",
    "Auto: on": "Auto: sí",
    "Auto: off": "Auto: no",
    "difficulty": "dificultad",
    "level": "nivel",
    "secrets": "secretos",
    "{ship} is now in the hangar": "{ship} ya está en el hangar",
    "or": "o",
    "The Devourer is after you": "El Devorador va a por ti",
    "The Devourer arrives in <b>{t}</b>. Each region you pass puts it further away.": "El Devorador llega en <b>{t}</b>. Cada región que pasas lo aleja más.",
    "Workshop: {n}": "Taller: {n}",
    "Repeat test": "Repetir prueba",
    "Change test": "Cambiar prueba",
    "Devourer: now": "Devorador: ya",
    "Paused": "En pausa",
    "Tactical map": "Mapa táctico",
    "Mission {n} of 2 · {name} {done}/{all}": "Misión {n} de 2 · {name} {done}/{all}",
    "Score {n}": "Puntos {n}",
    "Secrets {n}/{all}": "Secretos {n}/{all}",
    "Cores {n}": "Núcleos {n}",
    "Resume": "Reanudar",
    "Start over": "Empezar de nuevo",
    "Supplies: always repairs": "Suministros: siempre reparar",
    "Supplies: always credits": "Suministros: siempre créditos",
    "Supplies: ask me": "Suministros: preguntar",
    "Abort mission?": "¿Abortar misión?",
    "This run ends here, and its score goes into the ranking if it is one of the best.": "Esta partida acaba aquí, y su puntuación entra en la clasificación si es de las mejores.",
    "This run ends here and you go back to the main screen.": "Esta partida acaba aquí y vuelves a la pantalla principal.",
    "The cores, ships and records you have earned are kept.": "Se conservan los núcleos, las naves y los récords que has ganado.",
    "Keep playing": "Seguir jugando",
    "Abort mission": "Abortar misión",
    "Ship lost": "Nave perdida",
    "Retry this region": "Repetir esta región",
    "New run": "Nueva partida",
    "The freighter is intact. The lights are still on and nobody answers. The hatch opens by itself.": "El carguero está intacto. Las luces siguen encendidas y nadie contesta. La escotilla se abre sola.",
    "The graphics card is not in use: the game will be slow. Press F3": "La tarjeta gráfica no se está usando: el juego irá lento. Pulsa F3",
    "Unknown region": "Región desconocida",
    "Starting region": "Región inicial",
    "Nobody has come back from it.": "Nadie ha vuelto de aquí.",
    "Beaten on {level}": "Superada en {level}",
    "Not beaten yet": "Aún sin superar",
    "Beat it in a run to start from here.": "Supérala en una partida para poder empezar aquí.",
    "Choose difficulty": "Elegir dificultad",
    "Beaten": "Superada",
    "Open§region": "Abierta",
    "Enemy fire": "Fuego enemigo",
    "Enemy hull": "Casco enemigo",
    "Walls": "Paredes",
    "They hurt": "Hacen daño",
    "They push back": "Te empujan",
    "Difficulty": "Dificultad",
    "Beat this region on {level} first.": "Supera antes esta región en {level}.",
    "{n} / {all} open": "{n} / {all} abiertas",
    "Region": "Región",
    "Everybody in. Then we go.": "Todos dentro. Entonces nos vamos.",
    "Check it again.": "Compruébalo otra vez.",
    "Chapter one": "Capítulo uno",
    "Chapter two": "Capítulo dos",
    "Last checkpoint: {n} {n:credit|credits}": "Último punto de control: {n} {n:crédito|créditos}",
    "Start the region again": "Empezar otra vez la región",
    "Story mode": "Modo historia",
    "Chapters one and two": "Capítulos uno y dos",
    "Who you are": "Quién eres",
    "You are": "Eres",
    "Your story: {name}": "Tu historia: {name}",
    "The belt": "El cinturón",
    "The graveyard": "El cementerio",
    "Chapter two: the belt": "Capítulo dos: el cinturón",
    "Chapter two: the graveyard": "Capítulo dos: el cementerio",
    "Leave the story?": "¿Salir de la historia?",
    "It goes on from this very point.": "Seguirá en este mismo punto.",
    "Leave": "Salir",
    "To be continued": "Continuará",
    "hour": "hora",
    "flown": "de vuelo",
    "aboard": "a bordo",
    "Move": "Moverse",
    "Stick or D-pad. The ship never stops; pull back to turn around": "Palanca o cruceta. La nave nunca se para; tira hacia atrás para dar la vuelta",
    "Fire": "Disparo",
    "Automatic": "Automático",
    "Power": "Poder",
    "{a}, {b} or {c}. Hope charges it as you destroy enemies": "{a}, {b} o {c}. La Esperanza lo carga al destruir enemigos",
    "Slipstream": "Corriente",
    "{a} fires; hold it to charge, let go to shoot. {b} or {c}: ship power": "{a} dispara; mantenlo para cargar y suéltalo para lanzar. {b} o {c}: poder de la nave",
    "Zoom": "Zoom",
    "Pause and map": "Pausa y mapa",
    "In menus": "En los menús",
    "{a} accepts · {b} goes back": "{a} acepta · {b} vuelve",
    "Slide your finger: the further, the faster. The ship never stops; pull well back to turn around": "Desliza el dedo: cuanto más lejos, más rápido. La nave nunca se para; tira bien hacia atrás para dar la vuelta",
    "Button. Hope charges it as you destroy enemies": "Botón. La Esperanza lo carga al destruir enemigos",
    "The same button fires; hold it to charge, let go to shoot. The small one is the ship power": "El mismo botón dispara; mantenlo para cargar y suéltalo para lanzar. El pequeño es el poder de la nave",
    "Arrows or WASD. The ship never stops; press back to turn around": "Flechas o WASD. La nave nunca se para; pulsa hacia atrás para dar la vuelta",
    "Space or Enter. Hope charges it as you destroy enemies": "Espacio o Intro. La Esperanza lo carga al destruir enemigos",
    "Space or Enter fires; hold it to charge, let go to shoot. X or Shift: ship power": "Espacio o Intro dispara; mantenlo para cargar y suéltalo para lanzar. X o Mayús: poder de la nave",
    "Camera": "Cámara",
    "Mouse wheel, + or −": "Rueda del ratón, + o −",
    "P or Esc": "P o Esc",
    "Connected": "Conectado",
    "Plug it in and press a button. If nothing happens, open Gamepad": "Enchúfalo y pulsa un botón. Si no pasa nada, abre Mando",
    "Start game": "Empezar",
    "Best time {t}": "Mejor tiempo {t}",
    "Furthest: region {n}": "Lo más lejos: región {n}",
    "Secret rooms {n}": "Salas secretas {n}",
    "Classic {n}": "Clásico {n}",
    "Language: {name}": "Idioma: {name}",
    "Controls": "Controles",
    "For testing: ships, workshop and records go back to nothing": "Para pruebas: naves, taller y récords vuelven a cero",
    "Reset progress": "Borrar progreso",
    "For testing: any boss, with any ship and equipment": "Para pruebas: cualquier jefe, con cualquier nave y equipo",
    "Developer": "Desarrollador",
    "Quit": "Salir",
    "The Approach": "La Aproximación",
    "The <b>Prosperity</b> vanished six months ago. Its signal is back, on the far side of the storm. Reach the freighter.": "El <b>Prosperity</b> desapareció hace seis meses. Su señal ha vuelto, al otro lado de la tormenta. Llega hasta el carguero.",
    "Starting weapons": "Armas iniciales",
    "Starting weapon": "Arma inicial",
    "Special power": "Poder especial",
    "Version {v}": "Versión {v}",
    "Reset progress?": "¿Borrar progreso?",
    "Every ship you have unlocked, the workshop, your {n} {n:core|cores}, missions, secrets and records go back to nothing. It cannot be undone.": "Todas las naves que has desbloqueado, el taller, {n:tu núcleo|tus {n} núcleos}, las misiones, los secretos y los récords vuelven a cero. No se puede deshacer.",
    "Reset everything": "Borrarlo todo",
    "Flight controls": "Controles de vuelo",
    "Close": "Cerrar",
    "New ship unlocked": "Nueva nave desbloqueada",
    "Press any button to go on": "Pulsa cualquier botón para seguir",
    "{n} {what}, up from {was}": "{n} de {what}, antes {was}",
    "{n} {what}": "{n} de {what}",
    "+{n} {what}, up from {was}": "+{n} de {what}, antes {was}",
    "+{n} {what}": "+{n} de {what}",
    "+{n}% weapon damage": "+{n} % de daño del arma",
    "Stronger {name}": "{name}, más fuerte",
    "+{n}% damage": "+{n} % de daño",
    "Comes complete: it needs no other part": "Viene completa: no necesita ninguna otra pieza",
    "Its two parts melt into it and leave their places free": "Sus dos piezas se funden en ella y dejan libres sus huecos",
    "Evolves with {name}": "Evoluciona con {name}",
    "Evolves your {name}": "Evoluciona tu {name}",
    "Level {n} with {name} evolves": "A nivel {n} con {name}, evoluciona",
    "Repairs": "Reparaciones",
    "Credits": "Créditos",
    "Taken": "Cogida",
    "Supplies": "Suministros",
    "Restores {n} hull": "Devuelve {n} de casco",
    "Lv": "Nv",
    "Evo": "Evo",
    "Installed": "Instalada",
    "Takes no place on board": "No ocupa sitio a bordo",
    "New": "Nueva",
    "More power": "Más potencia",
    "Level {a} → {b}": "Nivel {a} → {b}",
    "Draw Again": "Nueva tirada",
    "Diamond Chest": "Cofre diamante",
    "Elite Arsenal": "Arsenal de élite",
    "Chest": "Cofre",
    "Precursor Relic": "Reliquia precursora",
    "Fit out your ship": "Equipa tu nave",
    "Level {n}": "Nivel {n}",
    "Your {tier} upgrade draws once more for {name}": "Tu mejora {tier} tira otra vez para {name}",
    "You can buy another for {n} {n:credit|credits}": "Puedes comprar otra por {n} {n:crédito|créditos}",
    "Five options and twice the luck. Choose one": "Cinco opciones y el doble de suerte. Elige una",
    "Already evolved, and it takes no place. Choose one": "Ya evolucionada, y no ocupa sitio. Elige una",
    "Everything on board is at its best. Take supplies, or choose what to take from now on without being asked": "Todo lo que llevas está al máximo. Coge suministros, o elige qué coger desde ahora sin que te pregunte",
    "Choose an upgrade": "Elige una mejora",
    "Reroll: {n} {n:credit|credits}": "Otra tirada: {n} {n:crédito|créditos}",
    "Reroll: free, {n} left": "Otra tirada: gratis, quedan {n}",
    "Always repairs": "Siempre reparar",
    "Always credits": "Siempre créditos",
    "You have {n}": "Tienes {n}",
    "Answers": "Respuestas",
    "1 missed call": "1 llamada perdida",
    "calling": "llamando",
    "{name}, level {n} of {max}. {text}.": "{name}, nivel {n} de {max}. {text}.",
    "Buy level {n}: {price}": "Comprar nivel {n}: {price}",
    "Refund everything?": "¿Devolverlo todo?",
    "You get {price} back and all the workshop levels go to zero.": "Recuperas {price} y todos los niveles del taller vuelven a cero.",
    "Refund": "Devolver",
    "Permanent upgrades": "Mejoras permanentes",
    "Refund: {n}": "Devolver: {n}",
    "You need {price} more": "Te faltan {price}",
    "Already complete": "Ya está completa",
    "Station unit": "Unidad de la estación",
    "Gate": "Puerta",
    "Miner": "Minera",
    "Race buoy": "Boya de carreras",
    "Seed carrier": "Nave semillera",
    "Rescue cutter": "Lancha de rescate",
    "The Prosperity": "El Prosperity",
    "End of the run": "Fin de la partida",
    "An extra stage, and back": "Una fase extra, y vuelta",
    "It leads somewhere else": "Lleva a otro sitio",
    "It was inside": "Estaba dentro",
    "The next stage": "La próxima fase",
    "Go deeper": "Seguir hacia dentro",
    "DANGER": "PELIGRO",
    "Button {n}": "Botón {n}",
    "Shuttle Nine {a}/3 · Repeater {b}/3": "Lanzadera Nueve {a}/3 · Repetidor {b}/3",
    "Enter the gate": "Entra en la puerta",
    "Follow the beacon": "Sigue la baliza",
    "Waking them {n}%": "Despertándolos {n} %",
    "Stay close to them": "Quédate cerca de ellos",
    "Follow the light": "Sigue la luz",
    // ── Ships ──
    "VF-01 Vanguard": "VF-01 Vanguard",
    "Balanced": "Equilibrada",
    "+{1}% experience": "+{1} % de experiencia",
    "Crimson Skarrh": "Crimson Skarrh",
    "Assault": "Asalto",
    "+{1}% critical chance": "+{1} % de probabilidad de crítico",
    "VF-02 Bastion": "VF-02 Bastion",
    "Heavy armor": "Blindaje pesado",
    "Its bullet screen takes half the strength from every shot": "Su pantalla de balas le quita la mitad de fuerza a cada disparo",
    "VF-03 Phantom": "VF-03 Phantom",
    "Speed and stealth": "Velocidad y sigilo",
    "Twice as long safe after a hit": "El doble de tiempo a salvo tras un golpe",
    "VF-04 Solaris": "VF-04 Solaris",
    "Thermal attack": "Ataque térmico",
    "+{1}% area": "+{1} % de área",
    "VF-05 Void Weaver": "VF-05 Void Weaver",
    "Void biology": "Biología del vacío",
    "Repairs {1} hull every {2} kills": "Repara {1} de casco cada {2} bajas",
    "VF-06 Star Prism": "VF-06 Star Prism",
    "Crystal technology": "Tecnología cristalina",
    "Rare upgrades twice as often": "Mejoras raras el doble de veces",
    "VF-07 Tempest": "VF-07 Tempest",
    "Storm fighter": "Caza de tormenta",
    "Its arcs jump to two more enemies": "Sus arcos saltan a dos enemigos más",
    "VF-08 Ironbore": "VF-08 Ironbore",
    "Heavy drill": "Taladro pesado",
    "Breaks cracked walls on contact. +{1}% damage to elites and bosses": "Rompe las paredes agrietadas al tocarlas. +{1} % de daño a élites y jefes",
    "Wandering Bloom": "Flor errante",
    "Living ship": "Nave viva",
    "Repairs {1} hull every {2} seconds": "Repara {1} de casco cada {2} segundos",
    "Ouroboros": "Uróboros",
    "Precursor relic": "Reliquia precursora",
    "+{1}% reach for pulling in crystals": "+{1} % de alcance para atraer cristales",
    "USC Bulwark": "USC Bulwark",
    "Carrier": "Portanaves",
    "Fits seven modules instead of six": "Lleva siete módulos en vez de seis",
    "VF-09 Eclipse": "VF-09 Eclipse",
    "Electronic warfare": "Guerra electrónica",
    "Enemy bullets fly {1}% slower": "Las balas enemigas vuelan un {1} % más despacio",
    "VF-10 Cryos": "VF-10 Cryos",
    "Ice fighter": "Caza de hielo",
    "One hit in five slows the enemy": "Uno de cada cinco golpes frena al enemigo",
    "VF-11 Seraph": "VF-11 Seraph",
    "Light interceptor": "Interceptor ligero",
    "Repairs {1} hull on level up instead of {2}": "Repara {1} de casco al subir de nivel, en vez de {2}",
    "VF-12 Ronin": "VF-12 Ronin",
    "Duelist": "Duelista",
    "Critical hits deal triple damage": "Los críticos hacen el triple de daño",
    "Kryx Devourer": "Devorador Kryx",
    "Biomechanical beast": "Bestia biomecánica",
    "The less hull it has, the harder it hits: up to +{1}%": "Cuanto menos casco le queda, más fuerte pega: hasta +{1} %",
    "Something hunts whoever stays too long in the Veil.": "Algo da caza a quien se queda demasiado tiempo en el Velo.",
    "Scrapper": "Chatarrera",
    "Built from wrecks": "Hecha de restos",
    "+{1}% cores": "+{1} % de núcleos",
    "USC Forge": "USC Forge",
    "Flying foundry": "Fundición voladora",
    "Whoever sticks to it burns": "Quien se le pega, arde",
    "Kryx Hive": "Colmena Kryx",
    "Biomechanical nest": "Nido biomecánico",
    "Wingmen fire {1}% faster": "Las escoltas disparan un {1} % más rápido",
    "Leviathan": "Leviatán",
    "Abyssal predator": "Depredador abisal",
    "Finishes off small enemies below {1}% health": "Remata a los enemigos pequeños que bajan del {1} % de vida",
    "Singularity": "Singularidad",
    "Gravity fighter": "Caza de gravedad",
    "One enemy in ten implodes when it dies": "Uno de cada diez enemigos implosiona al morir",
    "VF-13 Railgun": "VF-13 Railgun",
    "Rail cannon": "Cañón de riel",
    "Shots pierce one more enemy": "Los disparos atraviesan a un enemigo más",
    "VF-14 Mantis": "VF-14 Mantis",
    "Close combat": "Cuerpo a cuerpo",
    "+{1}% damage to nearby enemies": "+{1} % de daño a los enemigos cercanos",
    "Chronos": "Cronos",
    "Clockwork engine": "Motor de relojería",
    "Power charges {1}% sooner": "El poder se carga un {1} % antes",
    "VF-15 Helios": "VF-15 Helios",
    "Solar sailer": "Velero solar",
    "Fires {1}% faster with a full hull": "Dispara un {1} % más rápido con el casco entero",
    "Quartz Wing": "Ala de cuarzo",
    "Crystal resonance": "Resonancia cristalina",
    "Green Ark": "Arca verde",
    "Wandering greenhouse": "Invernadero errante",
    "Some enemies drop repairs": "Algunos enemigos sueltan reparaciones",
    "Scrap Crab": "Cangrejo chatarrero",
    "Salvage tug": "Remolcador de rescate",
    "Credits count double": "Los créditos cuentan el doble",
    "Abyss": "Abismo",
    "Deep-sea hunter": "Cazadora de las profundidades",
    "Its lure shows secrets on the map": "Su señuelo enseña los secretos en el mapa",
    "Nautilus": "Nautilus",
    "Biomechanical cephalopod": "Cefalópodo biomecánico",
    "When hit, its ink slows everyone and erases bullets": "Cuando la golpean, su tinta frena a todos y borra las balas",
    "Obelisk": "Obelisco",
    "+{1}% damage for each mission goal completed": "+{1} % de daño por cada objetivo de misión cumplido",
    "Astrolabe": "Astrolabio",
    "Celestial machine": "Máquina celeste",
    "You choose from four upgrades instead of three": "Eliges entre cuatro mejoras en vez de tres",
    "Void Express": "Expreso del vacío",
    "Star locomotive": "Locomotora estelar",
    "Builds up steam: up to +{1}% speed and damage while it is not hit": "Coge presión: hasta +{1} % de velocidad y daño mientras no la golpeen",
    "White Crane": "Grulla blanca",
    "Folding fighter": "Caza plegable",
    "Critical hits charge its power": "Los críticos cargan su poder",
    "Legion": "Legión",
    "Modular swarm": "Enjambre modular",
    "Below half hull: +{1}% speed and fire rate": "Por debajo de medio casco: +{1} % de velocidad y cadencia",
    "Diamond": "Diamante",
    "Mythic": "Mítica",
    "The diamond chest shows up ten times as often": "El cofre diamante sale diez veces más a menudo",
    "Bathysphere": "Batisfera",
    "Deep explorer": "Exploradora de las profundidades",
    "Pressure hull: thick plates and a bullet screen": "Casco de presión: placas gruesas y pantalla de balas",
    "Nacre": "Nácar",
    "Living pearl": "Perla viva",
    "Repairs {1} hull when its shield breaks": "Repara {1} de casco cuando se rompe su escudo",
    "VF-16 Arsenal": "VF-16 Arsenal",
    "Missile boat": "Lanzamisiles",
    "Explosions deal {1}% more damage": "Las explosiones hacen un {1} % más de daño",
    "Icebreaker": "Rompehielos",
    "Glacier cutter": "Cortaglaciares",
    "+{1}% damage to slowed or frozen enemies": "+{1} % de daño a los enemigos frenados o congelados",
    "Corsair": "Corsario",
    "Privateer": "Con patente de corso",
    "Elites and bosses drop twice the cores": "Élites y jefes sueltan el doble de núcleos",
    "Biodome": "Biodomo",
    "Garden ship": "Nave jardín",
    "Each repair also charges a quarter of its power": "Cada reparación carga también un cuarto de su poder",
    "VF-17 Dynamo": "VF-17 Dynamo",
    "Coil ship": "Nave bobina",
    "Every {1} seconds its coil strikes the three nearest enemies": "Cada {1} segundos su bobina alcanza a los tres enemigos más cercanos",
    "Obsidian": "Obsidiana",
    "Volcanic fighter": "Caza volcánico",
    "Erupts when it is hit and burns everyone nearby": "Entra en erupción cuando la golpean y quema a todos los de alrededor",
    "Mobius": "Möbius",
    "Endless loop": "Bucle sin fin",
    "One hit in eight passes through it": "Uno de cada ocho golpes la atraviesa sin tocarla",
    "VF-18 Comet": "VF-18 Comet",
    "Interceptor": "Interceptor",
    "+{1}% damage for each region left behind": "+{1} % de daño por cada región que deja atrás",
    "Red Triplane": "Triplano rojo",
    "Flying ace": "As del aire",
    "+{1}% damage every {2} kills without being hit, up to +{3}%": "+{1} % de daño cada {2} bajas sin recibir golpes, hasta +{3} %",
    "Raven": "Cuervo",
    "Silent hunter": "Cazador silencioso",
    "+{1}% damage to enemies with full health": "+{1} % de daño a los enemigos con toda la vida",
    "Grappler": "Garfio",
    "Demolition tug": "Remolcador de demolición",
    "Collisions hurt it {1}% less and wreck small enemies": "Los choques le hacen un {1} % menos de daño y destrozan a los enemigos pequeños",
    "Dragonfly": "Libélula",
    "Light skimmer": "Planeadora ligera",
    "Bullets that only graze it charge its power": "Las balas que solo la rozan cargan su poder",
    "VF-19 Lancer": "VF-19 Lancer",
    "Siege lance": "Lanza de asedio",
    "+{1}% damage to distant enemies": "+{1} % de daño a los enemigos lejanos",
    "Rocket 57": "Cohete 57",
    "Retro pioneer": "Pionero retro",
    "Enters each new region with its power charged": "Entra en cada región con el poder cargado",
    "Mercy": "Misericordia",
    "Hospital ship": "Nave hospital",
    "Repairs restore {1} hull instead of {2}": "Las reparaciones devuelven {1} de casco en vez de {2}",
    "Sun Eagle": "Águila solar",
    "Golden raptor": "Rapaz dorada",
    "+{1}% critical chance per level, up to +{2}%": "+{1} % de probabilidad de crítico por nivel, hasta +{2} %",
    "Pink Bolt": "Rayo rosa",
    "Racer": "De carreras",
    "Each level of Engines also makes it fire {1}% faster": "Cada nivel de Motores hace también que dispare un {1} % más rápido",
    "Bubblefin": "Burbujón",
    "Bubble machine": "Máquina de burbujas",
    "One enemy in twelve pops into extra experience": "Uno de cada doce enemigos estalla en experiencia extra",
    "Some very old codes still open doors in this hangar.": "Algunos códigos muy viejos aún abren puertas en este hangar.",
    "Bastion IX": "Bastión IX",
    "Security gate": "Puerta de seguridad",
    "+{1}% damage to whoever stands right in front of it": "+{1} % de daño a quien se le pone justo delante",
    "Quebranta": "Quebranta",
    "Living quarry": "Cantera viva",
    "One enemy in seven bursts into rock splinters": "Uno de cada siete enemigos estalla en esquirlas de roca",
    "Systole": "Sístole",
    "Fossil predator": "Depredador fósil",
    "Every twelfth kill sends out a heartbeat that hurts everyone nearby": "Cada doce bajas suelta un latido que hiere a todos los de alrededor",
    "Vespera": "Véspera",
    "Mirror moth": "Polilla espejo",
    "Every {1} seconds its prism turns the nearest bullet against them": "Cada {1} segundos su prisma vuelve contra ellos la bala más cercana",
    "Boreal": "Boreal",
    "Ice wyrm": "Sierpe de hielo",
    "Whoever comes close is slowed down": "Quien se le acerca se frena",
    "Caldera": "Caldera",
    "Volcanic wyrm": "Sierpe volcánica",
    "One hit in eight sets the enemy on fire": "Uno de cada ocho golpes prende fuego al enemigo",
    "Dionaea": "Dionea",
    "Three hungry mouths": "Tres bocas hambrientas",
    "Its critical hits poison": "Sus críticos envenenan",
    "Meridian": "Meridiano",
    "Solar judge": "Juez solar",
    "+{1}% damage for each minute of the run, up to +{2}%": "+{1} % de daño por cada minuto de partida, hasta +{2} %",
    "Wasp Queen": "Vespa real",
    "Royal swarm": "Enjambre de la reina",
    "One enemy in ten leaves honey that holds the others": "Uno de cada diez enemigos deja miel que atrapa a los demás",
    "The Trench": "La Fosa",
    "Light in the dark": "Luz en la oscuridad",
    "+{1}% damage to whoever comes from behind": "+{1} % de daño a quien le llega por detrás",
    "Red Admiral": "Almirante Rojo",
    "Ship of the line": "Navío de línea",
    "Every {1} seconds its batteries fire three shells at the nearest enemy": "Cada {1} segundos sus baterías lanzan tres proyectiles al enemigo más cercano",
    "Iron Goliath": "Goliath de Hierro",
    "Dreadnought": "Acorazado",
    "When its shield breaks, a shock wave clears what is around": "Cuando se rompe su escudo, una onda de choque despeja lo que hay alrededor",
    "Rift Titan": "Titán de la Grieta",
    "Beast of the abyss": "Bestia del abismo",
    "Repairs {1} hull for each elite or boss it kills": "Repara {1} de casco por cada élite o jefe que mata",
    "Temporal Sentinel": "Centinela Temporal",
    "Keeper of the hour": "Guardián de la hora",
    "One hit in twenty stops the enemy for a second": "Uno de cada veinte golpes para al enemigo un segundo",
    "Heart of the Devourer": "Corazón del Devorador",
    "It still beats": "Todavía late",
    "Beats faster among many enemies: up to +{1}% fire rate": "Late más deprisa entre muchos enemigos: hasta +{1} % de cadencia",
    "VF-76 Umbra": "VF-76 Umbra",
    "Heir of the abyss": "Heredera del abismo",
    "Its kills light its nine spines, one by one. With all nine lit, it breathes": "Sus bajas encienden sus nueve espinas, una a una. Con las nueve encendidas, exhala",
    "Palimpsest": "Palimpsesto",
    "House Amaranth": "Casa Amaranth",
    "+{1}% damage for each different upgrade on board, up to +{2}%": "+{1} % de daño por cada mejora distinta a bordo, hasta +{2} %",
    "Watchtower": "Atalaya",
    "House Joric": "Casa Joric",
    "Each hit on its shield is answered with a bolt": "Cada golpe a su escudo se responde con un relámpago",
    "Red Edge": "Filo Rojo",
    "House Kurogane": "Casa Kurogane",
    "Each module on board makes it fire {1}% faster": "Cada módulo a bordo hace que dispare un {1} % más rápido",
    "Diadem": "Diadema",
    "House Solari": "Casa Solari",
    "+{1}% damage while its shield is whole": "+{1} % de daño mientras tenga el escudo entero",
    "Reverie": "Ensoñación",
    "House Valerius": "Casa Valerius",
    "+{1}% damage for every {2} credits gathered in the run, up to +{3}%": "+{1} % de daño por cada {2} créditos recogidos en la partida, hasta +{3} %",
    "Wolf Fang": "Colmillo",
    "House Volkov": "Casa Volkov",
    "+{1}% damage to enemies below half their life": "+{1} % de daño a los enemigos por debajo de media vida",
    "Concordia": "Concordia",
    "House Kaelen": "Casa Kaelen",
    "One hit in twelve leaves the enemy unable to fire": "Uno de cada doce golpes deja al enemigo sin poder disparar",
    "Penumbra": "Penumbra",
    "Ailuran": "Ailuran",
    "+{1}% critical chance after three seconds without being hit": "+{1} % de probabilidad de crítico tras tres segundos sin recibir golpes",
    "Corolla": "Corola",
    "Bloomstrider": "Bloomstrider",
    "One enemy in ten leaves a flower that hurts the others": "Uno de cada diez enemigos deja una flor que hiere a los demás",
    "Aureole": "Aureola",
    "Celestiari": "Celestiari",
    "When its shield breaks, nothing can touch it for {1} seconds": "Cuando se rompe su escudo, nada puede tocarla durante {1} segundos",
    "Refraction": "Refracción",
    "Ethereal": "Ethereal",
    "Every {1} seconds it is not quite there: the next hit goes through it": "Cada {1} segundos no está del todo ahí: el siguiente golpe la atraviesa",
    "Halcyon": "Alción",
    "Human": "Humana",
    "Too stubborn to die: once in each region, a killing blow leaves it with {1} hull": "Demasiado terca para morir: una vez por región, un golpe mortal la deja con {1} de casco",
    "Vise": "Tenaza",
    "Kryllian": "Kryllian",
    "Each hit on the same enemy opens its armor: +{1}% damage, up to +{2}%": "Cada golpe al mismo enemigo le abre el blindaje: +{1} % de daño, hasta +{2} %",
    "Blood Trail": "Rastro",
    "Kryx": "Kryx",
    "Each kill excites it for {1} seconds: up to +{2}% damage": "Cada baja la excita durante {1} segundos: hasta +{2} % de daño",
    "Long Thread": "Urdimbre",
    "Rift Spinner": "Rift Spinner",
    "One hit in fifteen ties the enemy to another two, and lightning runs along the thread": "Uno de cada quince golpes ata al enemigo a otros dos, y los relámpagos corren por el hilo",
    "Vector": "Vector",
    "Synthetic": "Sintética",
    "It learns: +{1}% damage for every {2} enemies destroyed, up to +{3}%": "Aprende: +{1} % de daño por cada {2} enemigos destruidos, hasta +{3} %",
    "Starwake": "Estela",
    "Free Fleet": "Flota Libre",
    "The faster it flies, the harder it hits: up to +{1}%": "Cuanto más rápido vuela, más fuerte pega: hasta +{1} %",
    "Meridiana": "Meridiana",
    "Explorers' Guild": "Gremio de Exploradores",
    "+{1}% damage for each secret found in the run, up to +{2}%": "+{1} % de daño por cada secreto encontrado en la partida, hasta +{2} %",
    "First Light": "Albor",
    "Solara Compact": "Pacto de Solara",
    "Its power charges by itself, little by little": "Su poder se carga solo, poco a poco",
    "True Balance": "Fiel",
    "Stellar Commerce Guild": "Gremio de Comercio Estelar",
    "Each chest it opens also repairs {1} hull": "Cada cofre que abre repara además {1} de casco",
    "Goshawk": "Azor",
    "+{1}% damage for each enemy close by, up to +{2}%": "+{1} % de daño por cada enemigo cercano, hasta +{2} %",
    "Swift": "Vencejo",
    "The first hit on an enemy that is still whole deals {1}% more": "El primer golpe a un enemigo que sigue entero hace un {1} % más",
    "Aeon": "Eón",
    "Nova": "Nova",
    "Clears the screen of bullets and damages everyone.": "Limpia la pantalla de balas y daña a todos.",
    "Broadside": "Andanada",
    "Three seconds of fire in every direction.": "Tres segundos de fuego en todas las direcciones.",
    "Aegis": "Égida",
    "Invulnerable for four seconds. Reflects bullets and rams.": "Invulnerable durante cuatro segundos. Devuelve las balas y embiste.",
    "Phantom Jump": "Salto fantasma",
    "Vanishes for five seconds and deals double damage.": "Desaparece cinco segundos y hace el doble de daño.",
    "Flare": "Llamarada",
    "A ring of fire burns everything and melts bullets.": "Un anillo de fuego lo quema todo y derrite las balas.",
    "A black hole pulls everyone in and bursts.": "Un agujero negro atrae a todos y revienta.",
    "Stasis": "Estasis",
    "Stops time for four and a half seconds. You keep going.": "Para el tiempo cuatro segundos y medio. Tú sigues.",
    "Overload": "Sobrecarga",
    "Four seconds of lightning at anything that comes close.": "Cuatro segundos de relámpagos a todo lo que se acerque.",
    "Ram": "Embestida",
    "A three-second charge through enemies and weak walls, taking no damage.": "Una carga de tres segundos que atraviesa enemigos y paredes débiles sin recibir daño.",
    "Blossom": "Floración",
    "Repairs {1} hull and scatters seeds in every direction.": "Repara {1} de casco y esparce semillas en todas las direcciones.",
    "Horizon": "Horizonte",
    "Six seconds inside a sphere that swallows bullets and pushes everyone away.": "Seis segundos dentro de una esfera que se traga las balas y aparta a todos.",
    "Open Hangars": "Hangares abiertos",
    "Launches four fighters that fight by your side for twelve seconds.": "Lanza cuatro cazas que luchan a tu lado durante doce segundos.",
    "Jamming": "Interferencia",
    "Enemy bullets become yours. Nobody fires for five seconds.": "Las balas enemigas pasan a ser tuyas. Nadie dispara durante cinco segundos.",
    "Blizzard": "Ventisca",
    "Five seconds of cold: everything is slow but you.": "Cinco segundos de frío: todo va lento menos tú.",
    "Wings of Light": "Alas de luz",
    "Five seconds of feathers of light that seek enemies.": "Cinco segundos de plumas de luz que buscan enemigos.",
    "Thousand Cuts": "Mil cortes",
    "Jumps from prey to prey and cuts them down.": "Salta de presa en presa y las corta.",
    "Green Breath": "Aliento verde",
    "Three seconds of a huge beam straight ahead.": "Tres segundos de un rayo enorme hacia delante.",
    "Electromagnet": "Electroimán",
    "Four seconds: enemy bullets turn into experience and every pickup flies to you.": "Cuatro segundos: las balas enemigas se vuelven experiencia y todo lo que se recoge vuela hacia ti.",
    "Lava Flow": "Colada de lava",
    "Six seconds leaving a trail of lava that burns whoever touches it.": "Seis segundos dejando un rastro de lava que quema a quien lo toca.",
    "Swarm": "Enjambre",
    "Releases ten wasps that chase enemies for eight seconds.": "Suelta diez avispas que persiguen enemigos durante ocho segundos.",
    "Abyssal Song": "Canto abisal",
    "Three seconds of waves that push and shatter what is ahead.": "Tres segundos de ondas que empujan y destrozan lo que hay delante.",
    "Three Black Suns": "Tres soles negros",
    "Three black holes circle you and swallow bullets and enemies.": "Tres agujeros negros giran a tu alrededor y se tragan balas y enemigos.",
    "Rail Shot": "Disparo de riel",
    "Three shots that pierce everything, walls included.": "Tres disparos que lo atraviesan todo, paredes incluidas.",
    "Scythes": "Guadañas",
    "Three seconds of huge slashes on both sides.": "Tres segundos de tajos enormes a los dos lados.",
    "Rewind": "Rebobinar",
    "Returns to where you were five seconds ago, with the hull you had. Everyone else stands still.": "Vuelves adonde estabas hace cinco segundos, con el casco que tenías. Los demás se quedan quietos.",
    "Solar Eruption": "Erupción solar",
    "Five seconds of flares that sweep everything nearby.": "Cinco segundos de llamaradas que barren todo lo cercano.",
    "Four seconds of six beams turning around you.": "Cuatro segundos de seis rayos que giran a tu alrededor.",
    "Roots": "Raíces",
    "Five seconds: ties down the enemies around you and drains them.": "Cinco segundos: ata a los enemigos de alrededor y les chupa la vida.",
    "Pincers": "Pinzas",
    "Four seconds: grabs enemies one after another and smashes them in front of you.": "Cuatro segundos: agarra enemigos uno tras otro y los aplasta delante de ti.",
    "Jaws": "Mandíbulas",
    "Bites whatever is ahead. Each prey repairs its hull.": "Muerde lo que tiene delante. Cada presa repara su casco.",
    "Tentacles": "Tentáculos",
    "Five seconds: six tentacles strike and drag the nearest enemies.": "Cinco segundos: seis tentáculos golpean y arrastran a los enemigos más cercanos.",
    "Judgment": "Juicio",
    "Four seconds: columns of light fall on the strongest enemies.": "Cuatro segundos: columnas de luz caen sobre los enemigos más fuertes.",
    "Alignment": "Alineación",
    "Six seconds with five planets in orbit that crush everything.": "Seis segundos con cinco planetas en órbita que lo aplastan todo.",
    "Full Steam": "A todo vapor",
    "A five-second charge, taking no damage, with six cars behind that run enemies over.": "Una carga de cinco segundos, sin recibir daño, con seis vagones detrás que arrollan enemigos.",
    "Thousand Folds": "Mil pliegues",
    "Four seconds: eight blades spin out and back around you.": "Cuatro segundos: ocho cuchillas salen girando y vuelven a tu alrededor.",
    "Dispersion": "Dispersión",
    "Five seconds: splits into eight modules joined by cutting lightning.": "Cinco segundos: se divide en ocho módulos unidos por relámpagos que cortan.",
    "Spectrum": "Espectro",
    "Four seconds: seven beams of color that pierce everything.": "Cuatro segundos: siete rayos de color que lo atraviesan todo.",
    "Depth Charges": "Cargas de profundidad",
    "Five seconds dropping charges above and below.": "Cinco segundos soltando cargas por arriba y por abajo.",
    "String of Pearls": "Collar de perlas",
    "Five seconds of pearls that open in a ring and seek enemies.": "Cinco segundos de perlas que se abren en anillo y buscan enemigos.",
    "Empty the Racks": "Vaciar los lanzadores",
    "Three seconds of torpedoes, one after another.": "Tres segundos de torpedos, uno detrás de otro.",
    "Shatter": "Fractura",
    "Four waves of ice that freeze, and a hail of splinters.": "Cuatro oleadas de hielo que congelan, y una granizada de esquirlas.",
    "Fire at Will": "Fuego a discreción",
    "Four seconds of cannon volleys from both sides.": "Cuatro segundos de andanadas de cañón por los dos costados.",
    "Pollen Season": "Época de polen",
    "Six seconds: clouds of pollen poison the crowds, and the ship heals.": "Seis segundos: nubes de polen envenenan a los grupos, y la nave se cura.",
    "Thunderhead": "Nubarrón",
    "Four seconds of lightning on everyone in sight.": "Cuatro segundos de relámpagos sobre todos los que se ven.",
    "Eruption": "Erupción",
    "Five seconds: craters open under the crowds and hot stone rains.": "Cinco segundos: se abren cráteres bajo los grupos y llueve piedra candente.",
    "Infinity": "Infinito",
    "Five seconds: two suns trace an endless loop around the ship.": "Cinco segundos: dos soles trazan un bucle sin fin alrededor de la nave.",
    "Meteor Shower": "Lluvia de meteoros",
    "Four seconds of falling stars.": "Cuatro segundos de estrellas que caen.",
    "Barrel Roll": "Tonel volado",
    "Three seconds spinning untouched with every gun open.": "Tres segundos girando sin que nada te toque, con todos los cañones abiertos.",
    "Storm of Feathers": "Tormenta de plumas",
    "Four seconds of black feathers that hunt through walls.": "Cuatro segundos de plumas negras que cazan a través de las paredes.",
    "Wrecking Ball": "Bola de demolición",
    "Five seconds swinging a huge iron ball. It breaks weak walls.": "Cinco segundos blandiendo una bola de hierro enorme. Rompe las paredes débiles.",
    "Gale": "Vendaval",
    "Four seconds of wing beats that throw back enemies and erase bullets.": "Cuatro segundos de aletazos que echan atrás a los enemigos y borran las balas.",
    "Long Lance": "Lanza larga",
    "Three seconds of a beam that sweeps up and down through everything.": "Tres segundos de un rayo que barre arriba y abajo a través de todo.",
    "Liftoff": "Despegue",
    "Three seconds at full thrust, untouchable, over a trail of fire. Lands with a bang.": "Tres segundos a pleno empuje, intocable, sobre un rastro de fuego. Aterriza con un estallido.",
    "Triage": "Triaje",
    "Repairs {1} hull, and {2} more each second for five seconds. Stuns whoever comes close.": "Repara {1} de casco, y {2} más por segundo durante cinco segundos. Aturde a quien se acerca.",
    "Golden Flock": "Bandada dorada",
    "Five seconds: eagles of light cross the whole screen.": "Cinco segundos: águilas de luz cruzan la pantalla entera.",
    "Nitro": "Nitro",
    "Four seconds at double speed, untouchable. The images it leaves behind explode.": "Cuatro segundos al doble de velocidad, intocable. Las imágenes que deja atrás explotan.",
    "Bubble Trap": "Trampa de burbujas",
    "Six seconds: enemies float away in bubbles that burst. Touch one to pop it.": "Seis segundos: los enemigos se van flotando en burbujas que estallan. Toca una para reventarla.",
    "Access Denied": "Acceso denegado",
    "Five seconds: it scans what is ahead and brings its gates down on it.": "Cinco segundos: escanea lo que tiene delante y le deja caer sus compuertas encima.",
    "Rockslide": "Desprendimiento",
    "Four seconds of burning rock that bounces off the walls.": "Cuatro segundos de roca ardiente que rebota en las paredes.",
    "Crimson Sweep": "Barrido carmesí",
    "One huge ray that sweeps from the floor to the ceiling.": "Un rayo enorme que barre del suelo al techo.",
    "Hall of Mirrors": "Sala de espejos",
    "Five seconds of light that never leaves the screen.": "Cinco segundos de luz que nunca sale de la pantalla.",
    "Northern Spears": "Lanzas del norte",
    "Four seconds of spears that fall from above and freeze.": "Cuatro segundos de lanzas que caen de arriba y congelan.",
    "Magma Breath": "Aliento de magma",
    "Four seconds of fire that rolls forward and stays burning.": "Cuatro segundos de fuego que avanza rodando y se queda ardiendo.",
    "Feeding Time": "Hora de comer",
    "Five seconds: it opens mouths among the crowds. They drag in, digest, and a little comes back as hull.": "Cinco segundos: abre bocas entre los grupos. Arrastran, digieren, y algo vuelve en forma de casco.",
    "Twelve Strokes": "Doce campanadas",
    "Four seconds: twelve rays, one for each hour of the dial.": "Cuatro segundos: doce rayos, uno por cada hora de la esfera.",
    "Royal Guard": "Guardia real",
    "Five seconds of stings that seek and poison.": "Cinco segundos de aguijones que buscan y envenenan.",
    "Undertow": "Resaca",
    "Four and a half seconds: a current around it that drags in enemies and swallows bullets.": "Cuatro segundos y medio: una corriente a su alrededor que arrastra enemigos y se traga las balas.",
    "Orbital Barrage": "Bombardeo orbital",
    "Four seconds: red rays fall on the thickest crowds.": "Cuatro segundos: rayos rojos caen sobre los grupos más numerosos.",
    "Carpet Bombing": "Bombardeo en alfombra",
    "Four seconds: bombs cross the whole screen, from end to end.": "Cuatro segundos: las bombas cruzan la pantalla de punta a punta.",
    "Abyssal Breath": "Aliento abisal",
    "Three seconds breathing rifts that roll forward and tear what they touch.": "Tres segundos exhalando grietas que avanzan y desgarran lo que tocan.",
    "Stopped Clock": "Reloj parado",
    "Three and a half seconds: whoever is around it stands still, and each tick hurts.": "Tres segundos y medio: quien está a su alrededor se queda quieto, y cada tictac duele.",
    "Cardiac Storm": "Tormenta cardíaca",
    "Five seconds of heartbeats that hurt everyone, erase bullets and repair {1} hull each.": "Cinco segundos de latidos que hieren a todos, borran balas y reparan {1} de casco cada uno.",
    "Nine Spines": "Nueve espinas",
    "The light climbs from its tail to its crown. Then it opens its mouth.": "La luz sube de la cola a la corona. Entonces abre la boca.",
    "Open Archive": "Archivo abierto",
    "Five seconds: pages of light turn around it, cut whoever comes close and swallow bullets.": "Cinco segundos: páginas de luz giran a su alrededor, cortan a quien se acerca y se tragan las balas.",
    "Lockdown": "Cierre de seguridad",
    "Five seconds: its tower aims at four enemies at once and holds them in place.": "Cinco segundos: su torre apunta a cuatro enemigos a la vez y los deja clavados.",
    "Red Gears": "Engranajes rojos",
    "Four and a half seconds: three toothed wheels open in a spiral and saw through everything.": "Cuatro segundos y medio: tres ruedas dentadas se abren en espiral y lo sierran todo.",
    "Coronation": "Coronación",
    "Four seconds: a crown of ten golden rays turns around it.": "Cuatro segundos: una corona de diez rayos dorados gira a su alrededor.",
    "Pearl Market": "Mercado de perlas",
    "Five seconds of pearls that look for a buyer, and never miss one.": "Cinco segundos de perlas que buscan comprador, y nunca fallan.",
    "Red Jaws": "Fauces rojas",
    "Four seconds: jaws of red light snap shut on the thickest crowds.": "Cuatro segundos: mandíbulas de luz roja se cierran sobre los grupos más numerosos.",
    "Ceasefire": "Alto el fuego",
    "Five seconds: nobody around it can fire, and bullets are erased.": "Cinco segundos: nadie a su alrededor puede disparar, y las balas se borran.",
    "Nine Lives": "Nueve vidas",
    "Three seconds untouchable, while its claws open whoever is near.": "Tres segundos intocable, mientras sus garras abren a quien esté cerca.",
    "Full Bloom": "Plena floración",
    "Five seconds of petals that open all around, and each ring repairs {1} hull.": "Cinco segundos de pétalos que se abren alrededor, y cada anillo repara {1} de casco.",
    "Hymn of Dawn": "Himno del alba",
    "Four and a half seconds: two wings of light beat, and throw feathers to both sides.": "Cuatro segundos y medio: dos alas de luz baten y lanzan plumas a los dos lados.",
    "Paths Not Taken": "Caminos no tomados",
    "Five seconds: its echoes fire from where it could have been.": "Cinco segundos: sus ecos disparan desde donde podría haber estado.",
    "Everything We Have": "Todo lo que tenemos",
    "Four seconds: both cannons and both racks, without stopping.": "Cuatro segundos: los dos cañones y los dos lanzadores, sin parar.",
    "Crushing Grip": "Pinza aplastante",
    "Four and a half seconds: two claws of light close ahead, again and again.": "Cuatro segundos y medio: dos garras de luz se cierran delante, una y otra vez.",
    "Pack Hunt": "Caza en manada",
    "Five seconds: three beasts of light go from prey to prey.": "Cinco segundos: tres bestias de luz van de presa en presa.",
    "Great Web": "Gran telaraña",
    "Five seconds: threads run from crowd to crowd. They cut and hold.": "Cinco segundos: los hilos corren de grupo en grupo. Cortan y sujetan.",
    "Convergence": "Convergencia",
    "Three and a half seconds: its two rails join in one ray that burns all that is ahead.": "Tres segundos y medio: sus dos raíles se unen en un rayo que quema todo lo que hay delante.",
    "Golden Wake": "Estela dorada",
    "Four and a half seconds: whatever crosses its trail burns.": "Cuatro segundos y medio: lo que cruza su rastro arde.",
    "Four Winds": "Cuatro vientos",
    "Four seconds: whirlwinds leave towards the four points of the compass.": "Cuatro segundos: salen torbellinos hacia los cuatro puntos cardinales.",
    "Solar Harvest": "Cosecha solar",
    "Four and a half seconds: it gathers the bullets around it and gives them back as light.": "Cuatro segundos y medio: recoge las balas de alrededor y las devuelve hechas luz.",
    "Express Delivery": "Entrega urgente",
    "Four seconds: it drops its cargo on both sides, and the cargo explodes.": "Cuatro segundos: suelta su carga por los dos lados, y la carga explota.",
    "Stoop": "Picado",
    "Four seconds: golden blades dive from above on the thickest crowds.": "Cuatro segundos: hojas doradas caen en picado sobre los grupos más numerosos.",
    "Scissors": "Tijeras",
    "Three and a half seconds: two long blue beams open and close ahead.": "Tres segundos y medio: dos rayos azules largos se abren y se cierran delante.",
    "Quiet Hour": "Hora tranquila",
    "Five seconds: nothing near it moves. When time comes back, it comes back all at once.": "Cinco segundos: nada se mueve cerca. Cuando el tiempo vuelve, vuelve todo de golpe.",
    "Defeat the boss of Threshold Station": "Vence al jefe de la Estación Threshold",
    "Hidden in a room that is on no map": "Escondida en una sala que no está en ningún mapa",
    "Defeat the boss of the Asteroid Belt": "Vence al jefe del Cinturón de Asteroides",
    "Destroy {1} enemies": "Destruye {1} enemigos",
    "Reach the Prosperity": "Llega hasta el Prosperity",
    "Adrift in Threshold Station. Follow its signal and break the wall": "A la deriva en la Estación Threshold. Sigue su señal y rompe la pared",
    "Defeat The Old Shaft": "Vence al Viejo Pozo",
    "Defeat The Nightbloom": "Vence a la Flor Nocturna",
    "Defeat The Ouroboros": "Vence al Uróboros",
    "Complete {1} Escort missions": "Completa {1} misiones de Escolta",
    "Complete {1} Transmission missions": "Completa {1} misiones de Transmisión",
    "Defeat The Glacier Lance": "Vence a la Lanza Glaciar",
    "Complete {1} Rescue missions": "Completa {1} misiones de Rescate",
    "Complete {1} Hunt missions": "Completa {1} misiones de Cacería",
    "Kill the Devourer": "Mata al Devorador",
    "Defeat Scrap Colossus": "Vence al Coloso de Chatarra",
    "Defeat The Crucible": "Vence al Crisol",
    "Defeat The Hive Queen": "Vence a la Reina de la Colmena",
    "Defeat The Gorger": "Vence al Engullidor",
    "Defeat The Oracle": "Vence al Oráculo",
    "Complete {1} Defense missions": "Completa {1} misiones de Defensa",
    "Defeat Precursor Mantis": "Vence a la Mantis Precursora",
    "Complete {1} Unstable Cargo missions": "Completa {1} misiones de Carga inestable",
    "Complete {1} Beacons missions": "Completa {1} misiones de Balizas",
    "Defeat Quartz Sovereign": "Vence al Soberano de Cuarzo",
    "Overgrown in the Orbital Garden. Follow its signal and break the wall": "Cubierta de maleza en el Jardín Orbital. Sigue su señal y rompe la pared",
    "Defeat The Harvester": "Vence al Cosechador",
    "Defeat The Lurker": "Vence al Acechador",
    "Defeat Void Kraken": "Vence al Kraken del Vacío",
    "Defeat The Archivist": "Vence al Archivista",
    "Defeat Celestial Engine": "Vence al Motor Celeste",
    "Defeat The Last Engine": "Vence a la Última Locomotora",
    "Defeat {1} bosses": "Vence a {1} jefes",
    "Complete one mission of each kind": "Completa una misión de cada clase",
    "Install {1} diamond upgrades": "Instala {1} mejoras de diamante",
    "Resting on the Abyssal Reef. Follow its signal and break the wall": "Posada en el Arrecife Abisal. Sigue su señal y rompe la pared",
    "Drifting in the Veil Storm. Follow its signal and break the wall": "A la deriva en la Tormenta del Velo. Sigue su señal y rompe la pared",
    "Frozen in the Crystal Hollow. Follow its signal and break the wall": "Congelada en la Gruta de Cristal. Sigue su señal y rompe la pared",
    "Boarded in the Ship Graveyard. Follow its signal and break the wall": "Abordada en el Cementerio de Naves. Sigue su señal y rompe la pared",
    "Rooted in the Orbital Garden. Follow its signal and break the wall": "Con raíces en el Jardín Orbital. Sigue su señal y rompe la pared",
    "Cooling in the Precursor Forge. Follow its signal and break the wall": "Enfriándose en la Forja Precursora. Sigue su señal y rompe la pared",
    "Enter {1} secret rooms": "Entra en {1} salas secretas",
    "Reach region {1} without dying": "Llega a la región {1} sin morir",
    "Perched in the Eclipse Temple. Follow its signal and break the wall": "Posada en el Templo del Eclipse. Sigue su señal y rompe la pared",
    "Working alone in the Asteroid Belt. Follow its signal and break the wall": "Trabajando sola en el Cinturón de Asteroides. Sigue su señal y rompe la pared",
    "Caught in the Amber Hive. Follow its signal and break the wall": "Atrapada en la Colmena de Ámbar. Sigue su señal y rompe la pared",
    "Reach the Prosperity {1} times": "Llega {1} veces hasta el Prosperity",
    "Launch {1} runs": "Empieza {1} partidas",
    "Repair {1},{2} hull in total": "Repara {1}.{2} de casco en total",
    "Complete {1} missions": "Completa {1} misiones",
    "Enter the old code in the hangar": "Introduce el viejo código en el hangar",
    "Defeat Bastion IX": "Vence a Bastión IX",
    "Defeat Quebranta": "Vence a Quebranta",
    "Defeat Systole": "Vence a Sístole",
    "Defeat Vespera": "Vence a Véspera",
    "Defeat Boreal": "Vence a Boreal",
    "Defeat Caldera": "Vence a Caldera",
    "Defeat Dionaea": "Vence a Dionea",
    "Defeat Meridian": "Vence a Meridiano",
    "Defeat The Wasp Queen": "Vence a la Vespa Real",
    "Defeat The Trench": "Vence a la Fosa",
    "Defeat The Red Admiral": "Vence al Almirante Rojo",
    "Defeat Iron Goliath": "Vence al Goliath de Hierro",
    "Defeat Abyssal Rift Titan": "Vence al Titán Abisal de la Grieta",
    "Defeat Temporal Sentinel": "Vence al Centinela Temporal",
    "Defeat Heart of the Devourer": "Vence al Corazón del Devorador",
    "Defeat The Leviathan": "Vence al Leviatán",
    "Complete {1} Sabotage missions": "Completa {1} misiones de Sabotaje",
    "Reach the Prosperity twice": "Llega dos veces hasta el Prosperity",
    "Gather {1},{2} credits in total": "Reúne {1}.{2} créditos en total",
    "Destroy {1} elites": "Destruye {1} élites",
    "Destroy {1} enemies without a hit reaching the hull": "Destruye {1} enemigos sin que ningún golpe llegue al casco",
    "Complete {1} Harvest missions": "Completa {1} misiones de Cosecha",
    "Defeat {1} bosses without your shield breaking": "Vence a {1} jefes sin que se rompa tu escudo",
    "Complete {1} Rifts missions": "Completa {1} misiones de Grietas",
    "Be shot down {1} times": "Deja que te derriben {1} veces",
    "Evolve {1} weapons in total": "Evoluciona {1} armas en total",
    "Fuse {1} pairs in total": "Fusiona {1} parejas en total",
    "Reach level {1} in one run": "Llega al nivel {1} en una partida",
    "Enter the Slipstream {1} times": "Entra {1} veces en la Corriente",
    "Enter {1} regions in total": "Entra en {1} regiones en total",
    "Last {1} minutes in one run": "Aguanta {1} minutos en una partida",
    "Open {1} chests in total": "Abre {1} cofres en total",
    "Reach one of the three endings of the story": "Llega a uno de los tres finales de la historia",
    "Wave Cannon": "Cañón de ola",
    "One great wave that goes through everything": "Una gran ola que lo atraviesa todo",
    "Crimson Salvo": "Salva carmesí",
    "Five heavy rounds in a fan": "Cinco proyectiles pesados en abanico",
    "Battering Wall": "Muro de choque",
    "A slow wall of light that erases shots": "Un muro lento de luz que borra los disparos",
    "Ghost Step": "Paso fantasma",
    "Two seconds untouchable, and a lance": "Dos segundos intocable, y una lanza",
    "Sunspot": "Mancha solar",
    "A sun that swells until it bursts": "Un sol que se hincha hasta estallar",
    "Abyss Seed": "Semilla del abismo",
    "A dark seed that drags enemies in": "Una semilla oscura que arrastra a los enemigos",
    "Split Spectrum": "Espectro partido",
    "A bolt that breaks into seven": "Un rayo que se rompe en siete",
    "Thunder Row": "Hilera de truenos",
    "Lightning falls ahead, column by column": "Los relámpagos caen delante, columna a columna",
    "Siege Drill": "Taladro de asedio",
    "A drill that grinds through walls and hulls": "Un taladro que muele paredes y cascos",
    "Seed Burst": "Estallido de semillas",
    "Seeds all around, and a little repair": "Semillas por todas partes, y una pequeña reparación",
    "Closed Circle": "Círculo cerrado",
    "A ring that goes out and comes back": "Un anillo que sale y vuelve",
    "Fighter Wing": "Ala de cazas",
    "Six guided fighters leave at once": "Seis cazas guiados salen a la vez",
    "Blackout": "Apagón",
    "Every enemy shot goes dark": "Todos los disparos enemigos se apagan",
    "Glacier Lance": "Lanza glaciar",
    "Three splinters that shatter where they hit": "Tres esquirlas que se rompen donde aciertan",
    "Feather Storm": "Tormenta de alas",
    "Ten feathers of light that seek": "Diez plumas de luz que buscan",
    "Iaido": "Iaido",
    "One cut across the whole screen, at once": "Un corte de lado a lado de la pantalla, al instante",
    "Emerald Torrent": "Torrente esmeralda",
    "A wide beam that burns for a second": "Un rayo ancho que arde durante un segundo",
    "Scrap Shot": "Tiro de chatarra",
    "A handful of hot iron": "Un puñado de hierro al rojo",
    "Lava Bombs": "Bombas de lava",
    "Three bombs that burst in fire": "Tres bombas que estallan en llamas",
    "Wasp Cloud": "Nube de avispas",
    "A cloud of wasps, one after another": "Una nube de avispas, una detrás de otra",
    "Deep Chord": "Acorde profundo",
    "Four waves of sound that grow": "Cuatro ondas de sonido que crecen",
    "Event Horizon": "Horizonte de sucesos",
    "Two black suns that pull and collapse": "Dos soles negros que atraen y se hunden",
    "Hypervelocity Slug": "Bala hiperveloz",
    "The hardest single shot of the fleet": "El disparo más fuerte de toda la flota",
    "Twin Scythes": "Guadañas gemelas",
    "Two blades that open and close": "Dos hojas que se abren y se cierran",
    "Second Hand": "Segundero",
    "The same shot, three times": "El mismo disparo, tres veces",
    "Solar Arc": "Arco solar",
    "Flares from the floor and from the ceiling": "Llamaradas desde el suelo y desde el techo",
    "Triple Prism": "Prisma triple",
    "Three beams side by side": "Tres rayos en paralelo",
    "Root Volley": "Descarga de raíces",
    "Roots that climb from the floor": "Raíces que trepan desde el suelo",
    "Grab and Throw": "Agarrar y lanzar",
    "A heavy claw that comes back": "Una garra pesada que vuelve",
    "Lantern": "Farol",
    "A lure that enemies cannot leave": "Un señuelo del que los enemigos no pueden irse",
    "Ink Jet": "Chorro de tinta",
    "Ink that erases shots, then eight arms": "Tinta que borra disparos, y luego ocho brazos",
    "Falling Verdict": "Veredicto",
    "Three columns fall one by one": "Tres columnas que caen una a una",
    "Planet Fall": "Lluvia de planetas",
    "Five planets in a row": "Cinco planetas en fila",
    "Runaway Boiler": "Caldera desbocada",
    "A charge that hits like a train": "Una carga que golpea como un tren",
    "Paper Cranes": "Grullas de papel",
    "Four folded blades that go and return": "Cuatro hojas plegadas que van y vuelven",
    "Eight as One": "Ocho en uno",
    "Eight bolts that join ahead": "Ocho rayos que se juntan delante",
    "Seven Facets": "Siete facetas",
    "Six rays of every color": "Seis rayos de todos los colores",
    "Depth Charge": "Carga de profundidad",
    "It sinks into the ranks and goes off": "Se hunde entre las filas y estalla",
    "Broken Necklace": "Collar roto",
    "Nine pearls, and the shield comes sooner": "Nueve perlas, y el escudo vuelve antes",
    "Full Payload": "Carga completa",
    "Fourteen missiles": "Catorce misiles",
    "A bow wave that breaks walls and ranks": "Una ola de proa que rompe paredes y filas",
    "Both Sides": "Los dos costados",
    "Volleys ahead and behind": "Andanadas por delante y por detrás",
    "Pollen": "Polen",
    "A slow cloud that eats whatever enters": "Una nube lenta que se come lo que entra",
    "Coil Discharge": "Descarga de bobina",
    "A beam that sweeps up and down": "Un rayo que barre arriba y abajo",
    "Glass Volcano": "Volcán de cristal",
    "Hot stone leaps from the floor": "La piedra candente salta del suelo",
    "Crossed Ribbons": "Cintas cruzadas",
    "Two lights that cross without end": "Dos luces que se cruzan sin fin",
    "Falling Star": "Estrella caída",
    "A star with a tail of sparks": "Una estrella con una cola de chispas",
    "Red Spin": "Giro rojo",
    "A spin with every gun open": "Un giro con todos los cañones abiertos",
    "Murder": "Bandada de cuervos",
    "Six black feathers, one for each prey": "Seis plumas negras, una para cada presa",
    "Demolition Swing": "Golpe de demolición",
    "A ball that crushes all it touches": "Una bola que aplasta todo lo que toca",
    "Wing Gust": "Ráfaga de alas",
    "Wind that throws shots away": "Un viento que aparta los disparos",
    "Needle Ray": "Rayo aguja",
    "A thin beam that reaches the end": "Un rayo fino que llega hasta el final",
    "Second Stage": "Segunda etapa",
    "One huge rocket": "Un solo cohete enorme",
    "Healing Pulse": "Pulso curativo",
    "A mild wave that repairs an eighth of the hull": "Una onda suave que repara un octavo del casco",
    "Sun Talons": "Garras del sol",
    "Five eagles in formation": "Cinco águilas en formación",
    "Afterburner": "Posquemador",
    "Three bolts too fast to see": "Tres rayos tan rápidos que no se ven",
    "Gate Drop": "Caída de compuertas",
    "Two gates of light close ahead": "Dos compuertas de luz se cierran delante",
    "Falling Quarry": "Cantera que cae",
    "Hot boulders that break walls": "Rocas candentes que rompen paredes",
    "Throat Ray": "Rayo de garganta",
    "A wide red ray that sweeps": "Un rayo rojo y ancho que barre",
    "Kaleidoscope": "Caleidoscopio",
    "Light that bounces from wall to wall": "Luz que rebota de pared en pared",
    "Spear Rain": "Lluvia de lanzas",
    "Eight spears of ice from the roof": "Ocho lanzas de hielo desde el techo",
    "Pyroclast": "Piroclasto",
    "Fire that rolls ahead and swells": "Fuego que rueda hacia delante y se hincha",
    "Three Mouths": "Tres bocas",
    "Three bites that drag and return": "Tres mordiscos que arrastran y vuelven",
    "Noon": "Mediodía",
    "A ray at its highest, and the hours around it": "Un rayo en lo más alto, y las horas a su alrededor",
    "Stinger": "Aguijón",
    "One great sting and its court": "Un gran aguijón y su corte",
    "Rising Tide": "Marea creciente",
    "A slow tide that swallows shots": "Una marea lenta que se traga los disparos",
    "Full Broadside": "Andanada completa",
    "Three rows of heavy shells": "Tres hileras de proyectiles pesados",
    "Dreadnought Salvo": "Salva de acorazado",
    "Ten missiles behind a shell": "Diez misiles detrás de un proyectil",
    "Heir of the Deep": "Heredera del abismo",
    "Its spines light up while it charges; the breath crosses the screen": "Sus espinas se encienden mientras carga; el aliento cruza la pantalla",
    "Rift Breath": "Aliento de grieta",
    "Three rifts that tear on their way": "Tres grietas que desgarran a su paso",
    "Lost Second": "Segundo perdido",
    "A wave now, and the same one later": "Una ola ahora, y la misma más tarde",
    "Palpitation": "Palpitación",
    "Two beats that hit everything near": "Dos latidos que golpean todo lo cercano",
    "Loose Leaves": "Hojas sueltas",
    "Pages that spin away and come back": "Páginas que salen girando y vuelven",
    "Two Lances": "Dos lanzas",
    "Two lances that go through everything": "Dos lanzas que lo atraviesan todo",
    "Red Cog": "Rueda roja",
    "A toothed wheel that saws as it goes": "Una rueda dentada que sierra por donde pasa",
    "Sunburst": "Estallido solar",
    "A crown of light, and one ray from its middle": "Una corona de luz, y un rayo desde el centro",
    "Fair Price": "Precio justo",
    "Seven pearls that each find a buyer": "Siete perlas, y cada una encuentra comprador",
    "Fangs": "Colmillos",
    "Two jaws that close on what is ahead": "Dos mandíbulas que se cierran sobre lo que hay delante",
    "Right of Way": "Derecho de paso",
    "A calm wave: no shot gets past it": "Una ola tranquila: no la pasa ningún disparo",
    "Night Claws": "Garras nocturnas",
    "Four quick scratches in the dark": "Cuatro arañazos rápidos en la oscuridad",
    "Petal Fall": "Caída de pétalos",
    "Petals that drift from above, and a little repair": "Pétalos que caen flotando, y una pequeña reparación",
    "Wingbeat": "Aletazo",
    "Two fans of feathers": "Dos abanicos de plumas",
    "Phase Bolt": "Rayo de fase",
    "A bolt, and its echo a moment later": "Un rayo, y su eco un momento después",
    "Old Reliable": "La de siempre",
    "Everything in the racks, straight ahead": "Todo lo que hay en los lanzadores, de frente",
    "Pincer Move": "Ataque en pinza",
    "One claw from the roof and one from the floor": "Una garra desde el techo y otra desde el suelo",
    "Three Marks": "Tres marcas",
    "Three claws that do not lose the scent": "Tres garras que no pierden el rastro",
    "Loose Thread": "Hilo suelto",
    "A long thread of light that sways": "Un hilo largo de luz que ondula",
    "Parallel Lines": "Líneas paralelas",
    "Two rays that never meet": "Dos rayos que nunca se encuentran",
    "Shooting Star": "Estrella fugaz",
    "One star and the sparks of its tail": "Una estrella y las chispas de su cola",
    "Compass Rose": "Rosa de los vientos",
    "Four points that go out and find the way back": "Cuatro puntas que salen y encuentran el camino de vuelta",
    "Daybreak": "Al alba",
    "A low sun that rises over everything": "Un sol bajo que se levanta sobre todo",
    "Special Delivery": "Entrega especial",
    "Three crates of something that explodes": "Tres cajas de algo que explota",
    "Both Barrels": "Los dos cañones",
    "Two shells side by side, and what they carry": "Dos proyectiles en paralelo, y lo que llevan dentro",
    "Crossed Blades": "Hojas cruzadas",
    "Two crescents that cross, go out and come back": "Dos medias lunas que se cruzan, salen y vuelven",
    "Held Breath": "Aliento contenido",
    "Erases every shot, and answers with one great orb": "Borra todos los disparos, y responde con un gran orbe",
    "Bubble Stream": "Chorro de burbujas",
    "Bubbles that float, bounce and burst": "Burbujas que flotan, rebotan y estallan",
    "heavy rounds in a fan": "proyectiles pesados en abanico",
    "extra beams to the sides": "rayos extra a los lados",
    "a second swarm that seeks and explodes": "un segundo enjambre que busca y explota",
    "a wave that opens from the ship": "una ola que se abre desde la nave",
    "a second lightning that jumps further": "un segundo relámpago que salta más lejos",
    "the wingmen fire rounds that seek": "las escoltas disparan balas que buscan",
    "each pearl throws a light that seeks": "cada perla lanza una luz que busca",
    "bombs thrown at the thickest crowds": "bombas sobre los grupos más numerosos",
    "Slows what it hits.": "Frena al acertar.",
    "Silences the guns of what it hits.": "Silencia sus cañones.",
    "Sets what it hits on fire.": "Prende fuego al acertar.",
    "Hits elites and bosses harder.": "Pega más a élites y jefes.",
    "Stuns what it hits.": "Aturde al acertar.",
    "Poisons what it hits.": "Envenena al acertar.",
    "Frost Broadside": "Andanada helada",
    "Solar Salvo": "Salva solar",
    "Solar Broadside": "Andanada solar",
    "Venom Lances": "Lanzas venenosas",
    "Solar Swarm": "Enjambre solar",
    "Veil Wave": "Ola del Velo",
    "Frost Storm": "Tormenta helada",
    "Ember Broadside": "Andanada de ascuas",
    "Veil Volley": "Descarga del Velo",
    "Ember Salvo": "Salva de ascuas",
    "Veil Salvo": "Salva del Velo",
    "Ember Lances": "Lanzas de ascuas",
    "Ember Swarm": "Enjambre de ascuas",
    "Rift Wave": "Ola de grieta",
    "Frost Lances": "Lanzas heladas",
    "Venom Broadside": "Andanada venenosa",
    "Frost Volley": "Descarga helada",
    "Rift Storm": "Tormenta de grieta",
    "Venom Wave": "Ola venenosa",
    "Solar Volley": "Descarga solar",
    "Frost Minefield": "Campo de minas helado",
    "Frost Swarm": "Enjambre helado",
    "Frost Wave": "Ola helada",
    "Rift Lances": "Lanzas de grieta",
    "Venom Salvo": "Salva venenosa",
    "Solar Lances": "Lanzas solares",
    "Venom Volley": "Descarga venenosa",
    "Veil Lances": "Lanzas del Velo",
    "Rift Broadside": "Andanada de grieta",
    "Frost Salvo": "Salva helada",
    "Venom Swarm": "Enjambre venenoso",
    "Ember Wave": "Ola de ascuas",
    // ── Weapons, modules and evolutions ──
    "Common": "Común",
    "Rare": "Rara",
    "Epic": "Épica",
    "Pulse Cannon": "Cañón de pulsos",
    "Fires straight ahead.": "Dispara recto hacia delante.",
    "Laser": "Láser",
    "A beam that pierces everything in line.": "Un rayo que atraviesa todo lo que hay en línea.",
    "Missiles": "Misiles",
    "They seek targets and explode.": "Buscan enemigos y explotan.",
    "Wingmen": "Escoltas",
    "Small ships that follow you and fire.": "Naves pequeñas que te siguen y disparan.",
    "Veil Field": "Campo del Velo",
    "Damages whatever comes close.": "Daña a todo lo que se te acerca.",
    "Pearl": "Perla",
    "Circles you, deals damage and stops bullets.": "Gira a tu alrededor, hace daño y para balas.",
    "Ion Arc": "Arco iónico",
    "Lightning that jumps between enemies.": "Un relámpago que salta de un enemigo a otro.",
    "Turret Fire": "Fuego de torreta",
    "A turret runs round the hull and fires very fast where you are heading.": "Una torreta da la vuelta al casco y dispara muy rápido hacia donde vuelas.",
    "Bouncing Laser": "Láser rebotador",
    "Fires lasers at {1}° angles that bounce off every surface.": "Lanza láseres en ángulos de {1}° que rebotan en cualquier superficie.",
    "Rotary Saw": "Sierra rotatoria",
    "A saw on the bow. It grinds whatever you meet head on.": "Una sierra en la proa. Muele todo lo que pillas de frente.",
    "Halo Drones": "Drones halo",
    "Drones shaped like a ring. Shots that cross them come out stronger.": "Drones con forma de aro. Los disparos que los cruzan salen más fuertes.",
    "Plasma Thrower": "Lanzador de plasma",
    "A short cone of fire. What it touches keeps burning.": "Un cono corto de fuego. Lo que toca sigue ardiendo.",
    "Proximity Mines": "Minas de proximidad",
    "Leaves mines behind the ship.": "Va dejando minas detrás de la nave.",
    "Flak Cannon": "Cañón antiaéreo",
    "A shell that bursts half way into fragments.": "Un proyectil que estalla en fragmentos a mitad de camino.",
    "Venom Darts": "Dardos venenosos",
    "Fast darts that poison. The more of them, the more it hurts.": "Dardos rápidos que envenenan. Cuantos más, más duele.",
    "Quill Burst": "Estallido de púas",
    "Every few seconds, quills fly out in all directions.": "Cada pocos segundos salen púas en todas las direcciones.",
    "Ice Shuriken": "Shuriken de hielo",
    "A star of ice that slows and breaks into splinters.": "Una estrella de hielo que frena y se parte en esquirlas.",
    "Ricochet Rounds": "Balas de rebote",
    "Bullets that bounce off walls and enemies.": "Balas que rebotan en paredes y enemigos.",
    "Rail Driver": "Cañón de riel",
    "A slow, huge shot. It pierces everything, even walls that break.": "Un disparo lento y enorme. Lo atraviesa todo, hasta las paredes que se rompen.",
    "Rift Disc": "Disco de grieta",
    "A disc that goes out, comes back and hits twice.": "Un disco que sale, vuelve y golpea dos veces.",
    "Ember Ring": "Anillo de brasas",
    "A ring of fire grows from the ship and lights up all it touches.": "Un anillo de fuego crece desde la nave y prende todo lo que toca.",
    "Ion Grenades": "Granadas iónicas",
    "Grenades that hop from enemy to enemy and keep them from firing.": "Granadas que saltan de enemigo en enemigo y no les dejan disparar.",
    "Sonic Pulse": "Pulso sónico",
    "A wave that pushes enemies away and wipes out bullets.": "Una onda que empuja a los enemigos y borra las balas.",
    "Corrosive Spit": "Escupitajo corrosivo",
    "Spits acid that stays afloat in pools.": "Escupe ácido que se queda flotando en charcos.",
    "Grav Harpoon": "Arpón gravitatorio",
    "Hooks the largest enemy and drags it against the others.": "Engancha al enemigo más grande y lo arrastra contra los demás.",
    "Splitter Beam": "Rayo divisor",
    "A beam that divides into three when it touches the first enemy.": "Un rayo que se divide en tres al tocar al primer enemigo.",
    "Heavy Torpedo": "Torpedo pesado",
    "Slow and heavy. It bursts with the first thing it touches and takes half the screen with it.": "Lento y pesado. Estalla con lo primero que toca y se lleva media pantalla.",
    "Crescent Blades": "Medias lunas",
    "Two half moons of energy fly out up and down, and cross in front of the ship.": "Dos medias lunas de energía salen hacia arriba y hacia abajo, y se cruzan delante de la nave.",
    "Javelin Rain": "Lluvia de jabalinas",
    "A handful of javelins goes up, turns and dives onto enemies.": "Un puñado de jabalinas sube, se da la vuelta y cae en picado sobre los enemigos.",
    "Capture Net": "Red de captura",
    "Traps a group. The damage one of them takes reaches all of them.": "Atrapa a un grupo. El daño que recibe uno lo reciben todos.",
    "Bone Lance": "Lanza de hueso",
    "A lance that pierces and stays stuck in the air. Whoever touches it is hurt.": "Una lanza que atraviesa y se queda clavada en el aire. Quien la toca sale herido.",
    "Volt Jellyfish": "Medusas de voltaje",
    "Jellyfish drift slowly and shock whatever comes near.": "Medusas que flotan despacio y dan una descarga a lo que se acerca.",
    "Triple Mortar": "Mortero triple",
    "Three shells that fly over walls and look for hidden enemies.": "Tres proyectiles que saltan por encima de las paredes y buscan a los enemigos escondidos.",
    "Gravity Bomb": "Bomba de gravedad",
    "Gathers enemies in one point and implodes.": "Junta a los enemigos en un punto e implosiona.",
    "Nanite Swarm": "Enjambre de nanitos",
    "A cloud of drones that clings to an enemy, and to the next one when it dies.": "Una nube de drones que se pega a un enemigo y, cuando muere, pasa al siguiente.",
    "Cryo Ray": "Criorrayo",
    "A ray that slows until it freezes. Frozen enemies take double damage.": "Un rayo que frena hasta congelar. Los congelados reciben el doble de daño.",
    "Orbital Strike": "Ataque orbital",
    "A column of light falls on the thickest crowd.": "Una columna de luz cae sobre el grupo más numeroso.",
    "Phase Blades": "Hojas de fase",
    "Quick slashes around the ship when something comes near.": "Tajos rápidos alrededor de la nave cuando algo se acerca.",
    "Singularity Cannon": "Cañón de singularidad",
    "A black hole that moves slowly and swallows what it finds.": "Un agujero negro que avanza despacio y se traga lo que encuentra.",
    "Precursor Pylon": "Pilón precursor",
    "Plants an obelisk that fires in all directions.": "Planta un obelisco que dispara en todas las direcciones.",
    "Veil Tear": "Desgarro del Velo",
    "Opens a rift from side to side. Whoever crosses it is hurt.": "Abre una grieta de lado a lado. Quien la cruza sale herido.",
    "Time Lance": "Lanza del tiempo",
    "Stops a strip of the screen. The damage they take there arrives all at once.": "Para una franja de la pantalla. El daño que reciben allí les llega todo de golpe.",
    "Dying Star": "Estrella moribunda",
    "A wave of light fills the screen. The less hull you have, the more it hurts.": "Una ola de luz llena la pantalla. Cuanto menos casco te queda, más duele.",
    "Maw Cannon": "Cañón de fauces",
    "A mouth that swallows enemy bullets and spits them back as one huge shot.": "Una boca que se traga las balas enemigas y las devuelve en un solo disparo enorme.",
    "Crimson Chain": "Cadena carmesí",
    "A chain of energy lashes in a half circle in front of the ship.": "Una cadena de energía da un latigazo en semicírculo delante de la nave.",
    "Acid Wave": "Ola ácida",
    "A wave that moves on and widens. Whoever it crosses loses armor.": "Una ola que avanza y se ensancha. Quien la atraviesa pierde blindaje.",
    "Tidal Vortex": "Remolino",
    "A whirl you leave behind. It traps and grinds whoever chases you.": "Un remolino que dejas atrás. Atrapa y muele a quien te persigue.",
    "Binary Suns": "Soles gemelos",
    "Two suns circle far from the ship and burn everything between them.": "Dos soles giran lejos de la nave y queman todo lo que hay entre ellos.",
    "Stealth Bomber": "Bombardero invisible",
    "An invisible bomber crosses the screen and leaves a row of bombs.": "Un bombardero que no se ve cruza la pantalla y deja una hilera de bombas.",
    "The ship takes more punishment.": "La nave aguanta más castigo.",
    "Armor": "Armadura",
    "Every hit hurts less.": "Cada golpe duele menos.",
    "Shields": "Escudos",
    "A thicker shield: hits wear it down before they reach the hull.": "Un escudo más grueso: los golpes lo gastan antes de llegar al casco.",
    "Engines": "Motores",
    "The ship moves faster.": "La nave se mueve más rápido.",
    "Base Damage": "Daño base",
    "All weapons hit harder.": "Todas las armas pegan más.",
    "Critical": "Crítico",
    "You find the weak spots.": "Encuentras los puntos débiles.",
    "Fire Rate": "Cadencia",
    "All weapons reload sooner.": "Todas las armas recargan antes.",
    "Area": "Área",
    "Bigger beams, blasts and fields.": "Rayos, explosiones y campos más grandes.",
    "Magnet": "Imán",
    "Pulls in experience crystals.": "Atrae los cristales de experiencia.",
    "Luck": "Suerte",
    "Rare upgrades show up more often.": "Las mejoras raras salen más a menudo.",
    "Learning": "Aprendizaje",
    "You level up sooner.": "Subes de nivel antes.",
    "Hope": "Esperanza",
    "Your ship power charges sooner.": "El poder de la nave se carga antes.",
    "Long Burn": "Combustión lenta",
    "What stays in place lasts longer: fire, mines, fields, poison.": "Lo que se queda en el sitio dura más: fuego, minas, campos, veneno.",
    "Extra Barrel": "Cañón extra",
    "More projectiles for the weapons that throw them.": "Más proyectiles para las armas que los lanzan.",
    "Piercing Rounds": "Munición perforante",
    "Shots pierce more enemies.": "Los disparos atraviesan a más enemigos.",
    "Quill Plating": "Coraza de púas",
    "Whoever touches you is hurt and thrown back.": "Quien te toca sale herido y despedido.",
    "Hunter Eye": "Ojo de cazador",
    "More damage to bosses and elites.": "Más daño a jefes y élites.",
    "Coil Accelerator": "Acelerador de bobina",
    "Shots fly faster and reach farther.": "Los disparos vuelan más rápido y llegan más lejos.",
    "Unstable Charge": "Carga volátil",
    "Enemies may explode when they die.": "Los enemigos pueden explotar al morir.",
    "Cryo Coating": "Baño criogénico",
    "Any hit of yours may slow.": "Cualquier golpe tuyo puede frenar.",
    "Crimson Pump": "Bomba carmesí",
    "Each kill may repair some hull.": "Cada baja puede reparar un poco de casco.",
    "Evasion": "Evasión",
    "A chance to dodge a whole hit.": "Una posibilidad de esquivar un golpe entero.",
    "Adrenal Matrix": "Matriz de adrenalina",
    "The less hull you have left, the harder you hit.": "Cuanto menos casco te queda, más fuerte pegas.",
    "Salvage Drone": "Dron de rescate",
    "Enemies drop credits and objects more often.": "Los enemigos sueltan créditos y objetos más a menudo.",
    "Sweep Radar": "Radar de barrido",
    "Uncovers the map from farther away and marks secrets.": "Descubre el mapa desde más lejos y señala los secretos.",
    "Medical Drone": "Dron médico",
    "Repairs the hull little by little.": "Repara el casco poco a poco.",
    "Targeting Relay": "Relé de puntería",
    "The first hit on each enemy is much stronger.": "El primer golpe a cada enemigo es mucho más fuerte.",
    "Flywheel": "Volante de inercia",
    "You gain damage while nothing hits you. One hit resets it.": "Ganas daño mientras nada te golpee. Un golpe lo pone a cero.",
    "Decoy": "Señuelo",
    "Now and then you drop a decoy that enemies go after.": "De vez en cuando sueltas un señuelo y los enemigos van a por él.",
    "Calm Protocol": "Protocolo de calma",
    "Fear rises more slowly.": "El miedo sube más despacio.",
    "Stasis Capsule": "Cápsula de estasis",
    "When you are hit, time stops for a moment.": "Cuando te golpean, el tiempo se para un momento.",
    "Recycler": "Reciclador",
    "A weapon may reload at once when it fires.": "Al disparar, un arma puede recargarse al instante.",
    "Mega Magnet": "Mega imán",
    "Every experience crystal you pick up sends out a pulse that damages enemies.": "Cada cristal de experiencia que recoges suelta un pulso que daña a los enemigos.",
    "Energy Reflector": "Reflector de energía",
    "Absorbs part of every hit and throws it back at the nearest enemy. It chains to others.": "Absorbe parte de cada golpe y se lo devuelve al enemigo más cercano. De ahí salta a otros.",
    "Black Matter": "Materia negra",
    "Critical hits open a burst of dark energy that stays there and keeps exploding.": "Los críticos abren una explosión de energía oscura que se queda en el sitio y sigue estallando.",
    "Advanced Life Support": "Sistemas vitales avanzados",
    "Every experience crystal you pick up repairs the hull.": "Cada cristal de experiencia que recoges repara el casco.",
    "Dynamic Shields": "Escudos dinámicos",
    "The farther you fly without stopping, the faster your shields recharge.": "Cuanto más vuelas sin parar, antes se recargan los escudos.",
    "Cluster Launchers": "Lanzadores de racimo",
    "Your wingmen launch missiles that burst into micro-missiles, and those burst again.": "Las escoltas lanzan misiles que estallan en micromisiles, y esos vuelven a estallar.",
    "Mega Reload": "Mega recarga",
    "Each area attack that hits several enemies adds {1}% fire rate and area for the rest of the run.": "Cada ataque de área que alcanza a varios enemigos suma un {1} % de cadencia y área para el resto de la partida.",
    "Vulcan Storm": "Tormenta Vulcan",
    "The turret speeds up while nothing hits you.": "La torreta se acelera mientras nada te golpee.",
    "Ring of Fire": "Anillo de fuego",
    "Four turrets circle the ship and fire outwards.": "Cuatro torretas rodean la nave y disparan hacia fuera.",
    "Twin Batteries": "Baterías gemelas",
    "Every so many turret rounds, the cannon fires a volley where the turret aims.": "Cada cierto número de balas de la torreta, el cañón lanza una andanada hacia donde ella apunta.",
    "Crossfire": "Fuego cruzado",
    "Wingmen aim where the turret aims. An enemy hit by both takes more damage.": "Las escoltas apuntan adonde apunta la torreta. El enemigo al que dan las dos recibe más daño.",
    "Tesla Lance": "Lanza Tesla",
    "Each enemy the laser pierces throws lightning at those around it.": "Cada enemigo que atraviesa el láser lanza relámpagos a los de alrededor.",
    "Prism Array": "Matriz de prismas",
    "The laser bounces off the pearls: each one sends a beam to the nearest enemy.": "El láser rebota en las perlas: cada una manda un rayo al enemigo más cercano.",
    "The pearls run along the edge of the field and drag small enemies in.": "Las perlas recorren el borde del campo y arrastran dentro a los enemigos pequeños.",
    "EMP Warheads": "Ojivas PEM",
    "Explosions switch enemies off. Bosses only slow down.": "Las explosiones apagan a los enemigos. A los jefes solo los frenan.",
    "Static Storm": "Tormenta estática",
    "The field charges with every hit. Full, it strikes everyone in sight.": "El campo se carga con cada golpe. Cuando se llena, alcanza a todos los que se ven.",
    "Pearl Artillery": "Artillería de perlas",
    "The cannon launches the pearls: they pierce everything and come back.": "El cañón lanza las perlas: lo atraviesan todo y vuelven.",
    "Golden Salvo": "Salva dorada",
    "Some missiles come out golden: five times the damage, and more crystals.": "Algunos misiles salen dorados: cinco veces más daño y más cristales.",
    "Gravity Pearls": "Perlas de gravedad",
    "Pearls catch enemy bullets and throw them back.": "Las perlas atrapan las balas enemigas y las devuelven.",
    "Repair Drones": "Drones de reparación",
    "After a few seconds without a hit, the wingmen repair the hull.": "Tras unos segundos sin recibir golpes, las escoltas reparan el casco.",
    "Last Light": "Última luz",
    "When you use the power of the ship, the laser sweeps the whole screen.": "Al usar el poder de la nave, el láser barre toda la pantalla.",
    "Brushing past a bullet or an enemy makes every hit critical for a moment.": "Rozar una bala o a un enemigo hace críticos todos tus golpes durante un momento.",
    "Phoenix Shield": "Escudo fénix",
    "When a shield charge breaks, a wave of fire comes out.": "Cuando se rompe una carga de escudo, sale una ola de fuego.",
    "Second Chance": "Segunda oportunidad",
    "A deadly hit may leave you with {1} hull. Once a minute at most.": "Un golpe mortal puede dejarte con {1} de casco. Como mucho, una vez por minuto.",
    "Battering Ram": "Ariete",
    "At full speed you run small enemies over without being hurt.": "A toda velocidad arrollas a los enemigos pequeños sin hacerte daño.",
    "Precursor Archive": "Archivo precursor",
    "Sometimes one more upgrade is offered when you level up.": "A veces, al subir de nivel se ofrece una mejora más.",
    "Gravity Well": "Pozo de gravedad",
    "Crystals you have not picked up draw enemies together.": "Los cristales que no has recogido juntan a los enemigos.",
    "Penetration Dron": "Drones perforadores",
    "The drones hunt enemies: they shoot out at them and pierce all they cross.": "Los drones salen a cazar: se lanzan contra los enemigos y atraviesan todo lo que cruzan.",
    "Laser Drones": "Drones láser",
    "The drones discharge lasers in all directions.": "Los drones descargan láseres en todas las direcciones.",
    "At each bounce the laser is copied: one goes on, the other takes the opposite angle.": "En cada rebote el láser se copia: uno sigue y el otro sale en el ángulo contrario.",
    "Chain Reaction": "Reacción en cadena",
    "Each enemy that dies in the torpedo blast becomes another explosion.": "Cada enemigo que muere en la explosión del torpedo se convierte en otra explosión.",
    "Guillotine": "Guillotina",
    "The half moons spin like saws and stay for a moment where they cross.": "Las medias lunas giran como sierras y se quedan un momento donde se cruzan.",
    "Skyfall": "Caída del cielo",
    "Javelins fall from beyond the screen and leave a burning crater.": "Las jabalinas caen desde fuera de la pantalla y dejan un cráter que quema.",
    "Plague": "Plaga",
    "The poison never ends, and passes to enemies nearby.": "El veneno no se acaba nunca y pasa a los enemigos cercanos.",
    "Each grenade switches off a piece of the screen: nobody fires there, and lightning runs free.": "Cada granada apaga un trozo de la pantalla: allí nadie dispara y los relámpagos corren libres.",
    "Trawler": "Arrastre",
    "The net drags its catch behind the ship and sweeps up crystals.": "La red arrastra su captura detrás de la nave y barre los cristales.",
    "Ossuary": "Osario",
    "Each hit you take drives lances into the air around you.": "Cada golpe que recibes clava lanzas en el aire, a tu alrededor.",
    "Hungry Maw": "Fauces hambrientas",
    "The mouth also bites small enemies. Each bite repairs hull.": "La boca también muerde a los enemigos pequeños. Cada bocado repara casco.",
    "Deep Bloom": "Flor abisal",
    "Jellyfish attract enemies. When they fade, two smaller ones are born.": "Las medusas atraen a los enemigos. Al apagarse nacen dos más pequeñas.",
    "Porcupine Protocol": "Protocolo puercoespín",
    "When you are hit all the quills fly out, and come back hurting again.": "Cuando te golpean salen todas las púas de golpe, y vuelven hiriendo otra vez.",
    "Executioner": "Verdugo",
    "The lash is far stronger against whoever has lost half its health.": "El latigazo es mucho más fuerte contra quien ha perdido la mitad de la vida.",
    "Winter's Edge": "Filo del invierno",
    "Frozen enemies become blocks that stop bullets, and break into splinters.": "Los congelados se vuelven bloques que paran balas y se rompen en esquirlas.",
    "Black Tide": "Marea negra",
    "The wave fills the screen from top to bottom and never weakens.": "La ola llena la pantalla de arriba abajo y nunca pierde fuerza.",
    "Wildfire": "Fuego sin control",
    "Each enemy that dies burning lets out its own ring of fire.": "Cada enemigo que muere ardiendo suelta su propio anillo de fuego.",
    "Supernova Pair": "Supernova doble",
    "When you use the power of the ship, the suns crash in front of you.": "Al usar el poder de la nave, los soles chocan delante de ti.",
    "Carpet Raid": "Alfombra de bombas",
    "The radar marks crowds and the bomber goes straight for them.": "El radar marca los grupos y el bombardero va directo a por ellos.",
    "Untouchable": "Intocable",
    "Dodging no longer ends the streak: it feeds it, and leaves an image that explodes.": "Esquivar ya no corta la racha: la alimenta, y deja una imagen que explota.",
    "Second Wind": "Segundo aliento",
    "Below a third of the hull repairs multiply, and you keep the extra damage while you heal.": "Por debajo de un tercio de casco las reparaciones se multiplican, y conservas el daño extra mientras te curas.",
    "Infinite Magazine": "Cargador infinito",
    "Each time a weapon reloads at once, it fires one more projectile for a few seconds.": "Cada vez que un arma se recarga al instante, dispara un proyectil más durante unos segundos.",
    "Collapsing Star": "Estrella en colapso",
    "Dark bursts grow with every hit. At the end they collapse and explode.": "Las explosiones oscuras crecen con cada golpe. Al final se hunden y revientan.",
    "Dark Mirror": "Espejo oscuro",
    "Each hit you take opens dark bursts on whoever is nearest.": "Cada golpe que recibes abre explosiones oscuras en quien esté más cerca.",
    "Dark Harvest": "Cosecha oscura",
    "Enemies killed by dark energy leave crystals that open it again when you take them.": "Los enemigos muertos por la energía oscura dejan cristales que vuelven a abrirla cuando los coges.",
    "Living Reactor": "Reactor viviente",
    "Every so many crystals repairs hull and sends out a pulse that fills the screen.": "Cada cierto número de cristales repara casco y suelta un pulso que llena la pantalla.",
    "Mirror Drive": "Motor espejo",
    "At full speed, the ship throws back the bullets that pass near it.": "A toda velocidad, la nave devuelve las balas que pasan cerca.",
    "Perpetual Engine": "Motor perpetuo",
    "The distance you fly without stopping also speeds up your weapons.": "Lo que vuelas sin parar también acelera tus armas.",
    "Symbiotic Hull": "Casco simbiótico",
    "Part of the damage the reflector absorbs becomes hull.": "Parte del daño que absorbe el reflector se convierte en casco.",
    "Void Cluster": "Racimo del vacío",
    "The last micro-missiles of each cluster leave a dark burst that pulls enemies in and hurts them.": "Los últimos micromisiles de cada racimo dejan una explosión oscura que atrae a los enemigos y los daña.",
    "Endless Salvo": "Salva sin fin",
    "The last branch may launch a whole missile that starts again.": "La última rama puede lanzar un misil entero que vuelve a empezar.",
    "Skarrh Storm": "Tormenta Skarrh",
    "The fan opens until it goes all the way round the ship.": "El abanico se abre hasta dar la vuelta entera a la nave.",
    "Black Sun Lance": "Lanza del sol negro",
    "The beam leaves a dark scar in the air that keeps exploding.": "El rayo deja en el aire una cicatriz oscura que sigue estallando.",
    "Storm Skin": "Piel de tormenta",
    "Each hit you take discharges lightning over the whole screen.": "Cada golpe que recibes descarga relámpagos por toda la pantalla.",
    "Crown of the Veil": "Corona del Velo",
    "Pearls that stop bullets recharge the shield. With a full shield, the crown widens.": "Las perlas que paran balas recargan el escudo. Con el escudo lleno, la corona se ensancha.",
    "Ghost Squadron": "Escuadrón fantasma",
    "The wingmen leave ghosts that repeat your path and fire.": "Las escoltas dejan fantasmas que repiten tu camino y disparan.",
    "Veil Maelstrom": "Vorágine del Velo",
    "The field drags crystals and enemies. Each crystal widens it for a moment.": "El campo arrastra cristales y enemigos. Cada cristal lo ensancha un momento.",
    "Lasers also bounce off each other. Where two cross, another one is born.": "Los láseres también rebotan entre ellos. Donde se cruzan dos nace otro.",
    "Critical Mass": "Masa crítica",
    "Explosions add up: each one inside another makes it bigger.": "Las explosiones se suman: cada una dentro de otra la hace mayor.",
    "Pandemic": "Pandemia",
    "Each enemy that dies poisoned starts a new wave of poison.": "Cada enemigo que muere envenenado empieza una nueva ola de veneno.",
    "Electric Abyss": "Abismo eléctrico",
    "The screen goes dark and lightning hunts in it. Nobody can fire.": "La pantalla se oscurece y los relámpagos cazan en ella. Nadie puede disparar.",
    "Leviathan Heart": "Corazón de leviatán",
    "Each bite raises your maximum hull for the rest of the run.": "Cada bocado sube el casco máximo para el resto de la partida.",
    "Red Carnival": "Carnaval rojo",
    "Chains and blades spin together around the ship. Each kill speeds them up.": "Cadenas y cuchillas giran juntas alrededor de la nave. Cada baja acelera el giro.",
    "Solar Crown": "Corona solar",
    "The suns stay with the ship like a crown. Each ring of fire feeds them.": "Los soles se quedan con la nave como una corona. Cada anillo de fuego los alimenta.",
    "Glacier Tomb": "Tumba glaciar",
    "Lances freeze what they pierce and raise a wall of ice that moves with you.": "Las lanzas congelan lo que atraviesan y levantan un muro de hielo que se mueve contigo.",
    "Ghost Engine": "Motor fantasma",
    "At full speed the ship turns into a ghost: it flies through bullets and enemies, and hurts them.": "A toda velocidad la nave se vuelve un fantasma: atraviesa balas y enemigos, y los hiere al pasar.",
    "Total Eclipse": "Eclipse total",
    "It covers the light: bombs and javelins fall in the shadow all over the screen.": "Tapa la luz: bajo la sombra caen bombas y jabalinas por toda la pantalla.",
    "Devourer Protocol": "Protocolo Devorador",
    "Each kill feeds the ship. Full, it turns into a devourer: it bites, runs over small enemies and heals.": "Cada baja alimenta la nave. Cuando se llena, se vuelve un devorador: muerde, arrolla a los pequeños y se cura.",
    "Eternal Voyage": "Viaje eterno",
    "While you keep moving, crystals recharge the shield. With a full shield, they repair hull.": "Mientras no te pares, los cristales recargan el escudo. Con el escudo lleno, reparan casco.",
    "Light Without End": "Luz sin fin",
    "Lasers no longer fade. Each kill adds another, and those left over gather in a sun ahead of the ship.": "Los láseres ya no se apagan. Cada baja añade otro, y los que sobran se juntan en un sol delante de la nave.",
    "Big Crunch": "Gran implosión",
    "A black hole swallows the screen and spits it out.": "Un agujero negro se traga la pantalla y la escupe.",
    "Extinction": "Extinción",
    "One marked enemy is the origin: if it dies, all of its kind in sight die with it.": "Un enemigo marcado es el origen: si muere, mueren con él todos los de su especie que se ven.",
    "Storm God": "Dios de la tormenta",
    "The ship is the storm: lightning for each enemy in sight, without a pause.": "La nave es la tormenta: un relámpago por cada enemigo a la vista, sin parar.",
    "Living Leviathan": "Leviatán viviente",
    "The ship comes alive: it grows a tail that strikes and devours larger enemies.": "La nave cobra vida: le crece una cola que golpea y devora a los enemigos mayores.",
    "Dance of Knives": "Danza de cuchillos",
    "While nothing touches you, the carnival opens to the edge of the screen.": "Mientras nada te toque, el carnaval se abre hasta el borde de la pantalla.",
    "Dawn": "Amanecer",
    "The sun rises: hits heal you, and everyone in sight burns.": "Sale el sol: los golpes te curan y arden todos los que se ven.",
    "Frozen Horizon": "Horizonte helado",
    "Time freezes in a circle around the ship: bullets and enemies stop as they come in.": "El tiempo se hiela en un círculo alrededor de la nave: balas y enemigos se paran al entrar.",
    "Between Worlds": "Entre mundos",
    "Your reflection flies on the other side of the screen and repeats all you do.": "Tu reflejo vuela al otro lado de la pantalla y repite todo lo que haces.",
    "Armageddon": "Armagedón",
    "Giant cannons come in from the edges of the screen and fire with yours.": "Cañones gigantes entran por los bordes de la pantalla y disparan con los tuyos.",
    "Skarrh Barrage": "Andanada Skarrh",
    "A fan of five piercing shots.": "Un abanico de cinco disparos que atraviesan.",
    "Particle Lance": "Lanza de partículas",
    "A constant beam that never shuts off.": "Un rayo constante que no se apaga nunca.",
    "Nova Swarm": "Enjambre nova",
    "Eight missiles per salvo.": "Ocho misiles por salva.",
    "Red Squadron": "Escuadrón rojo",
    "Four wingmen that aim on their own and pierce.": "Cuatro escoltas que apuntan solas y atraviesan.",
    "Veil Tempest": "Tempestad del Velo",
    "A huge field that also slows.": "Un campo enorme que además frena.",
    "Pearl Crown": "Corona de perlas",
    "Two rings of pearls turning opposite ways.": "Dos anillos de perlas que giran en sentidos opuestos.",
    "Veil Lightning": "Relámpago del Velo",
    "Jumps across fourteen enemies.": "Salta entre catorce enemigos.",
    "Hunter Protocol": "Protocolo cazador",
    "A second turret aims at the most dangerous enemy.": "Una segunda torreta apunta al enemigo más peligroso.",
    "Solar Breath": "Aliento solar",
    "Also fires backwards and leaves flames in the air.": "También dispara hacia atrás y deja llamas en el aire.",
    "Minefield": "Campo de minas",
    "Each mine that blows up sows three more.": "Cada mina que estalla siembra otras tres.",
    "Flak Curtain": "Cortina antiaérea",
    "Each fragment bursts again.": "Cada fragmento vuelve a estallar.",
    "Chaos Rounds": "Balas del caos",
    "They gain {1}% damage with each bounce.": "Ganan un {1} % de daño con cada rebote.",
    "Planet Cracker": "Rompeplanetas",
    "Every critical hit repeats the shot.": "Cada crítico repite el disparo.",
    "Rift Saws": "Sierras de grieta",
    "The discs do not come back: they bounce all over the screen.": "Los discos no vuelven: rebotan por toda la pantalla.",
    "Resonance": "Resonancia",
    "Two waves in a row. The second one stuns.": "Dos ondas seguidas. La segunda aturde.",
    "Living Acid": "Ácido vivo",
    "Every kill inside a pool makes it grow.": "Cada baja dentro de un charco lo hace crecer.",
    "Hooks three and swings them around you.": "Engancha a tres y los hace girar a tu alrededor.",
    "Shattered Light": "Luz astillada",
    "Each branch divides again, up to nine.": "Cada rama vuelve a dividirse, hasta nueve.",
    "Black Well": "Pozo negro",
    "It implodes twice and pulls in crystals.": "Implosiona dos veces y atrae los cristales.",
    "Grey Tide": "Marea gris",
    "The cloud multiplies with every kill.": "La nube se multiplica con cada baja.",
    "Absolute Zero": "Cero absoluto",
    "Frozen enemies burst into splinters.": "Los congelados estallan en esquirlas.",
    "The column crosses the screen from side to side.": "La columna cruza la pantalla de lado a lado.",
    "The slashes appear on any enemy in sight.": "Los tajos aparecen sobre cualquier enemigo a la vista.",
    "Twin Singularity": "Singularidad doble",
    "Two holes that turn around each other.": "Dos agujeros que giran uno alrededor del otro.",
    "Pylon Network": "Red de pilones",
    "Three obelisks joined by beams.": "Tres obeliscos unidos por rayos.",
    "Broken Sky": "Cielo roto",
    "Three rifts at once.": "Tres grietas a la vez.",
    "Stolen Hour": "Hora robada",
    "Stops the whole screen.": "Para la pantalla entera.",
    "Last Star": "Última estrella",
    "It also repairs some hull for each kill.": "Además repara un poco de casco con cada baja.",
    "Damage Amplifier": "Amplificador de daño",
    "Multiplies all your damage.": "Multiplica todo tu daño.",
    "damage": "daño",
    "Repair Amplifier": "Amplificador de reparación",
    "Repairs {1} hull per second and multiplies all your regeneration.": "Repara {1} de casco por segundo y multiplica toda tu regeneración.",
    "hull regeneration": "regeneración de casco",
    "Luck Amplifier": "Amplificador de suerte",
    "Multiplies the chance of rare, epic and diamond upgrades.": "Multiplica la probabilidad de mejoras raras, épicas y de diamante.",
    "rare upgrades": "mejoras raras",
    "Area Amplifier": "Amplificador de área",
    "Multiplies the surface that your attacks cover.": "Multiplica la superficie que cubren tus ataques.",
    "area": "área",
    "Duration Amplifier": "Amplificador de duración",
    "Multiplies how long your fires, fields, traps and states last.": "Multiplica lo que duran tus fuegos, campos, trampas y estados.",
    "duration": "duración",
    "Frequency Amplifier": "Amplificador de frecuencia",
    "Multiplies how often your weapons fire.": "Multiplica la frecuencia con la que disparan tus armas.",
    "fire frequency": "cadencia de disparo",
    "Echo Sounder": "Ecosonda",
    "Marks the secrets that the ship passes near.": "Señala los secretos que hay cerca al pasar.",
    "reach": "alcance",
    "+{1} hull": "+{1} de casco",
    "−{1} damage taken per hit": "−{1} de daño por golpe",
    "+{1} shield cell": "+{1} carga de escudo",
    "Repair": "Reparación",
    "+{1} hull every {2} seconds": "+{1} de casco cada {2} segundos",
    "+{1}% damage": "+{1} % de daño",
    "−{1}% reload time": "−{1} % de recarga",
    "Critical Damage": "Daño crítico",
    "+{1}% critical damage": "+{1} % de daño crítico",
    "+{1}% speed": "+{1} % de velocidad",
    "+{1}% reach": "+{1} % de alcance",
    "+{1}% rare upgrades": "+{1} % de mejoras raras",
    "Reroll": "Otra tirada",
    "One free reroll per run": "Una tirada gratis por partida",
    "Prospecting": "Prospección",
    "Cold Trail": "Rastro frío",
    "+{1} minute per region until the Devourer": "+{1} minuto por región hasta que llegue el Devorador",
    "Second Life": "Segunda vida",
    "Once per run, return with half hull": "Una vez por partida, vuelves con medio casco",
    "Rising Damage": "Daño creciente",
    "+{1}% more damage with every ship level": "+{1} % más de daño con cada nivel de la nave",
    "Rising Speed": "Velocidad creciente",
    "+{1}% more speed with every ship level": "+{1} % más de velocidad con cada nivel de la nave",
    "Rising Resistance": "Resistencia creciente",
    "+{1}% more resistance with every ship level": "+{1} % más de resistencia con cada nivel de la nave",
    "Hardpoints": "Puntos de anclaje",
    "+{1} weapon or module on board": "+{1} arma o módulo a bordo",
    "Spread Shot": "Disparo en abanico",
    "Spread": "Abanico",
    "Focused Shot": "Disparo concentrado",
    "Focused": "Concentrado",
    "Surface Missiles": "Misiles de superficie",
    "Surface": "Superficie",
    "Homing Missiles": "Misiles guiados",
    "Homing": "Guiados",
    "Atomic Missile": "Misil atómico",
    "Atomic": "Atómico",
    "Shield restored": "Escudo repuesto",
    "Hull repaired": "Casco reparado",
    "Option": "Satélite",
    "Barrier": "Barrera",
    "Capacitor": "Condensador",
    "+{1} shot": "+{1} disparo",
    "Pierces one enemy": "Atraviesa a un enemigo",
    "wider": "más ancho",
    "faster reload": "recarga antes",
    "Also fires backwards": "También dispara hacia atrás",
    "+{1} missile": "+{1} misil",
    "bigger blast": "explosión mayor",
    "+{1} wingman": "+{1} escolta",
    "+{1} pearl": "+{1} perla",
    "+{1} jump": "+{1} salto",
    "+{1} jumps": "+{1} saltos",
    "Second barrel": "Segundo cañón",
    "+{1} laser": "+{1} láser",
    "{1} bounces": "{1} rebotes",
    "pierces {1} enemies": "atraviesa a {1} enemigos",
    "pierces everything": "lo atraviesa todo",
    "longer reach": "más alcance",
    "Longer reach": "Más alcance",
    "Slows what it grinds": "Frena lo que muele",
    "Another saw on the stern": "Otra sierra en la popa",
    "stronger boost": "refuerzo mayor",
    "+{1} drone": "+{1} dron",
    "Shots split in two when crossing": "Los disparos se parten en dos al cruzar",
    "burns longer": "arde más tiempo",
    "+{1} mine": "+{1} mina",
    "+{1} fragments": "+{1} fragmentos",
    "+{1} darts": "+{1} dardos",
    "lasts longer": "dura más",
    "stronger poison": "veneno más fuerte",
    "Poison spreads when they die": "El veneno se contagia al morir",
    "+{1} quills": "+{1} púas",
    "Quills pierce": "Las púas atraviesan",
    "+{1} star": "+{1} estrella",
    "+{1} splinters": "+{1} esquirlas",
    "Freezes instead of slowing": "Congela en vez de frenar",
    "+{1} bullet": "+{1} bala",
    "+{1} disc": "+{1} disco",
    "farther": "más lejos",
    "Two rings in a row": "Dos anillos seguidos",
    "+{1} grenade": "+{1} granada",
    "Hops three times": "Salta tres veces",
    "stronger push": "más empuje",
    "+{1} pool": "+{1} charco",
    "+{1} branch": "+{1} rama",
    "Launches two torpedoes": "Lanza dos torpedos",
    "bigger": "más grande",
    "They cross again on the way back": "Vuelven a cruzarse a la vuelta",
    "Four half moons": "Cuatro medias lunas",
    "+{1} javelins": "+{1} jabalinas",
    "They stick and burst": "Se clavan y estallan",
    "shares more damage": "reparte más daño",
    "Traps {1}": "Atrapa a {1}",
    "+{1} lance": "+{1} lanza",
    "Breaks into splinters": "Se rompe en astillas",
    "Lasts longer": "Dura más",
    "+{1} jellyfish": "+{1} medusa",
    "Shocks jump between jellyfish": "Las descargas saltan entre medusas",
    "+{1} shells": "+{1} proyectiles",
    "They leave fire where they land": "Dejan fuego donde caen",
    "stronger pull": "atrae con más fuerza",
    "+{1} drones": "+{1} drones",
    "faster": "más rápido",
    "freezes for longer": "congela más tiempo",
    "freezes sooner": "congela antes",
    "+{1} ray": "+{1} rayo",
    "+{1} column": "+{1} columna",
    "+{1} slash": "+{1} tajo",
    "Holds {1} bullets": "Guarda {1} balas",
    "Holds {1} bullets and pierces": "Guarda {1} balas y atraviesa",
    "The lash goes and comes back": "El latigazo va y vuelve",
    "It goes all the way round": "Da la vuelta entera",
    "less armor": "menos blindaje",
    "Also leaves backwards": "También sale hacia atrás",
    "Leaves pools behind": "Deja charcos a su paso",
    "Two whirls": "Dos remolinos",
    "Bursts when it closes": "Estalla al cerrarse",
    "A beam joins them": "Un rayo une los dos",
    "+{1} bombs": "+{1} bombas",
    "Two bombers": "Dos bombarderos",
    "+{1} shield cells": "+{1} cargas de escudo",
    "recharges faster": "se recarga antes",
    "+{1}% reach. Pulls in the whole screen every {2} s": "+{1} % de alcance. Atrae toda la pantalla cada {2} s",
    "+{1}% Hope": "+{1} % de Esperanza",
    "+{1}% duration": "+{1} % de duración",
    "+{1} projectile": "+{1} proyectil",
    "+{1} projectiles": "+{1} proyectiles",
    "Pierces {1} more": "Atraviesa a {1} más",
    "{1} damage": "{1} de daño",
    "also to those around": "también a los de alrededor",
    "+{1}% to bosses and elites": "+{1} % a jefes y élites",
    "+{1}% shot speed": "+{1} % de velocidad de disparo",
    "{1}% chance": "{1} % de probabilidad",
    "for twice as long": "durante el doble de tiempo",
    "{1}% to recover {2}": "{1} % de recuperar {2}",
    "Up to +{1}% damage": "Hasta +{1} % de daño",
    "+{1}% drops": "+{1} % de botín",
    "Map: +{1}% reach": "Mapa: +{1} % de alcance",
    "marks secrets nearby": "señala los secretos cercanos",
    "marks every secret and chest": "señala todos los secretos y cofres",
    "{1} hull per second": "{1} de casco por segundo",
    "+{1}% first hit": "+{1} % en el primer golpe",
    "Up to +{1}% in {2} s": "Hasta +{1} % en {2} s",
    "Every {1} s": "Cada {1} s",
    "lasts {1} s": "dura {1} s",
    "and blows up at the end": "y explota al acabar",
    "−{1}% fear": "−{1} % de miedo",
    "{1} s": "{1} s",
    "and clears the bullets near you": "y borra las balas cercanas",
    "Pulse: {1} damage": "Pulso: {1} de daño",
    "Absorbs {1}%": "Absorbe un {1} %",
    "hits {1} enemies": "alcanza a {1} enemigos",
    "More hits": "Más golpes",
    "stronger effect": "efecto más fuerte",
    "{1}% stronger effect": "efecto un {1} % más fuerte",
    "{1} damage per blast for {2} s": "{1} de daño por estallido durante {2} s",
    "{1} damage for {2} s": "{1} de daño durante {2} s",
    "{1}% of the hull per crystal": "{1} % del casco por cristal",
    "Up to {1}% faster": "Hasta un {1} % más rápido",
    "bursts {1} times": "estalla {1} veces",
    "much wider": "mucho más ancho",
    "Up to +{1}%": "Hasta +{1} %",
    "Up to twice as fast": "Hasta el doble de rápido",
    "more often": "más a menudo",
    "{1} shots every {2} rounds": "{1} disparos cada {2} balas",
    "more hits": "más golpes",
    "faster wingmen": "escoltas más rápidas",
    "{1} jump": "{1} salto",
    "{1} jumps": "{1} saltos",
    "{1} beams": "{1} rayos",
    "+{1}% field damage": "+{1} % de daño del campo",
    "Bigger": "Más grande",
    "{1} damage every {2} hits": "{1} de daño cada {2} golpes",
    "{1} pearl": "{1} perla",
    "{1} pearls": "{1} perlas",
    "Farther": "Más lejos",
    "{1}% of the missiles": "{1} % de los misiles",
    "{1} bullet per pearl": "{1} bala por perla",
    "{1} bullets per pearl": "{1} balas por perla",
    "{1}% per second after {2} s": "{1} % por segundo tras {2} s",
    "returns {1}% Hope": "devuelve un {1} % de Esperanza",
    "+{1} Hope": "+{1} de Esperanza",
    "larger enemies": "enemigos más grandes",
    "Weak pull": "Atracción débil",
    "Stronger pull": "Atracción mayor",
    "Stronger": "Más fuerte",
    "wider pull": "atrae desde más lejos",
    "Strongest pull": "Atracción máxima",
    "much bigger": "mucho más grande",
    "longer": "más largo",
    "much faster": "mucho más rápido",
    "Copies on the first bounce": "Se copia en el primer rebote",
    "Stronger effect": "Efecto más fuerte",
    "Copies on the first two": "Se copia en los dos primeros",
    "Copies on every bounce": "Se copia en todos los rebotes",
    "Always": "Siempre",
    "and bigger": "y más grande",
    "They stay for {1} s": "Se quedan {1} s",
    "They pull in small enemies": "Atraen a los enemigos pequeños",
    "and finish off those below {1}%": "y rematan a los que bajan del {1} %",
    "{1} javelins": "{1} jabalinas",
    "More often": "Más a menudo",
    "Craters twice as wide": "Cráteres el doble de anchos",
    "almost without a pause": "casi sin parar",
    "Spreads to {1}": "Contagia a {1}",
    "+{1}% poison damage": "+{1} % de daño de veneno",
    "The poisoned take {1}% more from everything": "Los envenenados reciben un {1} % más de todo",
    "and half works on bosses": "y a los jefes, a medias",
    "Drags {1}": "Arrastra a {1}",
    "Slams them against walls": "Los estampa contra las paredes",
    "{1} lances": "{1} lanzas",
    "and they stop bullets": "y paran balas",
    "One bite every {1} s": "Un bocado cada {1} s",
    "Repairs twice as much": "Repara el doble",
    "Every second": "Cada segundo",
    "Bites larger enemies": "Muerde a enemigos más grandes",
    "One generation": "Una generación",
    "Two generations": "Dos generaciones",
    "Three generations": "Tres generaciones",
    "{1} quills": "{1} púas",
    "Damage ×{1}": "Daño ×{1}",
    "and repeats if it kills": "y se repite si mata",
    "Blocks for {1} s": "Bloques durante {1} s",
    "{1} splinters": "{1} esquirlas",
    "{1} splinters that freeze": "{1} esquirlas que congelan",
    "−{1}% armor": "−{1} % de blindaje",
    "It comes back": "Vuelve hacia atrás",
    "Two waves": "Dos olas",
    "Small ring": "Anillo pequeño",
    "Medium ring": "Anillo mediano",
    "Fire speeds up your weapons": "El fuego acelera tus armas",
    "Full ring": "Anillo entero",
    "Medium burst": "Estallido mediano",
    "They are born again sooner": "Vuelven a nacer antes",
    "It fills the screen": "Llena la pantalla",
    "{1} targets": "{1} objetivos",
    "and breaks walls": "y rompe paredes",
    "+{1}% for each dodge": "+{1} % por esquive",
    "Blast twice as big": "Explosión el doble de grande",
    "+{1}%": "+{1} %",
    "without a limit": "sin límite",
    "Repairs ×{1}": "Repara ×{1}",
    "Keeps the damage {1} s": "Conserva el daño {1} s",
    "keeps the damage {1} s": "conserva el daño {1} s",
    "up to +{1}": "hasta +{1}",
    "Up to +{1}": "Hasta +{1}",
    "{1} damage at the end": "{1} de daño al final",
    "grows more": "crece más",
    "twice as wide": "el doble de ancho",
    "{1} burst": "{1} explosión",
    "{1} bursts": "{1} explosiones",
    "Every {1} crystals": "Cada {1} cristales",
    "{1}% hull": "{1} % de casco",
    "{1} bullets per second": "{1} balas por segundo",
    "{1} per second": "{1} por segundo",
    "{1}% of it": "{1} % de lo absorbido",
    "{1}% of them": "{1} % de ellos",
    "{1} shots": "{1} disparos",
    "every {1} s": "cada {1} s",
    "every second": "cada segundo",
    "Crown {1}% wider": "Corona un {1} % más ancha",
    "{1}% wider": "un {1} % más ancha",
    "recharges more": "recarga más",
    "{1} ghost": "{1} fantasma",
    "{1}% damage": "{1} % de daño",
    "{1} ghosts": "{1} fantasmas",
    "Up to {1}% wider": "Hasta un {1} % más ancho",
    "Up to {1} lasers": "Hasta {1} láseres",
    "Adds up to {1}": "Suma hasta {1}",
    "Small waves": "Olas pequeñas",
    "Medium waves": "Olas medianas",
    "Poison builds twice as fast": "El veneno sube el doble de rápido",
    "Full waves": "Olas enteras",
    "{1} s every {2}": "{1} s cada {2}",
    "+{1} for each bite": "+{1} por bocado",
    "Wider": "Más ancho",
    "They grow up to {1}%": "Crecen hasta un {1} %",
    "Up to {1}%": "Hasta un {1} %",
    "They burn bullets": "Queman balas",
    "Up to twice as big": "Hasta el doble de grandes",
    "Wall for {1} s": "Muro durante {1} s",
    "It hurts on contact": "Hiere al tocarlo",
    "It stays while nothing hits you": "Se queda mientras nada te golpee",
    "{1} kills": "{1} bajas",
    "{1} hull per crystal": "{1} de casco por cristal",
    "{1} lasers": "{1} láseres",
    "bigger sun": "sol más grande",
    "Also hurts the rest": "También hiere a los demás",
    "Two kinds at once": "Dos especies a la vez",
    "They jump again": "Vuelven a saltar",
    "Short tail": "Cola corta",
    "Long tail": "Cola larga",
    "Devours wounded elites": "Devora élites heridos",
    "Two tails": "Dos colas",
    "Opens in {1} s": "Se abre en {1} s",
    "and a hit closes only half of it": "y un golpe solo lo cierra a medias",
    "Small circle": "Círculo pequeño",
    "Stopped enemies take {1}% more": "Los parados reciben un {1} % más",
    "They burst when they leave": "Revientan al salir",
    "Reflection with {1}% damage": "Reflejo con un {1} % de daño",
    "Takes a deadly hit for you every {1} s": "Recibe por ti un golpe mortal cada {1} s",
    "One cannon": "Un cañón",
    "Two cannons": "Dos cañones",
    "Three cannons": "Tres cañones",
    "Four cannons": "Cuatro cañones",
    // ── Regions, missions and events ──
    "Threshold Station": "Estación Threshold",
    "The locks are rigged with lasers. Pass when they go dark.": "Las esclusas llevan láseres. Pasa cuando se apaguen.",
    "Asteroid Belt": "Cinturón de Asteroides",
    "A rock canyon splits the belt in two.": "Un cañón de roca parte el cinturón en dos.",
    "Inside the Star-Eater": "Dentro del Star-Eater",
    "The walls breathe. The acid rises in bursts.": "Las paredes respiran. El ácido sube a golpes.",
    "Veil Storm": "Tormenta del Velo",
    "The crystal discharges. Something huge moves inside.": "El cristal descarga. Algo enorme se mueve dentro.",
    "Ship Graveyard": "Cementerio de Naves",
    "Hundreds of hulls, and something that builds with them.": "Cientos de cascos, y algo que construye con ellos.",
    "Crystal Hollow": "Gruta de Cristal",
    "The crystal hears you. It answers with light.": "El cristal te oye. Contesta con luz.",
    "Precursor Forge": "Forja Precursora",
    "The machines never stopped. They have orders about you.": "Las máquinas nunca pararon. Tienen órdenes sobre ti.",
    "The Maw": "Las Fauces",
    "It ate a whole world once. You are inside what is left.": "Una vez se comió un mundo entero. Estás dentro de lo que queda.",
    "Precursor Vault": "Bóveda Precursora",
    "It is on no chart. Its keepers are asleep.": "No sale en ninguna carta. Sus guardianes duermen.",
    "The Frozen Hour": "La Hora Helada",
    "Everything here has already happened. Take what was left.": "Aquí todo ha pasado ya. Coge lo que quedó.",
    "The Shed Skin": "La Muda",
    "Something huge grew here, and left. It will be back.": "Algo enorme creció aquí, y se fue. Volverá.",
    "Orbital Garden": "Jardín Orbital",
    "Nobody has pruned it in four hundred years. It has grown teeth.": "Nadie lo ha podado en cuatrocientos años. Le han salido dientes.",
    "Amber Hive": "Colmena de Ámbar",
    "Every cell holds a sleeper. You are making noise.": "En cada celda hay alguien dormido. Estás haciendo ruido.",
    "Abyssal Reef": "Arrecife Abisal",
    "A sea with no planet around it. Something keeps the lights on.": "Un mar sin planeta alrededor. Algo mantiene las luces encendidas.",
    "Eclipse Temple": "Templo del Eclipse",
    "They worshipped a sun that is no longer there. It still answers.": "Adoraban a un sol que ya no está. Todavía contesta.",
    "Data Vault": "Bóveda de Datos",
    "Everything they knew is stored here. You are being indexed.": "Todo lo que sabían está guardado aquí. Te están indexando.",
    "The Slipstream": "La Corriente",
    "The current carries you. Your arsenal sleeps: build another one with badges.": "La corriente te lleva. Tu arsenal duerme: monta otro con insignias.",
    "The Long Throat": "La Garganta Larga",
    "It has been holding its breath.": "Lleva mucho tiempo conteniendo el aliento.",
    "Drowned Docks": "Muelles Hundidos",
    "A shipyard that kept growing after its builders died.": "Un astillero que siguió creciendo cuando murieron quienes lo construyeron.",
    "The Undermine": "La Socavadura",
    "Somebody dug here for too long. The digging goes on.": "Alguien cavó aquí demasiado tiempo. Se sigue cavando.",
    "The Gullet": "El Gaznate",
    "Everything here is alive, and all of it is hungry.": "Aquí todo está vivo, y todo tiene hambre.",
    "The Hollow Choir": "El Coro Hueco",
    "The stones remember a song. Do not listen.": "Las piedras recuerdan una canción. No la escuches.",
    "Glacier Throat": "Falla Glacial",
    "It is not the cold that moves the ice.": "No es el frío lo que mueve el hielo.",
    "Solar Forge": "Forja Solar",
    "The star is awake. Fly through its flares, or under them.": "La estrella está despierta. Vuela entre sus llamaradas, o por debajo.",
    "The Overgrowth": "La Maleza",
    "Nobody has pruned it in a thousand years.": "Nadie la ha podado en mil años.",
    "The Eclipse Way": "La Vía del Eclipse",
    "They built it to keep the sun inside.": "La construyeron para que el sol no saliera.",
    "Amber Combs": "Panales de Ámbar",
    "They have heard you. All of them.": "Te han oído. Todas.",
    "Cold Storage": "Archivo Criogénico",
    "Every light here is somebody it has already read.": "Cada luz de aquí es alguien a quien ya ha leído.",
    "Hydros Prime": "Hydros Prime",
    "The coral opens as you pass. It is not for you.": "El coral se abre a tu paso. No es por ti.",
    "Abyssal Trench": "Fosa Abisal",
    "There is one light down here, and it is moving.": "Aquí abajo solo hay una luz, y se está moviendo.",
    "Red Wake": "Estela Roja",
    "The crew left. The engines did not.": "La tripulación se fue. Los motores, no.",
    "The Craw": "El Buche",
    "What the Gullet swallows waits here to be sorted.": "Lo que traga el Gaznate espera aquí a que lo clasifiquen.",
    "The Zenith": "El Cénit",
    "The trains run on time. They will not wait for you.": "Los trenes son puntuales. No te van a esperar.",
    "The Under-Gullet": "Bajo el Gaznate",
    "What gets this far is not chewed any more.": "Lo que llega hasta aquí ya no se mastica.",
    "Normal": "Normal",
    "Walls only push you back.": "Las paredes solo te empujan.",
    "Hard": "Difícil",
    "Walls hurt. Enemies hit {1}% harder and hold {2}% more. The threat rises {3}% faster.": "Las paredes hacen daño. Los enemigos pegan un {1} % más y aguantan un {2} % más. La amenaza sube un {3} % más rápido.",
    "Extreme": "Extremo",
    "Walls hurt. Enemies hit twice as hard and hold more than twice as much. The threat rises twice as fast.": "Las paredes hacen daño. Los enemigos pegan el doble y aguantan más del doble. La amenaza sube el doble de rápido.",
    "Beacons": "Balizas",
    "Activate {1} beacons.": "Activa {1} balizas.",
    "Sabotage": "Sabotaje",
    "Destroy {1} generators.": "Destruye {1} generadores.",
    "Generators": "Generadores",
    "Rescue": "Rescate",
    "Pick up {1} pods and take them to the shuttle. If you are hit, you drop one.": "Recoge {1} cápsulas y llévalas a la lanzadera. Si te dan, sueltas una.",
    "Rescued": "Rescatados",
    "Transmission": "Transmisión",
    "Stay inside the circle of {1} antennas until they finish.": "Quédate dentro del círculo de {1} antenas hasta que terminen.",
    "Antennas": "Antenas",
    "Hunt": "Cacería",
    "Take down {1} enemy aces. Each one carries a chest.": "Derriba a {1} ases enemigos. Cada uno lleva un cofre.",
    "Aces": "Ases",
    "Escort": "Escolta",
    "Stay with the freighter until the gate. It will not move without you.": "Acompaña al carguero hasta el portal. Sin ti no avanza.",
    "Legs": "Tramos",
    "Defense": "Defensa",
    "Defend {1} repeaters. Hold next to each one until it charges.": "Defiende {1} repetidores. Aguanta junto a cada uno hasta que se cargue.",
    "Repeaters": "Repetidores",
    "Harvest": "Cosecha",
    "Destroy enemies inside the circle of {1} probes.": "Destruye enemigos dentro del círculo de {1} sondas.",
    "Probes": "Sondas",
    "Interception": "Intercepción",
    "Take down {1} couriers. They run as soon as they see you.": "Derriba a {1} mensajeros. Huyen en cuanto te ven.",
    "Couriers": "Mensajeros",
    "Unstable Cargo": "Carga inestable",
    "Take {1} charges to the shuttle, one at a time, before they blow.": "Lleva {1} cargas a la lanzadera, de una en una, antes de que estallen.",
    "Charges": "Cargas",
    "Rifts": "Grietas",
    "Close {1} Veil rifts. They only take damage while open.": "Cierra {1} grietas del Velo. Solo reciben daño mientras están abiertas.",
    "Encircled": "Cerco",
    "Orbital Fire": "Fuego orbital",
    "Gastric Juices": "Jugos gástricos",
    "Ion Storm": "Tormenta iónica",
    "Convoy": "Convoy",
    "Reinforcements": "Refuerzos",
    "Rival Ace": "As rival",
    "Supply Drop": "Suministros",
    "Crystal Tide": "Marea de cristal",
    "The Harvester": "El Cosechador",
    "The Gorger": "El Engullidor",
    "The Hive Queen": "La Reina de la Colmena",
    "The Lurker": "El Acechador",
    "The Leviathan": "El Leviatán",
    "The Crucible": "El Crisol",
    "The Old Shaft": "El Viejo Pozo",
    "The Oracle": "El Oráculo",
    "The Glacier Lance": "La Lanza Glaciar",
    "The Nightbloom": "La Flor Nocturna",
    "The Ouroboros": "El Uróboros",
    "The Archivist": "El Archivista",
    "The Last Engine": "La Última Locomotora",
    "The Wasp Queen": "La Vespa Real",
    "The Red Admiral": "El Almirante Rojo",
    "Precursor Mantis": "Mantis Precursora",
    "Scrap Colossus": "Coloso de Chatarra",
    "Void Kraken": "Kraken del Vacío",
    "Abyssal Rift Titan": "Titán Abisal de la Grieta",
    "Quartz Sovereign": "Soberano de Cuarzo",
    "Celestial Engine": "Motor Celeste",
    // ── What the pilot and the diaries say ──
    "This is not the ship you were looking for. It will do.": "Esta no es la nave que buscabas. Servirá.",
    "The ship you seek is not in this galaxy. This one is.": "La nave que buscas no está en esta galaxia. Esta sí.",
    "Engine still warm. Nobody aboard.": "El motor aún está caliente. Nadie a bordo.",
    "It has been waiting longer than you have been alive.": "Lleva esperando más tiempo del que tú llevas vivo.",
    "Somebody left the keys in. Nobody left the crew.": "Alguien se dejó las llaves puestas. A la tripulación no la dejó nadie.",
    "Wrong ship. Right time.": "Nave equivocada. Momento justo.",
    "Its log ends with your name.": "Su diario termina con tu nombre.",
    "Law of the Veil: whoever finds it, flies it.": "Ley del Velo: quien la encuentra, la pilota.",
    "You came for the Prosperity. This came for you.": "Tú venías a por el Prosperity. Esta venía a por ti.",
    "The ship you seek is not in this galaxy.": "La nave que buscas no está en esta galaxia.",
    "Sorry, pilot. Your ship is in another galaxy.": "Lo siento, piloto. Tu nave está en otra galaxia.",
    "You already took the good one.": "La buena ya te la llevaste.",
    "This one will never fly again. Its cores will.": "Esta no volverá a volar. Sus núcleos, sí.",
    "Not this one. Not here. Keep looking.": "Esta no. Aquí no. Sigue buscando.",
    "Log of the Prosperity, day 1. We brought an artifact aboard. It is not in any catalog.": "Diario del Prosperity, día 1. Hemos subido a bordo un artefacto. No sale en ningún catálogo.",
    "Log of the Prosperity, day 1. Lisa Park says she already fixed this same engine today.": "Diario del Prosperity, día 1. Lisa Park dice que ya ha reparado hoy este mismo motor.",
    "Log of the Prosperity, day 1. The clocks read the same time as yesterday. As always.": "Diario del Prosperity, día 1. Los relojes marcan la misma hora que ayer. Que siempre.",
    "Log of the Prosperity, day 1. If anyone reads this: do not rescue us twice.": "Diario del Prosperity, día 1. Si alguien lee esto: no nos rescatéis dos veces.",
    "Log of the Prosperity, day 1. We passed a graveyard of ships. One of them has our name.": "Diario del Prosperity, día 1. Hemos pasado por un cementerio de naves. Una lleva nuestro nombre.",
    "Log of the Prosperity, day 1. The crystal hums at night. The cook hums along and does not notice.": "Diario del Prosperity, día 1. El cristal tararea por las noches. El cocinero tararea con él y no se da cuenta.",
    "Log of the Prosperity, day 1. A machine asked for our orders. We gave it the ones it gave us yesterday.": "Diario del Prosperity, día 1. Una máquina nos ha pedido las órdenes. Le hemos dado las que nos dio ella ayer.",
    "Log of the Prosperity, day 1. Something follows us. It is always fifteen minutes behind.": "Diario del Prosperity, día 1. Algo nos sigue. Siempre va quince minutos por detrás.",
    // ── Who speaks in the story ──
    "Kai": "Kai",
    "Juno": "Juno",
    "Fourteen": "Fourteen",
    "Hask": "Hask",
    "Tikka": "Tikka",
    "Ivo": "Ivo",
    "Seventh Thread": "Séptimo Hilo",
    "Captain Okoro": "Capitana Okoro",
    "Unknown Contact": "Contacto desconocido",
    "Commander Corvane": "Comandante Corvane",
    "Station": "Estación",
    "Beacon": "Baliza",
    "Lamp": "Lámpara",
    "One": "Uno",
    "One Box": "Una casilla",
    "Two": "Dos",
    "Dead Reckoning": "A estima",
    // ── The story ──
    "Picked up": "",
    "Let it ring": "",
    "Said nothing": "",
    "Who signs": "",
    "A call from Hask": "",
    "Two calls for help": "",
    "Shuttle Nine": "",
    "The repeater": "",
    "Neither": "",
    "Two portals": "",
    "The light": "",
    "Broke it": "",
    "Left it on": "",
    "Corvane asks how": "",
    "The truth": "",
    "A lie": "",
    "An open line": "",
    "Good evening, hull. Ooh, look at you. Turn around for me. Slowly.": "", // lost · kryllian · flirtation
    "…Me?": "", // lost · hero · embarrassment
    "…What? Nothing. Mind the lamp.": "", // lost · kryllian · embarrassment
    "{K}? Are we dead?": "", // lost · heroine · fear
    "You are between one 14:27 and the next. It is quiet. I get a lot done.": "", // lost · kryllian · boredom
    "Who are you?": "", // lost · heroine · neutral
    "Asleep, I think.": "", // lost · kryllian · embarrassment
    "When the clock goes back, everything I fix comes undone. Gate metal doesn't. Show me your tokens.": "", // lost · kryllian · neutral
    "And what does it cost?": "", // lost · hero · complicity
    "All of them.": "", // lost · kryllian · complicity
    "You came back, hull. Did you miss my hands, eh? Of course you did.": "", // lost · kryllian · flirtation
    "We've been here before?": "", // lost · heroine · surprise
    "You never remember. She does.": "", // lost · kryllian · boredom
    "The ship remembers?": "", // lost · hero · surprise
    "Everywhere I put the good metal.": "", // lost · kryllian · flirtation
    "Who flew this? No. Don't raise your hands. Both of you.": "", // lost · kryllian · fury
    "There was a wall.": "", // lost · hero · embarrassment
    "There is always a wall.": "", // lost · kryllian · boredom
    "Shh, hull. They are leaving soon.": "", // lost · kryllian · flirtation
    "We can hear you.": "", // lost · heroine · surprise
    "So. This wall. Was it thick?": "", // lost · kryllian · embarrassment
    "Nice place. Is that a bed?": "", // lost · hero · laughter
    "It is a workbench.": "", // lost · kryllian · boredom
    "It has a pillow.": "", // lost · hero · complicity
    "That is for the drill.": "", // lost · kryllian · embarrassment
    "The drill has a pillow?": "", // lost · heroine · surprise
    "…Screws. Let us talk about screws.": "", // lost · kryllian · embarrassment
    "Easy, engine. I know. This time I will not stop before you do.": "", // lost · kryllian · flirtation
    "Should we come back later?": "", // lost · hero · laughter
    "…I stopped once. It was doing so well.": "", // lost · kryllian · sadness
    "Who was?": "", // lost · heroine · neutral
    "Nobody. Hold the light.": "", // lost · kryllian · neutral
    "You are not broken.": "", // across · kryllian · surprise
    "First time today.": "", // across · hero · laughter
    "You are crossing. With the gates shut.": "", // across · kryllian · fear
    "Is that bad?": "", // across · heroine · fear
    "Give me your tokens. And don't brake.": "", // across · kryllian · neutral
    "New scratches, hull? Somebody has been rough with you, eh? Poor thing.": "", // across · kryllian · flirtation
    "Several somebodies.": "", // across · hero · embarrassment
    "They are in order. You have come further.": "", // across · kryllian · complicity
    "14:27. Everything I fixed is broken again.": "", // lost · kryllian · sadness
    "Sorry.": "", // lost · hero · embarrassment
    "Not this weld. This one held.": "", // lost · kryllian · surprise
    "What did you use?": "", // lost · heroine · neutral
    "Gate metal. …I don't remember doing this one.": "", // lost · kryllian · surprise
    "It's crooked. It's yours.": "", // lost · hero · complicity
    "Bring me more tokens.": "", // lost · kryllian · embarrassment
    "Gate metal would hold. It doesn't care what time it is.": "", // lost · kryllian · neutral
    "We have tokens.": "", // lost · heroine · neutral
    "Then I have a hammer.": "", // lost · kryllian · complicity
    "14:27. And I had just got you so warm.": "", // lost · kryllian · flirtation
    "We missed you too.": "", // lost · hero · complicity
    "The soup. I was talking about the soup.": "", // lost · kryllian · embarrassment
    "Eat first. Then hammer.": "", // lost · kryx · neutral
    "There is soup in my toolbox.": "", // lost · kryllian · boredom
    "It is a good box.": "", // lost · kryx · complicity
    "Open wide. Wider. …Ooh, there you are.": "", // lost · kryllian · flirtation
    "Not in front of the soup.": "", // lost · kryx · fury
    "In front of what? …Is that onion?": "", // lost · kryllian · embarrassment
    "You know it is onion.": "", // lost · kryx · boredom
    "What was the last thing you heard?": "", // lost · kryllian · neutral
    "The alarm.": "", // lost · heroine · neutral
    "Good. Not the brakes.": "", // lost · kryllian · sadness
    "I have filled in the form. Cause of damage: the captain.": "", // lost · synthetic · neutral
    "I like your forms.": "", // lost · kryllian · complicity
    "I was a machine until today. You said good morning to the pump. Not to me.": "", // lost · synthetic · neutral
    "Nobody had introduced us.": "", // lost · kryllian · embarrassment
    "…Good morning.": "", // lost · synthetic · embarrassment
    "Good morning.": "", // lost · kryllian · embarrassment
    "She will hold. I would like her to do more than hold.": "", // across · kryllian · flirtation
    "Is that a compliment?": "", // across · hero · complicity
    "It is a measurement.": "", // across · kryllian · embarrassment
    "You have been in there with the engine for two hours.": "", // across · heroine · neutral
    "Eleven. There are eleven kinds of knot.": "", // across · kryllian · embarrassment
    "Nobody asked about knots.": "", // across · hero · laughter
    "People never do.": "", // across · kryllian · neutral
    "Breathe in, hull. …Ooh. Look how well it fits you, eh? Turn around. Again.": "", // plate · flirtation
    "Thicker here. Nobody will see it. You will feel it.": "", // plate · neutral
    "Two millimeters more. That is a lot.": "", // plate · complicity
    "Ooh. Do that again. …Did you hear that? That noise was for me.": "", // gun · flirtation
    "You like that, trigger, eh? Easy. Easy. Let it come to you.": "", // gun · kryllian · flirtation
    "Excuse me?": "", // gun · heroine · surprise
    "Caliber. I said caliber.": "", // gun · kryllian · embarrassment
    "The barrel was lying about its size.": "", // gun · boredom
    "Who wants to go faster, eh? You do. Yes, you do.": "", // engine · kryllian · flirtation
    "Who are you talking to?": "", // engine · hero · laughter
    "Nobody. Nice weather.": "", // engine · kryllian · embarrassment
    "We're in space.": "", // engine · hero · surprise
    "I put oil where nobody ever puts oil. Listen to her. Ooh, she is singing.": "", // engine · flirtation
    "Don't thank me. Don't brake.": "", // engine · fear
    "So clever now, eh? Say something smart to me. …Ooh. Naughty computer.": "", // mind · flirtation
    "It won't make you lucky. It will make you early.": "", // mind · neutral
    "I have taught her to listen. Yes, engine. You.": "", // mind · complicity
    "Ooh, you like your {W}, eh? What a sexy noise when I plug you in. Yes, yes. I can tell.": "", // arm · flirtation
    "Hold still, hull. It goes in with one click. …Oh, what a click.": "", // arm · kryllian · flirtation
    "We can wait outside.": "", // arm · hero · embarrassment
    "Outside of what? …Have you eaten?": "", // arm · kryllian · embarrassment
    "There was a manual. I needed the paper.": "", // arm · embarrassment
    "Look at you with your {W}. Who is dangerous now, eh? You are. Yes, you are.": "", // arm · flirtation
    "That is not enough metal.": "", // boredom
    "Count them again. I did.": "", // neutral
    "Don't cry, engine. They will be back with more. They always come back to you.": "", // flirtation
    "No answer. I will write \"the captain\".": "", // synthetic · neutral
    "Ha! That's me.": "", // hero · laughter
    "That is nobody, {K}.": "", // heroine · boredom
    "Threshold Station, Dock Nine. State the name of the captain.": "", // dock · synthetic · neutral
    "{K} Marrow.": "", // dock · hero · complicity
    "{J} Marrow.": "", // dock · heroine · boredom
    "The form has one box.": "", // dock · synthetic · neutral
    "Then write small.": "", // dock · heroine · neutral
    "One box, one captain.": "", // dock · synthetic · neutral
    "What's it for, anyway?": "", // dock · hero · neutral
    "To know who answers if something happens.": "", // dock · synthetic · neutral
    "Then put {K} Marrow.": "", // dock · hero · neutral
    "Then put {J} Marrow.": "", // dock · heroine · neutral
    "{J} Marrow. Captain.": "", // dock · answer
    "Every time.": "", // dock · hero · sadness
    "I'll let you honk the horn.": "", // dock · heroine · complicity
    "Put his name. He's practiced the signature since he was nine.": "", // dock · answer
    "…Really?": "", // dock · hero · surprise
    "Sign before I change my mind.": "", // dock · heroine · boredom
    "The captain has drawn a ship inside the box.": "", // dock · synthetic · neutral
    "It's part of the signature.": "", // dock · hero · embarrassment
    "{K} Marrow. Captain. I own the jacket.": "", // dock · answer
    "You own a jacket.": "", // dock · heroine · boredom
    "It has stripes.": "", // dock · hero · complicity
    "I sewed them on.": "", // dock · heroine · boredom
    "Put her name. She'd only correct mine.": "", // dock · answer
    "…Thank you.": "", // dock · heroine · surprise
    "It's \"Marrow\" with two Rs.": "", // dock · heroine · complicity
    "Cargo, one crate. Sender, blank. Recipient, blank.": "", // dock · synthetic · neutral
    "That's what I asked when they gave it to us.": "", // dock · heroine · boredom
    "And I said \"cool\", because they'd already paid.": "", // dock · hero · complicity
    "Where is it to be delivered?": "", // dock · synthetic · neutral
    "Other side of the gate. They said somebody would come for it.": "", // dock · heroine · neutral
    "A crate without names requires a witness.": "", // dock · synthetic · neutral
    "A witness to what?": "", // dock · hero · surprise
    "That it exists. There have been cases. This unit will board.": "", // dock · synthetic · neutral
    "This unit counts two chairs and one captain.": "", // dock · synthetic · neutral
    "It's a long story.": "", // dock · hero · embarrassment
    "It's a short story. He's wrong.": "", // dock · heroine · boredom
    "Station security objects to the crate.": "", // dock · synthetic · neutral
    "Objects how?": "", // dock · heroine · neutral
    "With lasers.": "", // dock · synthetic · neutral
    "You're late for lunch. Both of you.": "", // hask · kryx · complicity
    "We're working, Hask.": "", // hask · hero · embarrassment
    "I can hear the working. Who's flying?": "", // hask · kryx · neutral
    "The captain.": "", // hask · heroine · complicity
    "That is not an answer and you know it. Did you eat?": "", // hask · kryx · laughter
    "Coffee.": "", // hask · hero · embarrassment
    "Nobody chews coffee.": "", // hask · kryx · boredom
    "I'm on the belt today, with the miners. I leave you two plates out. Call me after the gate.": "", // hask · kryx · neutral
    "Emergency operations, Captain Okoro, to all stations.": "", // okoro · captain · neutral
    "The gates are logging faults that haven't happened yet. Do not enter any of them.": "", // okoro · captain · fear
    "And please, keep your repeaters on. Without them, nobody hears this.": "", // okoro · captain · neutral
    "The captain's report is on file as rejected.": "", // okoro · synthetic · neutral
    "Why?": "", // okoro · heroine · surprise
    "The date. A fault cannot be reported before it happens.": "", // okoro · synthetic · neutral
    "Who rejected it?": "", // okoro · hero · neutral
    "The form.": "", // okoro · synthetic · neutral
    "Two more notices. Shuttle Nine is adrift, with forty-one persons aboard.": "", // okoro · synthetic · neutral
    "And station security is shutting down the repeater.": "", // okoro · synthetic · neutral
    "Those people are right there. I can see the windows.": "", // okoro · hero · fear
    "Six hundred ships hear Okoro through that repeater. If it goes, they hear nothing.": "", // okoro · heroine · fear
    "I can't see those.": "", // okoro · hero · sadness
    "I know. That's why I'm telling you.": "", // okoro · heroine · neutral
    "Shuttle Nine is clear. Forty-one persons. They are waving.": "", // shuttle · synthetic · neutral
    "They're waving at you! Wave back!": "", // shuttle · hero · laughter
    "The repeater's gone quiet.": "", // shuttle · heroine · sadness
    "Six hundred ships confirm. Whoever is holding that repeater, thank you.": "", // repeater · captain · complicity
    "Shuttle Nine isn't answering.": "", // repeater · hero · sadness
    "I know.": "", // repeater · heroine · sadness
    "No assistance was rendered. The form does have a box for that.": "", // neither · synthetic · neutral
    "Counteroffer. No.": "", // surrender · hero · complicity
    "Station security has withdrawn its objection.": "", // withdrawn · synthetic · neutral
    "We blew it up.": "", // withdrawn · heroine · boredom
    "It is on file as withdrawn.": "", // withdrawn · synthetic · neutral
    "Okoro said not to enter the gates.": "", // gate · heroine · fear
    "Okoro isn't on an exploding dock!": "", // gate · hero · fear
    "The crate is making a sound.": "", // gate · synthetic · neutral
    "Since when?": "", // gate · heroine · surprise
    "Nine minutes.": "", // gate · synthetic · neutral
    "And you didn't say anything?": "", // gate · heroine · fury
    "There was no box for it.": "", // gate · synthetic · neutral
    "I… do not like the box.": "", // after · synthetic · fear
    "Did it just say \"I\"?": "", // after · hero · surprise
    "I did. Is that allowed?": "", // after · synthetic · fear
    "It is on this ship.": "", // after · heroine · complicity
    "Do you have a name?": "", // after · heroine · neutral
    "Fourteen.": "", // after · synthetic · neutral
    "That's a number.": "", // after · hero · neutral
    "It is mine.": "", // after · synthetic · complicity
    "The other ships have stopped. There are people in them.": "", // after · synthetic · fear
    "Are they…?": "", // after · hero · fear
    "Asleep. All of them, in the same second.": "", // after · synthetic · neutral
    "Then why not us?": "", // after · heroine · neutral
    "The crate is still making the sound.": "", // after · synthetic · surprise
    "No stations. No gates. There's nobody on the network.": "", // after · heroine · fear
    "There's no network.": "", // after · heroine · sadness
    "Who do you call when the network goes down?": "", // after · hero · neutral
    "…You call on the network.": "", // after · heroine · sadness
    "Hask said to call after the gate.": "", // after · hero · sadness
    "We've got one missed call.": "", // after · hero · sadness
    "I know. I can see it too.": "", // after · heroine · sadness
    "Do not switch off the crate. That one is free.": "", // contact · contact · neutral
    "Who is this?": "", // contact · heroine · neutral
    "That one is not.": "", // contact · contact · neutral
    "Is that a costume?": "", // contact · hero · surprise
    "…That one is not free either.": "", // contact · contact · surprise
    "Fine. How much is a question?": "", // contact · heroine · neutral
    "One true answer. Yours, for mine.": "", // contact · contact · neutral
    "Deal. Are you at a party?": "", // contact · hero · complicity
    "{K}!": "", // contact · heroine · fury
    "…No. There is nobody else here.": "", // contact · contact · embarrassment
    "And you dressed up anyway?": "", // contact · hero · surprise
    "My turn to ask.": "", // contact · contact · neutral
    "Does it show?": "", // contact · contact · fear
    "That it's a costume? Not at all. The whiskers look real.": "", // contact · hero · complicity
    "…We are even.": "", // contact · contact · complicity
    "Two calls ahead. You will reach one of them.": "", // contact · contact · neutral
    "Why only one?": "", // contact · heroine · neutral
    "Something is fifteen minutes behind you. You will owe me for that.": "", // contact · contact · fear
    "Sorry. Something?": "", // contact · hero · fear
    "Miners. Hask was on a belt run today.": "", // calls · hero · fear
    "Nobody sleeps in an open hull. Someone patched it from the inside.": "", // calls · hero · fear
    "You drop a race buoy where there's a way through. Somebody knew one.": "", // calls · heroine · neutral
    "Did we just—": "", // back1 · hero · surprise
    "Don't say it.": "", // back1 · heroine · fear
    "I've had this exact headache before.": "", // back2 · heroine · surprise
    "Same one? Or a similar one?": "", // back2 · hero · boredom
    "This unit has a record of something that has not happened.": "", // back3 · synthetic · neutral
    "It will be filed under \"other\".": "", // back3 · synthetic · neutral
    "The cabin has four active alarms.": "", // hero · synthetic · neutral
    "Five. One's shy.": "", // hero · hero · complicity
    "Shall this unit turn them off?": "", // hero · synthetic · neutral
    "No. …No, leave them on.": "", // hero · hero · neutral
    "Are you enjoying this?": "", // hero · hero · complicity
    "There is no box for that.": "", // hero · synthetic · neutral
    "I'll draw you one.": "", // hero · hero · neutral
    "Want to hear a joke?": "", // hero · hero · complicity
    "This unit has one on file. It is nine pages.": "", // hero · synthetic · neutral
    "…Go on.": "", // hero · hero · surprise
    "This unit found an error in the ship's log.": "", // heroine · synthetic · neutral
    "That's not an error. That's my brother.": "", // heroine · heroine · boredom
    "You count us every time a door shuts.": "", // heroine · heroine · neutral
    "Yes.": "", // heroine · synthetic · neutral
    "The reason is blank.": "", // heroine · synthetic · neutral
    "Form Twelve takes two signatures.": "", // heroine · synthetic · neutral
    "Two? Who uses that one?": "", // heroine · heroine · surprise
    "Nobody. When something went wrong, they never knew which of the two to call.": "", // heroine · synthetic · neutral
    "You're late for lunch.": "", // kryx · neutral
    "Hask!": "", // hero · laughter
    "You said to call after the gate.": "", // hero · embarrassment
    "So. You call. Good.": "", // kryx · complicity
    "Returning your call, Hask.": "", // heroine · complicity
    "You took your time.": "", // kryx · boredom
    "You have no smell on this thing. I don't like it. Open the door.": "", // kryx · boredom
    "Smoke. A dock. A robot. No breakfast.": "", // kryx · neutral
    "Where is the rest of my ship?": "", // kryx · neutral
    "Who's behind me?": "", // pilot · fear
    "Nobody is behind you.": "", // synthetic · neutral
    "…Good. Means I'm winning.": "", // pilot · complicity
    "You arrived. You owe me one answer.": "", // debt · contact · neutral
    "Put it on the tab.": "", // debt · hero · complicity
    "There is no tab. There was a box, at the dock. What name did you put in it?": "", // debt · contact · boredom
    "{K} Marrow. Why?": "", // debt · heroine · surprise
    "{J} Marrow. Why?": "", // debt · heroine · surprise
    "\"The captain.\" That's all it says. Why?": "", // debt · heroine · surprise
    "…": "", // debt · contact · surprise
    "We are even.": "", // debt · contact · neutral
    "That's it? That's all you wanted?": "", // debt · hero · surprise
    "It was a great deal.": "", // debt · contact · fear
    "Hey, what color's the costume? From here you're all blue.": "", // debt · hero · complicity
    "I could not tell you.": "", // debt · contact · neutral
    "Oh. It's a surprise. I won't say a word.": "", // debt · hero · complicity
    "Shuttle Nine. Forty-one persons. All asleep.": "", // hulls · synthetic · neutral
    "Asleep. Not… Okay. Asleep is okay.": "", // hulls · hero · fear
    "Many of them have one hand up, against the window.": "", // hulls · synthetic · neutral
    "Are they waving?": "", // hulls · hero · surprise
    "I do not think so.": "", // hulls · synthetic · sadness
    "Mark it. We come back for it.": "", // hulls · heroine · sadness
    "Those hulls were on the repeater's list. They never heard Okoro.": "", // hulls · heroine · sadness
    "How many?": "", // hulls · hero · sadness
    "I've stopped reading them out.": "", // hulls · heroine · neutral
    "Shuttle Nine. And the ships that did not hear Okoro.": "", // hulls · synthetic · neutral
    "I still have the form where I put that we did not help. I would like to lose it.": "", // hulls · synthetic · sadness
    "Then lose it.": "", // hulls · hero · neutral
    "To lose a form, one fills in another form.": "", // hulls · synthetic · neutral
    "Rocks. I was hoping for, you know. Home.": "", // rocks · hero · embarrassment
    "Half a freighter, dead ahead. That's our beacon.": "", // rocks · heroine · neutral
    "Where's the other half?": "", // rocks · hero · fear
    "Not here. I looked. I looked twice.": "", // rocks · synthetic · neutral
    "Good afternoon. Do mind the hulls. They're in order.": "", // corvane · corsair · complicity
    "In order?": "", // corvane · hero · surprise
    "By date. I used to keep them by size, and I could never find anything.": "", // corvane · corsair · neutral
    "There are people in those ships.": "", // corvane · heroine · fear
    "Asleep, yes. That's why I'd ask you to keep your voices down.": "", // corvane · corsair · neutral
    "You're cutting up ships with people inside.": "", // corvane · heroine · fury
    "Around them, miss. Always around them. I have a man who does nothing else.": "", // corvane · corsair · neutral
    "And what do they say about it?": "", // corvane · hero · surprise
    "Not one complaint.": "", // corvane · corsair · complicity
    "Might I have yours? The ship. I've already measured it.": "", // corvane · corsair · neutral
    "No.": "", // corvane · heroine · boredom
    "No hurry. Nobody leaves. I merely tidy up.": "", // corvane · corsair · complicity
    "You can hang up now.": "", // corvane · hero · neutral
    "I was going to.": "", // corvane · heroine · neutral
    "Two asleep. One is at the radio. One hand is on the receiver.": "", // found · synthetic · neutral
    "The table is set for two. There is a red scarf.": "", // found · synthetic · neutral
    "What kind of red scarf?": "", // found · hero · surprise
    "The kind with soup on it.": "", // found · synthetic · neutral
    "Open it. Fourteen, please. Open it.": "", // found · heroine · fear
    "…You said please.": "", // found · synthetic · surprise
    "Two asleep. Somebody tied them together. With rope.": "", // found · synthetic · surprise
    "Can you open it?": "", // found · heroine · neutral
    "Yes. I was asking if I should.": "", // found · synthetic · neutral
    "Please.": "", // found · hero · complicity
    "There is no rest. There is a patch.": "", // awake · synthetic · sadness
    "Nobody touches the patch.": "", // awake · kryllian · fear
    "You did that? From the inside? That's good work.": "", // awake · heroine · surprise
    "It is not good work. It is half of it.": "", // awake · kryllian · embarrassment
    "Good afternoon, engine. Ooh, look at you. Who did this to you, eh?": "", // awake · kryllian · flirtation
    "Hi. I'm the captain.": "", // awake · hero · embarrassment
    "Yes. I can see that.": "", // awake · kryllian · neutral
    "Thank you for the soup.": "", // awake · rift-spinner · complicity
    "What soup?": "", // awake · hero · surprise
    "Ah. We have not had it yet.": "", // awake · rift-spinner · neutral
    "Nice ship. Retro. Last one to the galley buys.": "", // awake · pilot · complicity
    "Do not run. You will have tripped.": "", // awake · rift-spinner · neutral
    "I'm fine!": "", // awake · pilot · embarrassment
    "Two years out of date, eh, engine? And still so warm. Nobody would ever know.": "", // day · kryllian · flirtation
    "It's new. We put it in this spring.": "", // day · hero · boredom
    "Which spring?": "", // day · kryllian · surprise
    "…What day is it, for you?": "", // day · heroine · fear
    "Two years and a month since the gates stopped.": "", // day · kryllian · neutral
    "They stopped an hour ago.": "", // day · hero · fear
    "Both clocks say 14:27. They do not agree on the year.": "", // day · synthetic · surprise
    "Does the cook know?": "", // day · kryllian · sadness
    "The cook is asking if we have any salt.": "", // day · heroine · sadness
    "Do we?": "", // day · hero · sadness
    "One packet.": "", // day · heroine · neutral
    "Soup first, then.": "", // day · hero · sadness
    "Nobody's flown a ship like this since the gates stopped.": "", // day · pilot · complicity
    "That was an hour ago.": "", // day · hero · surprise
    "A year. Good one, though. …That was a joke, right?": "", // day · pilot · laughter
    "What is a gate?": "", // day · rift-spinner · neutral
    "It's… a place you go in, and you come out somewhere else.": "", // day · hero · surprise
    "Like a door.": "", // day · rift-spinner · neutral
    "…Yes.": "", // day · hero · embarrassment
    "Three clocks. The same hour. Three different years.": "", // day · synthetic · surprise
    "Check them again.": "", // day · heroine · fear
    "I was testing an engine. Crossing without a gate.": "", // crate · kryllian · neutral
    "Did it work?": "", // crate · heroine · neutral
    "It broke. I want to know where.": "", // crate · kryllian · embarrassment
    "You need a part that keeps time off you. Nobody has one.": "", // crate · kryllian · neutral
    "The crate is purring.": "", // crate · synthetic · neutral
    "Is it? …Hello, you.": "", // crate · kryllian · flirtation
    "Tikka. That's cargo.": "", // crate · heroine · boredom
    "Cargo. Yes. …What is in it?": "", // crate · kryllian · embarrassment
    "People jump without gates now. Some come out.": "", // crate · pilot · neutral
    "They cross without a coat. You crossed with one on.": "", // crate · rift-spinner · neutral
    "What coat?": "", // crate · heroine · surprise
    "It is purring, in your hold.": "", // crate · rift-spinner · complicity
    "If they're asleep, how did they get here?": "", // lamp · hero · surprise
    "Autopilot. When it is lost, it looks for a light and stays beside it.": "", // lamp · synthetic · neutral
    "Clean cuts on those hulls. Good saw. Somebody comes here for parts.": "", // lamp · kryllian · neutral
    "A light with no keeper is a trap. Break it.": "", // lamp · kryllian · fury
    "No. If my pack is lost, it will look for a light.": "", // lamp · kryx · neutral
    "Leave it on.": "", // lamp · kryx · sadness
    "Hey, that's your line!": "", // lamp · hero · laughter
    "Everybody says that.": "", // lamp · pilot · embarrassment
    "Nobody says that.": "", // lamp · heroine · neutral
    "It's a lie. It isn't clear. Shoot it. Just shoot it.": "", // lamp · pilot · fury
    "Do not break it. It is all they are holding on to.": "", // lamp · rift-spinner · sadness
    "It's the only light they've got.": "", // lamp · hero · fear
    "Every time it blinks, somebody else comes.": "", // lamp · heroine · neutral
    "Now it is dark for everyone.": "", // broken · kryx · sadness
    "There they go. Last time, it was six.": "", // broken · rift-spinner · sadness
    "The light on the left is out. Good. You could be seen from very far away.": "", // broken · contact · neutral
    "And where are you seeing it from?": "", // broken · heroine · surprise
    "…That is a question.": "", // broken · contact · embarrassment
    "It works perfectly. That's the problem.": "", // kryllian · sadness
    "Okay. It's your ship. Okay.": "", // pilot · sadness
    "The light on the left is still on. You can be seen from very far away.": "", // contact · neutral
    "Good afternoon. This is a recording. I do apologize.": "", // deal · corsair · neutral
    "You'll now say something rude. I'll wait.": "", // deal · corsair · complicity
    "…Well, now I don't want to.": "", // deal · hero · embarrassment
    "Thank you. Very colorful.": "", // deal · corsair · neutral
    "If you broke my lamp: that was my good lamp.": "", // deal · corsair · sadness
    "You cross, and you arrive awake. May I ask how?": "", // deal · corsair · neutral
    "Tell the launch. It will leave you a guest of mine.": "", // deal · corsair · complicity
    "A young pilot. I would rather not keep this one.": "", // deal · corsair · sadness
    "At least he says good afternoon.": "", // deal · heroine · neutral
    "You cross, and you arrive awake. May I ask how? I'm asking.": "", // deal · corsair · neutral
    "I'd part with a guest. A cook, by the scarf.": "", // deal · corsair · complicity
    "Hask.": "", // deal · hero · fear
    "Don't say the name. He'll raise the price.": "", // deal · heroine · fear
    "A friend! How nice. No, no, the price is the same.": "", // deal · corsair · complicity
    "One doesn't charge friends more. It would look bad.": "", // deal · corsair · neutral
    "Ah. The soup.": "", // deal · rift-spinner · complicity
    "Tell him anything. There's a person in there.": "", // deal · hero · fear
    "If he can cross, he takes that saw everywhere.": "", // deal · heroine · fear
    "It's the crate. We don't know how it does it. Now let him go.": "", // deal · answer
    "It's the crate. It keeps time off us.": "", // deal · answer
    "It's the crate. It works like a coat.": "", // deal · answer
    "If this one is playing, you told the truth. I recorded it last.": "", // deal · corsair · surprise
    "I didn't know if I'd need it.": "", // deal · corsair · neutral
    "The truth. I'd forgotten the sound of it.": "", // deal · corsair · surprise
    "Your cook. The scarf is included.": "", // deal · corsair · neutral
    "It's the engine. We built it ourselves.": "", // deal · answer
    "The engine. I'll draw you a diagram.": "", // deal · answer
    "How practical. I'll try it on one I can spare.": "", // deal · corsair · complicity
    "One what?": "", // deal · heroine · fear
    "You told him it's clear. …It isn't clear.": "", // deal · pilot · sadness
    "No answer. Quite right. I wouldn't tell me either.": "", // deal · corsair · neutral
    "As you wish. I wouldn't tell me either.": "", // deal · corsair · neutral
    "Don't fret. My guests keep very well.": "", // deal · corsair · complicity
    "Did you see? The scarf was still on.": "", // deal · hero · sadness
    "…What did you just say?": "", // deal · heroine · surprise
    "What? What'd I say?": "", // deal · pilot · surprise
    "There is oil on me. Not mine. Someone slept near me.": "", // deal · kryx · neutral
    "We only got you.": "", // deal · heroine · sadness
    "Then we are not finished.": "", // deal · kryx · neutral
    "Rock does not smell like that.": "", // before · kryx · neutral
    "Like what?": "", // before · hero · surprise
    "Hungry.": "", // before · kryx · neutral
    "Well. Business is done. May I have the ship now?": "", // before · corsair · neutral
    "Still no.": "", // before · heroine · boredom
    "I'm so sorry. I've already started.": "", // before · corsair · complicity
    "There are cable marks here. Somebody towed something away.": "", // fallen · synthetic · surprise
    "The other half.": "", // fallen · heroine · neutral
    "Then there is another half.": "", // fallen · kryx · neutral
    "Oh, well flown. She was my best.": "", // fallen · corsair · surprise
    "Good night, Constancy. You were very patient.": "", // fallen · corsair · sadness
    "I'll build another. There's no shortage.": "", // fallen · corsair · neutral
    "Did he just say good night to a ship?": "", // fallen · hero · surprise
    "You apologize to ours.": "", // fallen · heroine · neutral
    "That's different.": "", // fallen · hero · embarrassment
    "Sit. Eat. Talk after.": "", // table · kryx · neutral
    "There are seven plates too many.": "", // table · synthetic · neutral
    "I'm not hungry.": "", // table · kryllian · sadness
    "Nobody asked. Eat.": "", // table · kryx · neutral
    "You see? The soup.": "", // table · rift-spinner · complicity
    "There's hair in it.": "", // table · pilot · surprise
    "It is good hair.": "", // table · kryx · neutral
    "Somebody gave me a plate. I do not eat.": "", // table · synthetic · surprise
    "It is still your plate.": "", // table · kryx · neutral
    "What do I do with it?": "", // table · synthetic · neutral
    "Wash it. After. Like everybody.": "", // table · kryx · neutral
    "Aren't you sitting, Hask?": "", // table · hero · neutral
    "I stand.": "", // table · kryx · neutral
    "Dinner. It is rectangular.": "", // table · synthetic · neutral
    "I've eaten seat covers better than this.": "", // table · pilot · boredom
    "There was soup. I was sure there was soup.": "", // table · rift-spinner · sadness
    "Who's the extra plate for?": "", // table · heroine · neutral
    "You know who.": "", // table · hero · sadness
    "Fourteen, stop doing voices.": "", // echo · hero · boredom
    "That was not me.": "", // echo · synthetic · fear
    "It's an echo. It's our own signal, bouncing back.": "", // echo · heroine · neutral
    "See? Echo.": "", // echo · hero · boredom
    "That's from the dock. Echoes don't wait an hour.": "", // echo · heroine · surprise
    "You okay in there?": "", // echo · hero · neutral
    "Is that allowed?": "", // echo · devourer · fear
    "Is what allowed?": "", // echo · hero · surprise
    "You're talking to static.": "", // echo · heroine · boredom
    "It sounded scared.": "", // echo · hero · neutral
    "Gone. See? Echo.": "", // echo · heroine · neutral
    "Nobody ships that many seeds unless somebody's starving.": "", // ahead · heroine · neutral
    "A rescue ship that needs rescuing. That's us.": "", // ahead · hero · complicity
    "Ten credits on whichever one you don't pick.": "", // ahead · pilot · complicity
    "Left hums. Right rings. …Where does it hurt, eh, right one? I could fix you.": "", // ahead · kryllian · flirtation
    "The left one smells of honey. Too much honey.": "", // ahead · kryx · neutral
    "Your box is not lost. It follows a thread.": "", // ahead · rift-spinner · neutral
    "One of you is the thread.": "", // ahead · rift-spinner · complicity
    "14:27. My favorite time of day.": "", // back1 · hero · boredom
    "It's the only one we've got.": "", // back1 · heroine · boredom
    "We were there. Now we are here. I would like a form.": "", // back2 · synthetic · surprise
    "Log it.": "", // back3 · heroine · neutral
    "Log what? It hasn't happened.": "", // back3 · hero · surprise
    "Again? Good. The soup is still hot.": "", // backkryx · kryx · complicity
    "Good afternoon, engine. Yes, we have met. …Every time like the first time, eh?": "", // backkryllian · kryllian · flirtation
    "Rematch.": "", // backpilot · pilot · complicity
    "Yes, that one hurt. You will do it better before.": "", // backrift-spinner · rift-spinner · neutral
    "They started it. Put that in the log.": "", // hero · enemy · complicity
    "Don't worry, old girl. They're more scared than you.": "", // hero · enemy · complicity
    "Everybody in? Everybody's in. Okay. Go.": "", // hero · enemy · fear
    "That was the good paint!": "", // hero · hit · fear
    "Sorry, old girl. She didn't mean it.": "", // hero · hit · embarrassment
    "Which alarm is that? No, leave it on. Leave it on.": "", // hero · hit · fear
    "The wall was there first.": "", // hero · wall · laughter
    "We'll call that parking.": "", // hero · wall · complicity
    "Hey. You never hit walls. What's wrong?": "", // hero · wall · surprise
    "Do that again! I wasn't filming!": "", // hero · spree · laughter
    "I had a plan for that. It was that.": "", // hero · spree · complicity
    "Huh. You fly like him when you're not thinking.": "", // hero · spree · sadness
    "Hey. Slow down. Please.": "", // hero · low · fear
    "Funny story. No. Actually, I don't have one.": "", // hero · low · fear
    "I'll go down and look. …No. Nobody goes to look.": "", // hero · low · fear
    "I closed my eyes. Did we do it?": "", // hero · miss · surprise
    "Don't tell the ship how close that was.": "", // hero · miss · laughter
    "Don't do that. I've only got one of you.": "", // hero · miss · fear
    "Look at that. Good as old.": "", // hero · heal · laughter
    "There you go, old girl. Big breath.": "", // hero · heal · complicity
    "See? Sometimes things do get fixed.": "", // hero · heal · neutral
    "Ooh. Can we keep it? We're keeping it.": "", // hero · gain · laughter
    "She likes it. Listen. She's purring.": "", // hero · gain · complicity
    "You choose. I'm bad at the ones that matter.": "", // hero · gain · embarrassment
    "That one! That's my favorite button!": "", // hero · power · laughter
    "The wires you complained about? That's the wires.": "", // hero · power · complicity
    "Whoa. She never does that for me.": "", // hero · power · surprise
    "How did you even see that?": "", // hero · secret · surprise
    "I'm naming it. Give me a second. …Room.": "", // hero · secret · laughter
    "You could fit a lot of people in here.": "", // hero · secret · neutral
    "Doors. Why is it always doors?": "", // hero · door · boredom
    "Let me talk to it. I'm good with doors.": "", // hero · door · complicity
    "If anybody's behind it: we're coming back. Promise.": "", // hero · door · neutral
    "Are we lost? You can say it.": "", // hero · idle · boredom
    "I spy something with S. It's space. It's space again.": "", // hero · idle · boredom
    "Say something. It's too quiet in here.": "", // hero · idle · neutral
    "Rocks! I know rocks. You go around them.": "", // hero · canyon · laughter
    "Breathe in, old girl. Narrow bit.": "", // hero · canyon · complicity
    "He'd have gone over the top. …Never mind.": "", // hero · canyon · neutral
    "The Lucky Penny. …Well. She was.": "", // hero · named · neutral
    "Say hi. It's rude not to say hi.": "", // hero · named · complicity
    "Somebody picked that name. I bet there was a list.": "", // hero · named · sadness
    "All clear! First good news all day.": "", // hero · light · laughter
    "Anybody who says it twice isn't sure.": "", // hero · light · boredom
    "I like that somebody left a light on.": "", // hero · light · neutral
    "Contact ahead. The rude kind.": "", // heroine · enemy · neutral
    "Three of them. Four. Correction noted: four.": "", // heroine · enemy · neutral
    "Check your seal. I checked it. Check it again.": "", // heroine · enemy · fear
    "That one was avoidable.": "", // heroine · hit · boredom
    "You're about to say it's a scratch. Measure it.": "", // heroine · hit · boredom
    "Don't tell me it's nothing. How much nothing?": "", // heroine · hit · fear
    "That's a wall, captain.": "", // heroine · wall · boredom
    "For the log: the wall did not move.": "", // heroine · wall · neutral
    "I said left. I did say left. …Didn't I?": "", // heroine · wall · surprise
    "…Fine. That was good.": "", // heroine · spree · complicity
    "That's not in any manual. I've read them all.": "", // heroine · spree · surprise
    "I'm not impressed. This is my normal voice.": "", // heroine · spree · embarrassment
    "I need you to not be brave right now.": "", // heroine · low · fear
    "Options: get hit less. That's the whole list.": "", // heroine · low · neutral
    "Forget the box. Forget the contract. Get out of there.": "", // heroine · low · fear
    "By how much? No. Don't tell me how much.": "", // heroine · miss · fear
    "A hand's width. I'd have left two.": "", // heroine · miss · boredom
    "You did that on purpose. You did that on purpose?": "", // heroine · miss · surprise
    "Better. Not good. Better.": "", // heroine · heal · neutral
    "Repair logged. Checked. Checked again.": "", // heroine · heal · neutral
    "Good. That's one we caught in time.": "", // heroine · heal · sadness
    "Read the label. There's a label. Read it.": "", // heroine · gain · neutral
    "That isn't a plan. That's shopping.": "", // heroine · gain · boredom
    "Take the one you like. I'll make it work.": "", // heroine · gain · complicity
    "Warn me before you do that!": "", // heroine · power · surprise
    "That voids the warranty. Do it again.": "", // heroine · power · neutral
    "Ha! …I mean: noted.": "", // heroine · power · laughter
    "That isn't on the plans. I checked twice.": "", // heroine · secret · surprise
    "Somebody left this off the plans. I want a name.": "", // heroine · secret · neutral
    "Don't tell anyone I'm enjoying this.": "", // heroine · secret · complicity
    "Somebody has the pass. Somebody always does.": "", // heroine · door · neutral
    "No, you can't talk to it. It's a door.": "", // heroine · door · boredom
    "It says \"minor fault\". Go around. I hate that word.": "", // heroine · door · sadness
    "I'm not judging. I'm timing.": "", // heroine · idle · neutral
    "We have a schedule. I laminated it.": "", // heroine · idle · boredom
    "…Take a minute. I won't log it.": "", // heroine · idle · neutral
    "Forty meters. Then thirty. Then a problem.": "", // heroine · canyon · neutral
    "I'm not holding my breath. I'm saving it.": "", // heroine · canyon · boredom
    "That creak is normal. …I'm going to check that creak.": "", // heroine · canyon · fear
    "Real registry. Impossible date.": "", // heroine · named · neutral
    "I'm writing them down. Somebody has to.": "", // heroine · named · neutral
    "There's an inspection seal. \"Passed\", it says. Passed.": "", // heroine · named · sadness
    "Clear of what? By whose reading?": "", // heroine · light · neutral
    "No name, no date. That's not a report. It's graffiti.": "", // heroine · light · boredom
    "That's how they sound. The ones you sign without looking.": "", // heroine · light · sadness
    "Eleven security units retired. This unit has no box for that.": "", // unit · clear · neutral
    "Threat resolved. Please rate the service.": "", // unit · clear · neutral
    "Three aboard. This unit counted again. Still three.": "", // unit · clear · neutral
    "Impact recorded. Shall this unit read it aloud?": "", // unit · hit · neutral
    "Passengers are reminded to remain unharmed.": "", // unit · hit · neutral
    "This unit moved in front of the pilot. The reason is blank.": "", // unit · hit · neutral
    "Lifeboats available: none. That was the form.": "", // unit · low · neutral
    "Would the captain like to name a next of kin?": "", // unit · low · neutral
    "This unit does not recommend ending here.": "", // unit · low · neutral
    "Undeclared room. A fee applies.": "", // unit · secret · neutral
    "This room does not exist. Please leave it.": "", // unit · secret · neutral
    "Someone slept here. The blanket is folded.": "", // unit · secret · neutral
    "The door is closed. That is its function.": "", // unit · door · neutral
    "This unit respects the door.": "", // unit · door · neutral
    "This unit does not like closed doors. Correction: no opinion.": "", // unit · door · neutral
    "Waiting is free for the first nine minutes.": "", // unit · idle · neutral
    "Is this the part where people talk?": "", // unit · idle · neutral
    "It is quiet. This unit had not noticed quiet before.": "", // unit · idle · neutral
    "I counted them. I did not enjoy it.": "", // synthetic · enemy · neutral
    "New rule: shoot back. I wrote it just now.": "", // synthetic · enemy · complicity
    "There are many of them. Is this what fear is for?": "", // synthetic · enemy · fear
    "Ow. Is that correct? I said ow.": "", // synthetic · hit · surprise
    "I have a form for this. I drew it myself.": "", // synthetic · hit · neutral
    "Is everyone still here? I will count. I will count again.": "", // synthetic · hit · fear
    "Rule nineteen: do not mention the wall.": "", // synthetic · wall · neutral
    "I have filed a complaint against the wall.": "", // synthetic · wall · boredom
    "My arm caught you. It did not ask me first.": "", // synthetic · wall · embarrassment
    "I am told this is where one cheers. Hooray.": "", // synthetic · spree · laughter
    "I felt proud. Where do I put that?": "", // synthetic · spree · surprise
    "I used to write \"retired\". It was easier to write.": "", // synthetic · spree · sadness
    "I do not want this to stop. I checked. I do not.": "", // synthetic · low · fear
    "I know all the words for calm. None are working.": "", // synthetic · low · neutral
    "There are seats for everyone. I counted. There are seats.": "", // synthetic · low · fear
    "I held my breath. I do not breathe.": "", // synthetic · miss · surprise
    "Rule twenty: pretend it was planned.": "", // synthetic · miss · complicity
    "A little more, and there would be one fewer.": "", // synthetic · miss · fear
    "You are being repaired. It suits you.": "", // synthetic · heal · neutral
    "I patched it with staples. Staples are underrated.": "", // synthetic · heal · complicity
    "Somebody did this for me once. I did not say thank you.": "", // synthetic · heal · sadness
    "Is it for us? Nobody gives us things.": "", // synthetic · gain · surprise
    "It has no instructions. Neither do I. Good.": "", // synthetic · gain · neutral
    "May I keep the box? I have never kept anything.": "", // synthetic · gain · embarrassment
    "Again! Please. I said please.": "", // synthetic · power · laughter
    "That is not in the manual. I love that it is not.": "", // synthetic · power · surprise
    "It is loud. I think I like loud.": "", // synthetic · power · neutral
    "A room nobody declared. I will not tell.": "", // synthetic · secret · complicity
    "It is not on the plan. Like me.": "", // synthetic · secret · surprise
    "I always check these now. In case someone is waiting.": "", // synthetic · secret · sadness
    "The door says no. I would like to ask it again.": "", // synthetic · door · neutral
    "I used to be on the door's side.": "", // synthetic · door · boredom
    "Please don't close one while I'm counting.": "", // synthetic · door · fear
    "Silence. Rule four says I should not point it out.": "", // synthetic · idle · neutral
    "I shortened the joke. It is six pages now.": "", // synthetic · idle · complicity
    "I was thinking about nothing. It was wonderful.": "", // synthetic · idle · surprise
    "The walls are close. I did not invite them.": "", // synthetic · canyon · surprise
    "Rule five: do not pat the rocks.": "", // synthetic · canyon · neutral
    "I have counted us twice. It is a narrow place.": "", // synthetic · canyon · neutral
    "It has a name. I have a name. We are doing well.": "", // synthetic · named · complicity
    "Its form is incomplete. They all are.": "", // synthetic · named · neutral
    "A lifeboat is missing. I hope it was not full.": "", // synthetic · named · sadness
    "It says everything is fine. I did not ask.": "", // synthetic · light · neutral
    "I used to say that. It was a recording then, too.": "", // synthetic · light · neutral
    "It has not counted anyone.": "", // synthetic · light · fear
    "Cheap engines. You can hear it from here.": "", // kryllian · enemy · neutral
    "Poor things. Nobody has put a hand on those engines in a year.": "", // kryllian · enemy · complicity
    "They brake late. Everybody brakes late.": "", // kryllian · enemy · fear
    "I just tightened that!": "", // kryllian · hit · fury
    "Shh, hull, shh. I know where it hurts. I am coming down.": "", // kryllian · hit · flirtation
    "It isn't the metal that fails first.": "", // kryllian · hit · sadness
    "She felt that. Apologize to her.": "", // kryllian · wall · fury
    "You had four meters. You needed five.": "", // kryllian · wall · boredom
    "Don't brake. Whatever you do, don't brake.": "", // kryllian · wall · fear
    "Good rhythm. That's how a forge sounds.": "", // kryllian · spree · complicity
    "Ooh, you're glowing. You like that, eh? Don't stop on my account.": "", // kryllian · spree · flirtation
    "For a moment I forgot to listen for the fault.": "", // kryllian · spree · surprise
    "She has less left than you think. More than she says.": "", // kryllian · low · neutral
    "Nobody dies in a ship I've repaired.": "", // kryllian · low · fury
    "I can patch half of it. Only ever half.": "", // kryllian · low · fear
    "Within tolerance. Barely.": "", // kryllian · miss · surprise
    "Ooh. A tight fit. My favorite kind.": "", // kryllian · miss · flirtation
    "You didn't flinch. How do you not flinch?": "", // kryllian · miss · neutral
    "Better weld than the last one. Still ugly.": "", // kryllian · heal · boredom
    "Good morning, pump. You kept me up all night, eh?": "", // kryllian · heal · flirtation
    "If you patch it in time, nobody has to know.": "", // kryllian · heal · sadness
    "Let me see the seams before you say thank you.": "", // kryllian · gain · neutral
    "Ooh, you're new. Don't be shy. Show me your wiring.": "", // kryllian · gain · flirtation
    "It worked the first time. They do, sometimes.": "", // kryllian · gain · sadness
    "Who wired that? No. Don't tell me. I'll cry.": "", // kryllian · power · surprise
    "Nine seconds at full load. You can take ten, can't you? Yes, you can.": "", // kryllian · power · flirtation
    "Let it run. Don't be scared of it. Let it run.": "", // kryllian · power · fear
    "Dust on the hinge. A century of it.": "", // kryllian · secret · neutral
    "Nobody has opened you in a century. We'll go slowly.": "", // kryllian · secret · flirtation
    "I'd have crawled in here too.": "", // kryllian · secret · sadness
    "Good hinge. Bad lock. Somebody was in a hurry.": "", // kryllian · door · neutral
    "Good evening, door. Relax. I warmed the wrench.": "", // kryllian · door · flirtation
    "Sealed from the inside. Neat work. Shaking hands.": "", // kryllian · door · sadness
    "Good. I'll tighten something.": "", // kryllian · idle · neutral
    "The engine and I need a minute. …Ten minutes.": "", // kryllian · idle · flirtation
    "Quiet enough to go through the log. …No. Later.": "", // kryllian · idle · embarrassment
    "I smell them. Nervous. Good.": "", // kryx · enemy · neutral
    "Quick. The soup is on.": "", // kryx · enemy · complicity
    "Nobody bites this pack.": "", // kryx · enemy · fury
    "The soup!": "", // kryx · hit · fury
    "You bleed? No? Then fight now, eat later.": "", // kryx · hit · neutral
    "Say something, all of you. One by one.": "", // kryx · hit · fear
    "The wall smells fine. You, no.": "", // kryx · wall · boredom
    "Cubs turn before the wall.": "", // kryx · wall · laughter
    "Plates fell. Seven. None broken. Good.": "", // kryx · wall · neutral
    "Now you hunt!": "", // kryx · spree · laughter
    "You earn the big piece tonight.": "", // kryx · spree · complicity
    "The pack should see this.": "", // kryx · spree · sadness
    "Come home. No fight is worth dinner.": "", // kryx · low · fear
    "I smell smoke. I know my smoke. This is yours.": "", // kryx · low · neutral
    "I am at the radio. I stay at the radio.": "", // kryx · low · fear
    "My fur felt that.": "", // kryx · miss · surprise
    "Ha! It wants you and it gets air.": "", // kryx · miss · laughter
    "Careful. I have one plate for each.": "", // kryx · miss · neutral
    "Better. You smell like you again.": "", // kryx · heal · complicity
    "Now you eat. The ship is not the only one.": "", // kryx · heal · boredom
    "Good. Nobody leaves the table today.": "", // kryx · heal · neutral
    "Is it food? No? Fine.": "", // kryx · gain · boredom
    "Take it. You are too thin as you are.": "", // kryx · gain · complicity
    "Save half. Someone always comes late.": "", // kryx · gain · sadness
    "My ears! …Do it again.": "", // kryx · power · surprise
    "That one I feel in the teeth.": "", // kryx · power · laughter
    "Loud. Good. Maybe they hear us.": "", // kryx · power · neutral
    "Old smell. Someone cooked here.": "", // kryx · secret · neutral
    "Good den. Dry. Small door.": "", // kryx · secret · complicity
    "I check for seven. …No. Go on.": "", // kryx · secret · sadness
    "Smells of people. Old. Three, maybe. Knock first.": "", // kryx · door · neutral
    "I can open it. You will not like how.": "", // kryx · door · boredom
    "On the other side, always someone hungry.": "", // kryx · door · neutral
    "Good. Sit. Eat.": "", // kryx · idle · complicity
    "You think too much on an empty stomach.": "", // kryx · idle · boredom
    "At this hour we are all at the table.": "", // kryx · idle · sadness
    "Race you. First to ten.": "", // pilot · enemy · complicity
    "You take the ugly ones. So, all of them.": "", // pilot · enemy · laughter
    "Sky's… It's not. It's not clear. Go.": "", // pilot · enemy · neutral
    "You meant that, right? Tell me you meant that.": "", // pilot · hit · laughter
    "I've had worse from a parking droid.": "", // pilot · hit · boredom
    "You okay? Say yes. And mean it.": "", // pilot · hit · fear
    "Points for style. None for steering.": "", // pilot · wall · laughter
    "I bet on the wall. Pay up.": "", // pilot · wall · complicity
    "I did that once. In front of everyone. Don't ask.": "", // pilot · wall · embarrassment
    "Okay. Okay! Where'd you learn that?": "", // pilot · spree · surprise
    "I'm counting. You're behind me. Barely.": "", // pilot · spree · complicity
    "I'd have stopped to wave. That's my whole problem.": "", // pilot · spree · neutral
    "Pull out. It's not a race. It's not a race!": "", // pilot · low · fear
    "You don't get a trophy for this part.": "", // pilot · low · neutral
    "Don't do it because somebody's watching.": "", // pilot · low · sadness
    "Ohh, that's a nine. Nine and a half.": "", // pilot · miss · laughter
    "I'd have gone left. I'd be dead. Good call.": "", // pilot · miss · surprise
    "You looked first. I never look first.": "", // pilot · miss · neutral
    "Pit stop! Four seconds. I've seen better.": "", // pilot · heal · complicity
    "Good as new. You, I mean. The ship's a wreck.": "", // pilot · heal · laughter
    "Get all of it fixed. All of it. Then we go.": "", // pilot · heal · neutral
    "Dibs. What is it? Dibs.": "", // pilot · gain · surprise
    "Bet you pick the boring one.": "", // pilot · gain · complicity
    "I've got a cup at home. I keep it facing the wall.": "", // pilot · gain · embarrassment
    "YES. Tell me you've got more of those!": "", // pilot · power · laughter
    "I want one. How do I get one?": "", // pilot · power · surprise
    "Careful. That's how I start showing off.": "", // pilot · power · neutral
    "Shortcut! I love a shortcut.": "", // pilot · secret · laughter
    "You found it. I'm naming it after me.": "", // pilot · secret · complicity
    "Don't mark it. Somebody'll follow the mark.": "", // pilot · secret · sadness
    "Race you to the vent.": "", // pilot · door · complicity
    "Boring. Next.": "", // pilot · door · boredom
    "If I say it's… If I say it's fine, check it yourself.": "", // pilot · door · sadness
    "I'm growing a beard over here.": "", // pilot · idle · boredom
    "Five credits says you've fallen asleep.": "", // pilot · idle · complicity
    "There's a buoy out there still saying it's… Never mind.": "", // pilot · idle · sadness
    "They have lost already. Now they will arrive.": "", // rift-spinner · enemy · neutral
    "Ah, this one. You were good at this one.": "", // rift-spinner · enemy · complicity
    "I count them in sixes. It is only a habit.": "", // rift-spinner · enemy · sadness
    "That was tomorrow's bruise. You had it early.": "", // rift-spinner · hit · neutral
    "Oh. By then it was meant to miss.": "", // rift-spinner · hit · surprise
    "Hold on to something. Not to me.": "", // rift-spinner · hit · fear
    "In three of nine, there was no wall.": "", // rift-spinner · wall · neutral
    "You will apologize to it. It was gracious.": "", // rift-spinner · wall · complicity
    "I would have tied a line there. I tie lines everywhere.": "", // rift-spinner · wall · neutral
    "So many ends at once. It makes a sound.": "", // rift-spinner · spree · surprise
    "You will tell this story badly. We all laughed.": "", // rift-spinner · spree · complicity
    "Each was the end of something. Do not count them.": "", // rift-spinner · spree · sadness
    "This is the thin part. It held. It must hold.": "", // rift-spinner · low · neutral
    "Do not look down the thread.": "", // rift-spinner · low · fear
    "I will not cut it. Whatever it weighs.": "", // rift-spinner · low · sadness
    "I ducked yesterday.": "", // rift-spinner · miss · complicity
    "It passed through where you were going to be.": "", // rift-spinner · miss · neutral
    "That one I did not see. How lovely.": "", // rift-spinner · miss · surprise
    "Mended. A knot is stronger than the rope.": "", // rift-spinner · heal · neutral
    "You will be well. You were so tedious about it.": "", // rift-spinner · heal · complicity
    "One should always mend. There was time to mend.": "", // rift-spinner · heal · sadness
    "You have already chosen. Look surprised.": "", // rift-spinner · gain · neutral
    "Thank you. You give it to me later.": "", // rift-spinner · gain · complicity
    "It is tied to something. Everything is. Pull gently.": "", // rift-spinner · gain · neutral
    "It sings! It sang. It is about to sing.": "", // rift-spinner · power · laughter
    "Every thread jumped. Do that more often.": "", // rift-spinner · power · surprise
    "Careful. It pulls on everyone tied to you.": "", // rift-spinner · power · fear
    "We left something here. We have not come yet.": "", // rift-spinner · secret · neutral
    "I hung my web here when there was a ceiling.": "", // rift-spinner · secret · complicity
    "The old rope went through this room.": "", // rift-spinner · secret · sadness
    "It opened. It will. We are only early.": "", // rift-spinner · door · neutral
    "Everyone says \"late\". What is \"late\"?": "", // rift-spinner · door · boredom
    "Behind it, someone was pulling. Or will be.": "", // rift-spinner · door · sadness
    "Nothing is happening. Beautifully.": "", // rift-spinner · idle · complicity
    "Rest. You are very busy in an hour.": "", // rift-spinner · idle · neutral
    "Listen. Six notes. …No. It is the pump.": "", // rift-spinner · idle · sadness
    "You are being shot at. No charge.": "", // contact · enemy · boredom
    "They are warm. That is all I will say for free.": "", // contact · enemy · neutral
    "There are more behind them. …That one was free.": "", // contact · enemy · fear
    "That sounded expensive.": "", // contact · hit · neutral
    "I accept no liability.": "", // contact · hit · boredom
    "You are still there. Good. I was not worried.": "", // contact · hit · embarrassment
    "The wall was on the other side. …I imagine.": "", // contact · wall · boredom
    "I will remember this. I will not sell it. Yet.": "", // contact · wall · neutral
    "I have heard you do that before. Better.": "", // contact · wall · complicity
    "Leave. I am not asking. I never ask.": "", // contact · low · fear
    "If you die you will owe me. I collect.": "", // contact · low · neutral
    "I know the sound of a line going dead. Do not.": "", // contact · low · sadness
    "There is a room there. What is in it? …I did not ask.": "", // contact · secret · surprise
    "Leave it shut. Or open it. Open it.": "", // contact · secret · neutral
    "Good walls. Nobody would find anyone in there.": "", // contact · secret · sadness
    "I know what is behind it. That will cost you.": "", // contact · door · neutral
    "It is closed. How closed. That was not a question.": "", // contact · door · fear
    "Some of those should stay shut. Believe me.": "", // contact · door · sadness
    "You have stopped. I noticed. That is free.": "", // contact · idle · neutral
    "I have three favorites aboard. One talks too much.": "", // contact · idle · boredom
    "It is quieter when you are quiet. I do not like it.": "", // contact · idle · embarrassment
  };

  // polaco: `npm run textos pl` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const pl = {
  };

  // alemán: `npm run textos de` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const de = {
  };

  // francés: `npm run textos fr` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const fr = {
  };

  // japonés: `npm run textos ja` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const ja = {
  };

  // The languages of the game. The English text is the key: `tr('Start game')` gives it back in the language chosen, or as it is when nobody has translated it.
  // A text is always a whole sentence, with gaps: `{name}` is filled with a value, and `{n:ship|ships}` chooses by it. A number chooses the form of the plural (as many forms as each
  // language has: one in Japanese, three in Polish); 'hero' or 'heroine', the first or the second, for what changes with who is spoken to.
  // It imports nothing but the tables, so that any folder can use it. What is in data/ and story/ is translated all at once by screens/texts.js.
  const TABLES = { en: {}, es, pl, de, fr, ja, xx: {} };
  const LANGS = { en: 'English', es: 'Español', pl: 'Polski', de: 'Deutsch', fr: 'Français', ja: '日本語' };
  // The ones that the player can choose: only what is whole (tests/lang.test.js). To open a language, add it here.
  const READY = ['en'];
  // Not a language: every text longer, with accents and between marks. What is seen without marks is not translated, and what does not fit will not fit in German.
  const TRIAL = 'xx';
  let now = 'en', table = TABLES.en, plural = new Intl.PluralRules('en'), number = new Intl.NumberFormat('en-US'), share = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });
  const lang = () => now, tag = () => now === TRIAL ? 'en' : now, size = id => Object.values(TABLES[id]).filter(Boolean).length;
  function speakIn(id) {
    now = id in TABLES ? id : 'en'; table = TABLES[now]; const t = tag(); plural = new Intl.PluralRules(t); const area = t === 'en' ? 'en-US' : t; number = new Intl.NumberFormat(area); share = new Intl.NumberFormat(area, { style: 'percent', maximumFractionDigits: 1 }); return now;
  }
  // The one that was saved; if there is none, the one of the computer when it is ready.
  const guess = (saved, theirs = []) => saved in TABLES ? saved : theirs.map(l => String(l).slice(0, 2).toLowerCase()).find(l => READY.includes(l)) || 'en';
  const num = n => number.format(n), pct = n => share.format(n);

  const ORDER = ['one', 'few', 'many', 'other'], GAP = /\{(\w+)(?::([^{}]*))?\}/g, DIGITS = /\d+(?:\.\d+)?/g;
  // Which of the forms: the ones that this language has, in the order of ORDER. A language with a single form writes no bars.
  const formOf = (v, n) => { if (typeof v !== 'number') return v === 'heroine' ? 1 : 0; const has = ORDER.filter(k => plural.resolvedOptions().pluralCategories.includes(k)), i = has.indexOf(plural.select(v)); return Math.min(n - 1, i < 0 ? n - 1 : i); };
  const fill = (text, v) => v ? text.replace(GAP, (all, key, forms) => { if (!(key in v)) return all; if (forms == null) return typeof v[key] === 'number' ? num(v[key]) : v[key]; const f = forms.split('|'); return f[formOf(v[key], f.length)]; }) : text;
  // A text of the data with its numbers taken out: «+12% damage» and «+15% damage» are the same one to translate, «+{1}% damage».
  const mould = text => { let i = 0; return text.replace(DIGITS, () => `{${++i}}`); };
  const numbers = text => Object.fromEntries((text.match(DIGITS) || []).map((d, i) => [i + 1, Number(d)]));
  const ACCENTS = { a: 'á', e: 'ë', i: 'î', o: 'ö', u: 'ü', c: 'ç', n: 'ñ', s: 'ś', z: 'ż', A: 'Â', E: 'É', I: 'Î', O: 'Ø', U: 'Ü', C: 'Ç', N: 'Ñ', S: 'Š', Z: 'Ż' };
  const disguise = text => `⟦${text.replace(/<[^>]*>|\{[^{}]*\}|&\w+;|[a-zA-Z]/g, m => m.length > 1 ? m : ACCENTS[m] || m)}${'·'.repeat(Math.ceil(text.replace(/<[^>]*>|\{[^{}]*\}/g, '').length * .35))}⟧`;
  const seek = (text, v) => { if (table[text]) return fill(table[text], v); if (!/\d/.test(text)) return null; const t = table[mould(text)]; return t ? fill(t, { ...v, ...numbers(text) }) : null; };
  // When the same English word is two things, a note behind it tells them apart: `tr('Open§region')`. The note is never seen.
  const bare = text => text.split('§')[0];
  function tr(text, v) { if (!text || now === 'en') return fill(bare(text || ''), v); if (now === TRIAL) return fill(disguise(bare(text)), v); return seek(text, v) ?? fill(bare(text), v); }
  // What a level gives: «+2 lasers, +20% damage». Whole if it is known, and if not, each part on its own.
  const stat = text => now === 'en' || !text ? text || '' : now === TRIAL ? disguise(text) : seek(text) ?? text.split(', ').map(q => tr(q)).join(', ');
  // The first sentence of a text.
  const first = text => text.split(/(?<=\.)\s+|(?<=。)/)[0].replace(/[.。]$/, '');

  exports.LANGS = LANGS;
  exports.READY = READY;
  exports.TRIAL = TRIAL;
  exports.first = first;
  exports.guess = guess;
  exports.lang = lang;
  exports.num = num;
  exports.pct = pct;
  exports.size = size;
  exports.speakIn = speakIn;
  exports.stat = stat;
  exports.tr = tr;

}));
