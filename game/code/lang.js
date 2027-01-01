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
    "Objective": "Objetivo",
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
    "The picture is back": "Ya vuelve a verse",
    "The graphics card has dropped the picture. Painting it again…": "La tarjeta gráfica ha perdido la imagen. Pintándola otra vez…",
    "The graphics card does not answer. Close the whole browser and open it again.": "La tarjeta gráfica no contesta. Cierra el navegador entero y vuelve a abrirlo.",
    "Buttons saved": "Botones guardados",
    "Progress reset": "Progreso borrado",
    "Gamepad disconnected": "Mando desconectado",
    "Gamepad connected": "Mando conectado",
    "Gamepad connected. If a button is wrong, change it in Gamepad": "Mando conectado. Si algún botón no cuadra, cámbialo en Mando",
    "{ship} has joined the hangar": "{ship} se une al hangar",
    "The game could not start. Try Chrome, Edge or Firefox.": "El juego no ha podido arrancar. Prueba con Chrome, Edge o Firefox.",
    "Presents": "Presenta",
    "The Approach": "La Aproximación",
    "Press any button": "Pulsa cualquier botón",
    "Loading…": "Cargando…",
    "Creative Director": "Director creativo",
    "Game Design Director": "Director de diseño de juego",
    "Narrative Director": "Director narrativo",
    "Art Director": "Director de arte",
    "Programming": "Programación",
    "Sound Design": "Diseño de sonido",
    "Aboard": "A bordo",
    "Music": "Música",
    "With recordings and typefaces by {list}": "Con grabaciones y tipografías de {list}",
    "Thank you for playing": "Gracias por jugar",
    "Year {n}": "Año {n}",
    "Go on": "Seguir",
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
    "{n} {n:shower|showers}": "{n} {n:ducha|duchas}",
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
    "The music is off": "La música está apagada",
    "Locked§theme": "Bloqueado",
    "Theme": "Tema",
    "It opens the first time that you hear it in a run.": "Se abre la primera vez que lo oyes en una partida.",
    "First heard in: {place}": "Oído por primera vez en: {place}",
    "Stop": "Parar",
    "Listen": "Escuchar",
    "{n} / {all} found§theme": "{n} / {all} descubiertos",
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
    "Home": "Casa",
    "The Captain's Order": "La orden del capitán",
    "One Box": "Una casilla",
    "Last checkpoint: {n} {n:credit|credits}": "Último punto de control: {n} {n:crédito|créditos}",
    "Start the region again": "Empezar otra vez la región",
    "Story mode": "Modo historia",
    "Who you are, and where it begins": "Quién eres, y por dónde empieza",
    "Who you are": "Quién eres",
    "You are": "Eres",
    "“{text}”": "«{text}»",
    "Your story: {name}": "Tu historia: {name}",
    "Chapter one": "Capítulo uno",
    "Chapters": "Capítulos",
    "Each chapter opens when you finish the one before, with everything you decided until then.": "Cada capítulo se abre al terminar el anterior, con todo lo que decidiste hasta entonces.",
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
    "For testing: ships, workshop, story and records go back to nothing": "Para pruebas: naves, taller, historia y récords vuelven a cero",
    "Reset progress": "Borrar progreso",
    "For testing: any boss, with any ship and equipment": "Para pruebas: cualquier jefe, con cualquier nave y equipo",
    "Developer": "Desarrollador",
    "Quit": "Salir",
    "The <b>Prosperity</b> vanished six months ago. Its signal is back, on the far side of the storm. Reach the freighter.": "El <b>Prosperity</b> desapareció hace seis meses. Su señal ha vuelto, al otro lado de la tormenta. Llega hasta el carguero.",
    "Starting weapons": "Armas iniciales",
    "Starting weapon": "Arma inicial",
    "Special power": "Poder especial",
    "Version {v}": "Versión {v}",
    "Reset progress?": "¿Borrar progreso?",
    "Every ship you have unlocked, the workshop, your {n} {n:core|cores}, the story, missions, secrets and records go back to nothing. It cannot be undone.": "Todas las naves que has desbloqueado, el taller, tus núcleos ({n}), la historia, las misiones, los secretos y los récords vuelven a cero. No se puede deshacer.",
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
    "“Call me after the gate.”": "«Llamadme al pasar la puerta.»",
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
    "Floating archive": "Archivo a la deriva",
    "Garden in orbit": "Jardín en órbita",
    "A very polite beacon": "Una baliza muy educada",
    "A favor": "Un favor",
    "Launch with curtains": "Lanzadera con cortinas",
    "Emergency room": "Sala de emergencias",
    "After Corvane": "Tras Corvane",
    "The way out": "La salida",
    "A night off": "Una noche libre",
    "The last door": "La última puerta",
    "End of the run": "Fin de la partida",
    "An extra stage, and back": "Una fase extra, y vuelta",
    "It leads somewhere else": "Lleva a otro sitio",
    "It was inside": "Estaba dentro",
    "The next stage": "La próxima fase",
    "Go deeper": "Seguir hacia dentro",
    "DANGER": "PELIGRO",
    "Button {n}": "Botón {n}",
    "The credits": "Los créditos",
    "Look for somewhere quieter": "Busca un sitio más tranquilo",
    "Follow the voices": "Sigue las voces",
    "Go with them": "Ve con ellos",
    "Go to the window": "Ve a la ventana",
    "Go to the lights": "Ve hacia las luces",
    "Go to the candle": "Ve hacia la vela",
    "Stay beside the lever until it gives": "Quédate junto a la palanca hasta que ceda",
    "The lever": "La palanca",
    "Go to the lamp": "Ve hacia la lámpara",
    "Go and look": "Ve a mirar",
    "Follow the amber light": "Seguid la luz ámbar",
    "Follow the light to the index": "Sigue la luz hasta el índice",
    "Shoot the index to burn it, or fly away and leave it whole": "Dispara al índice para quemarlo, o aléjate y déjalo entero",
    "Go to the clearing": "Id al claro",
    "Engines off. Let it go by": "Motores apagados. Deja que pase",
    "It goes by": "Está pasando",
    "Go to the ship with its lights on": "Ve a la nave que tiene las luces encendidas",
    "Be at the Prosperity before midnight": "Llega al Prosperity antes de medianoche",
    "Free until midnight. Beside the Prosperity the hours go by sooner": "Libre hasta medianoche. Junto al Prosperity las horas pasan antes",
    "The same day again. Free until nightfall, when somebody will ask for something": "El mismo día otra vez. Libre hasta que anochezca: entonces alguien pedirá algo",
    "Until {h}": "Hasta las {h}",
    "Midnight": "Medianoche",
    "Nightfall": "Anochecer",
    "Go to the Prosperity": "Ve al Prosperity",
    "Take Ivo to the big light, or go to the Prosperity and leave it": "Lleva a Ivo hasta la luz grande, o ve al Prosperity y déjala",
    "Take Hask to the big light, or go to the Prosperity and leave it": "Lleva a Hask hasta la luz grande, o ve al Prosperity y déjala",
    "Stay beside the Prosperity to plug its box in, or fly away": "Quédate junto al Prosperity para enchufar su caja, o aléjate",
    "Staying": "Quedándote",
    "Plugging it in": "Enchufándola",
    "Go down to the light, or leave by the portal": "Baja hasta la luz, o sal por el portal",
    "Patrol the station until somebody calls": "Patrulla la estación hasta que llame alguien",
    "Next call": "Próxima llamada",
    "Answer the call": "Contesta a la llamada",
    "Help one of them: fly beside Shuttle Nine {a}/3, or hold at the repeater {b}/3": "Ayuda a uno de los dos: vuela junto a la Lanzadera Nueve {a}/3, o aguanta en el repetidor {b}/3",
    "Repeater": "Repetidor",
    "The station is coming apart: hold on until the gate opens": "La estación se cae a pedazos: aguanta hasta que se abra la puerta",
    "Enter the gate": "Entra en la puerta",
    "Follow the beacon": "Sigue la baliza",
    "Follow the beat": "Sigue el latido",
    "Enter the portal": "Entra en el portal",
    "Fly to the lights to save them, or up to Corvane to go after him": "Vuela hasta las luces para salvarlas, o sube hacia Corvane para ir tras él",
    "They let us by": "Nos dejan pasar",
    "Go through the thorns": "Cruza las espinas",
    "Shoot the thorns to clear the way": "Dispara a las espinas para abrirte paso",
    "Keep firing": "Sigue disparando",
    "Leave by the way out, or kill the heart": "Sal por la salida, o mata al corazón",
    "Go to the door": "Ve a la puerta",
    "Follow the light": "Sigue la luz",
    "Go to the capsule that is going out": "Ve a la cápsula que se está apagando",
    "Go to the lamp of the temple": "Ve a la lámpara del templo",
    "Shoot the lamp to put it out, or fly away and leave it on": "Dispara a la lámpara para apagarla, o aléjate y déjala encendida",
    "Go to the light on the rock": "Ve a la luz que hay sobre la roca",
    "Go after the light": "Ve tras la luz",
    "Hold down the green button to open the capsule, or stay beside the light on the rock: it will cost you {best}": "Mantén pulsado el botón verde para abrir la cápsula, o quédate junto a la luz de la roca: te costará {best}",
    "Handing it over": "Entregándolo",
    "Follow the warmth to the heart of the hive": "Sigue el calor hasta el corazón de la colmena",
    "Shoot the heart to break it, or fly away and leave it": "Dispara al corazón para romperlo, o aléjate y déjalo",
    "Follow the voices to the crystal": "Sigue las voces hasta el cristal",
    "Shoot the crystal to break it, or fly away and leave it": "Dispara al cristal para romperlo, o aléjate y déjalo",
    "Find those who sleep: follow the beacon": "Busca a quienes duermen: sigue la baliza",
    "Stay beside them until they wake": "Quédate a su lado hasta que despierten",
    "Waking them": "Despertándolos",
    "Go to the great light of the frozen ships": "Ve hacia la gran luz de las naves heladas",
    "A launch is coming: let it reach you": "Viene una lancha: deja que te alcance",
    "Somebody is about to call: hold on": "Alguien está a punto de llamar: aguanta",
    "The launch": "La lancha",
    "Shoot the light to put it out, or fly away and leave it on": "Dispara a la luz para apagarla, o aléjate y déjala encendida",
    "Wait for the way out to open": "Espera a que se abra la salida",
    "Shoot it to put it out, or fly away and leave it": "Dispárale para apagarla, o aléjate y déjala",
    "The best thing on board": "Lo mejor que hay a bordo",
    "Stay beside the capsule to save it: it will cost you {best}. Or fly away": "Quédate junto a la cápsula para salvarla: te costará {best}. O aléjate",
    "The call ends": "La llamada se corta",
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
    "Hurts whatever comes close and weakens the shots that hit you.": "Daña a todo lo que se acerca y debilita los disparos que te dan.",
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
    "Aegis of the Veil": "Égida del Velo",
    "Shots may die at the edge of the field, without touching the ship.": "Los disparos pueden morir en el borde del campo, sin tocar la nave.",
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
    "A huge field that also slows. Shots hurt {1}% less.": "Un campo enorme que además frena. Los disparos dañan un {1} % menos.",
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
    "more damage": "más daño",
    "faster. Shots hurt {1}% less": "más rápido. Los disparos dañan un {1} % menos",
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
    "{1}% of the shots die": "Muere el {1} % de los disparos",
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
    "Sea of Glass": "Mar de Vidrio",
    "The tide went out and the light stayed.": "Se fue la marea y se quedó la luz.",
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
    "The Hollow Choir": "El Coro Hueco",
    "The stones remember a song. Do not listen.": "Las piedras recuerdan una canción. No la escuches.",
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
    "The Reliquary": "El Relicario",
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
    "Linden": "Linden",
    "Odile": "Odile",
    "Bram": "Bram",
    "Caelis": "Caelis",
    "Lisa Park": "Lisa Park",
    "Vashti": "Vashti",
    "Setsu": "Setsu",
    "Imani": "Imani",
    "Eventide": "Eventide",
    "Leandro": "Leandro",
    "Varga": "Varga",
    "Nyx": "Nyx",
    "Celestia": "Celestia",
    "Captain Okoro": "Capitana Okoro",
    "Unknown Contact": "Contacto desconocido",
    "Commander Corvane": "Comandante Corvane",
    "Matriarch Sorrel": "Matriarca Sorrel",
    "Station": "Estación",
    "Beacon": "Baliza",
    "Lamp": "Lámpara",
    "Crystal": "Cristal",
    "Chamberlain": "Chambelán",
    "The network": "La red",
    "Airlock": "Esclusa",
    "Emergency channel": "Canal de emergencia",
    "Woman on the dock": "Mujer del muelle",
    "Somebody": "Alguien",
    "Dock nine": "Muelle nueve",
    "One of them": "Uno",
    "The other one": "El otro",
    "One": "Uno",
    "Two": "Dos",
    "Dead Reckoning": "A estima",
    "Three": "Tres",
    "A Name for It": "Ponerle nombre",
    "Four": "Cuatro",
    "Day One": "Día uno",
    "Five": "Cinco",
    "The Signature": "La firma",
    "Six": "Seis",
    "A Favor": "Un favor",
    "Seven": "Siete",
    "Two Chairs": "Dos sillas",
    "Eight": "Ocho",
    "14:26": "14:26",
    "Four and a Half": "Cuatro y medio",
    "Fumes": "En reserva",
    // ── The story ──
    "Time: 14:27.": "Hora: 14:27.",
    "Crew: {crew}.": "Tripulación: {crew}.",
    "SHIP'S LOG. Captain {me} Marrow.": "DIARIO DE A BORDO. Capitán {me} Marrow.",
    "SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.": "DIARIO DE A BORDO. Capitán ~{me}~ *{mate}* Marrow.",
    "a hundred and three years": "ciento tres años",
    "~103~ pending confirmation": "~103~ pendiente de confirmar",
    "Cargo: one box. Sender: blank. Recipient: blank.": "Carga: una caja. Remitente: en blanco. Destinatario: en blanco.",
    "Paid up front, which ~is great~ *worries me.*": "Nos han pagado por adelantado, ~qué majos~ *y no me gusta.*",
    "Paid up front, which ~worries me~ *is great.*": "Nos han pagado por adelantado, ~y no me gusta~ *qué majos.*",
    "Time: 14:27. ~Still.~ *Again.*": "Hora: 14:27. ~Todavía.~ *Otra vez.*",
    "Crew: two. Cargo: one box, ~one robot.~": "Tripulación: dos. Carga: una caja, ~un robot.~",
    "#CREW: THREE. I COUNTED.#": "#TRIPULACIÓN: TRES. LO HE CONTADO.#",
    "Cargo: one box. It purrs.": "Carga: una caja. Ronronea.",
    "Destination: home. Distance: {far}": "Destino: casa. Distancia: {far}",
    "I have proposed that we stop writing down the time. They told me that it gets written down in case it changes.": "He propuesto dejar de apuntar la hora. Me han dicho que se apunta por si cambia.",
    "I counted twice. The first time I was one short, and it was me.": "He contado dos veces. La primera me salía uno menos, y era yo.",
    "The form asks for the distance. I said so at the table, and everybody started talking about the food.": "El formulario pide la distancia. Lo he dicho en la mesa y todo el mundo se ha puesto a hablar de la comida.",
    "Crew: {crew}, and one more.": "Tripulación: {crew}, y una más.",
    "Cargo: one box. ~It purrs.~ It coughs.": "Carga: una caja. ~Ronronea.~ Tose.",
    "Do not throw away the cup.": "No tiréis la taza.",
    "I have counted. There is not one more.": "He contado. No hay ninguna más.",
    "This page was written already when I went to write it. It is my handwriting. I had done it very well, so I left it.": "Esta página estaba escrita cuando he ido a escribirla. Es mi letra. Me había quedado muy bien, así que la he dejado.",
    "{me} wrote it by hand. I asked whether I should make a clean copy, and I was told no.": "Lo ha escrito {me} a mano. He preguntado si lo pasaba a limpio y me han dicho que no.",
    "I crossed it out myself. It is the first time that I cross out something that is true. I looked for a form for that, and I looked for quite a while.": "Lo he tachado yo. Es la primera vez que tacho una cosa que es verdad. He buscado un formulario para eso, y he buscado un buen rato.",
    "Four people have come to look at the gap. None of them asked. All of them said good night, and it is not night.": "Han venido cuatro personas a mirar el hueco. Ninguna ha preguntado. Todas han dado las buenas noches, y no es de noche.",
    "Fault: none. It does not start.": "Avería: ninguna. No arranca.",
    "Fuel: it does not use any.": "Combustible: no usa.",
    "I looked up in the manual what to do when it does not start and there is no fault. It says \"wait.\" It does not say what for.": "He mirado en el manual qué se hace cuando no arranca y no hay avería. Pone «espere». No pone a qué.",
    "That is what we all thought about the box. It is just that it had never run out on us.": "Eso es lo que creíamos todos de la caja. Es que nunca se nos había acabado.",
    "Gates: ~four~ three.": "Puertas: ~cuatro~ tres.",
    "There is a line on the pearl now. Lisa says that it is normal. She says it looking somewhere else.": "A la perla le ha salido una raya. Lisa dice que es normal. Lo dice mirando a otro lado.",
    "They asked me whether it bores me to always count the same people. I told them that it is the good part.": "Me han preguntado si no me aburre contar siempre a los mismos. Les he dicho que es la parte buena.",
    "Nobody corrected the name today. I left the page open all night, just in case.": "Hoy no han corregido el nombre. He dejado la página abierta toda la noche, por si acaso.",
    "Gates: ~three~ two.": "Puertas: ~tres~ dos.",
    "Informant: unknown. Tall. In a costume.": "Informante: desconocido. Alto. Con disfraz.",
    "I have been asked not to add anything. I add that I have been asked.": "Me han pedido que no añada nada. Añado que me lo han pedido.",
    "Somebody has consulted the archive from outside. They asked for one card only. Number thirty-two.": "Alguien ha consultado el archivo desde fuera. Ha pedido una sola ficha. La treinta y dos.",
    "Gates: ~two~ one.": "Puertas: ~dos~ una.",
    "Destination: ~home~ inside.": "Destino: ~casa~ dentro.",
    "Place: the esophagus.": "Lugar: el esófago.",
    "I asked. They told me to put \"a place,\" period. There is no place called \"a place, period.\"": "Lo he preguntado. Me han dicho que ponga «lugar» y punto. No hay ningún lugar que se llame «lugar y punto».",
    "Nobody has corrected this line. I waited.": "Nadie ha corregido esta línea. He esperado.",
    "Time: 14:26.": "Hora: 14:26.",
    "Gates: none. It was this one.": "Puertas: ninguna. Era esta.",
    "Destination: to be decided.": "Destino: por decidir.",
    "Crew: everyone.": "Tripulación: todos.",
    "I tapped the clock a few times. It is working.": "He dado unos golpecitos al reloj. Va bien.",
    "I have not counted them.": "No los he contado.",
    "I crossed out a name myself, in case it helped. I have been asked not to do it again. By both of them.": "He tachado yo un nombre, por si servía. Me han pedido que no vuelva a hacerlo. Los dos.",
    "Chapter {n}": "Capítulo {n}",
    "Picked up": "La cogió",
    "Let it ring": "La dejó sonar",
    "Said nothing": "No dijo nada",
    "Who signs": "Quién firma",
    "A call from Hask": "Una llamada de Hask",
    "Two calls for help": "Dos llamadas de socorro",
    "Shuttle Nine": "La Lanzadera Nueve",
    "The repeater": "El repetidor",
    "Neither": "Ninguna",
    "Two portals": "Dos portales",
    "The belt": "El cinturón",
    "The graveyard": "El cementerio",
    "The light": "La luz",
    "Broke it": "La rompió",
    "Left it on": "La dejó encendida",
    "Corvane asks how": "Corvane pregunta cómo",
    "The truth": "La verdad",
    "A lie": "Una mentira",
    "An open line": "Una línea abierta",
    "Those who sleep in wax": "Los que duermen en cera",
    "Opened the capsules": "Abrió las cápsulas",
    "Left the queen with them": "Dejó a la reina con ellos",
    "The last conversations": "Las últimas conversaciones",
    "Left them talking": "Las dejó hablando",
    "A hundred and three": "Ciento tres",
    "Wrote it down": "Lo apuntó",
    "Hid it": "Lo ocultó",
    "What was said last night": "Lo que se dijo anoche",
    "Asked": "Preguntó",
    "Let it be": "Lo dejó estar",
    "What Ivo asks for": "Lo que pide Ivo",
    "What Hask asks for": "Lo que pide Hask",
    "Went for them": "Fue a por ellos",
    "Did not go": "No fue",
    "The box of the Prosperity": "La caja del Prosperity",
    "Plugged it in": "La enchufó",
    "Left it alone": "No la tocó",
    "Two credits": "Dos créditos",
    "Went down for it": "Bajó a por ella",
    "Left it calling": "La dejó llamando",
    "Whose signature it is": "De quién es la firma",
    "Somebody else's": "De otra persona",
    "Both of ours": "De los dos",
    "The index": "El índice",
    "Burned it": "Lo quemó",
    "Left it whole": "Lo dejó entero",
    "A door, further on": "Una puerta, más adelante",
    "Promised to close it": "Prometió cerrarla",
    "Refused": "Se negó",
    "A question he owes": "Una pregunta que debe",
    "Asked it": "La hizo",
    "Kept it": "Se la guardó",
    "A hundred and twelve": "Ciento doce",
    "Gave the best thing on board": "Dio lo mejor que llevaba",
    "Somebody is home": "Hay alguien en casa",
    "Turned it off": "Lo apagó",
    "It is not for you": "No es para ti",
    "Opened it": "Lo abrió",
    "Did not look": "No miró",
    "Over the intercom": "Por el intercomunicador",
    "Said their own": "Dijo la suya",
    "Changed the subject": "Cambió de tema",
    "Let it go on": "Dejó que siguiera",
    "At dinner time": "A la hora de cenar",
    "What gets said": "Lo que se dice",
    "Said the worst thing": "Dijo lo peor",
    "Took it": "Lo encajó",
    "Eleven lights": "Once luces",
    "Went for the capsules": "Fue a por las cápsulas",
    "Went after Corvane": "Fue a por Corvane",
    "The other thirty-two": "Los otros treinta y dos",
    "Woke them": "Los despertó",
    "Left them asleep": "Los dejó dormidos",
    "Left it beating": "Lo dejó latiendo",
    "Stopped it": "Lo paró",
    "A call to Hask": "Una llamada a Hask",
    "Called him": "Lo llamó",
    "Did not call": "No llamó",
    "Two doors": "Dos puertas",
    "The one that sounds": "La que suena",
    "The one that does not": "La que no suena",
    "There is a question that you have never asked him. It is written on a piece of paper, folded, in the kitchen drawer. He has seen it. He hasn't opened it. That night he turns off the engine of his ship and crosses the forty meters.": "Hay una pregunta que no le habéis hecho nunca. Está escrita en un papel, doblada, en el cajón de la cocina. La ha visto. No la ha abierto. Esa noche apaga el motor de su nave y cruza los cuarenta metros.", // contact · fear
    "You make coffee for her. She takes it without looking. She stops. \"What?\" \"Nothing. It's just that I didn't know you were going to make it for me.\"": "Le preparáis el café. Lo coge sin mirar. Se para. «¿Qué?» «Nada. Que no sabía que me lo ibas a hacer.»", // lisa · surprise
    "\"Last one to the door…\" You get there at the same time. He is left without the rest of the sentence. It is the first time.": "«El último en llegar a la puerta…» Llegáis a la vez. Se queda sin frase. Es la primera vez.", // ivo · embarrassment
    "There are eight plates. He puts yours in the place next to his, which is a place now.": "Hay ocho platos. Pone el tuyo en el sitio de al lado del suyo, que ahora es un sitio.", // hask · complicity
    "She doesn't say anything. The next morning there is a flower behind your ear, and nobody has put it there.": "No dice nada. A la mañana siguiente tenéis una flor detrás de la oreja, y no os la ha puesto nadie.", // linden · complicity
    "\"You're nervous.\" \"No.\" \"One of us is.\" \"It's you.\" \"…Oh.\"": "«Estás {me:nervioso|nerviosa}.» «No.» «Uno de los dos lo está.» «Eres tú.» «…Ah.»", // caelis · embarrassment
    "She takes apart your alarm clock, the lamp and one boot. She doesn't find what she is looking for. She looks at you. \"There are no plans for you,\" she says, and it sounds like the most beautiful thing she has ever said.": "Os desmonta el despertador, la lámpara y una bota. No encuentra lo que busca. Os mira. «Vosotros no tenéis planos», dice, y parece la cosa más bonita que ha dicho en su vida.", // setsu · embarrassment
    "There is a form for this. It is forbidden. She fills it in by hand, in triplicate, in very clear handwriting, and eats the three copies.": "Hay un impreso para esto. Está prohibido. Lo rellena a mano, por triplicado, con letra muy clara, y se come las tres copias.", // imani · complicity
    "Good evening, hull. Ooh, look at you. Turn around for me. Slowly.": "Buenas noches, casco. Uy, pero mírate. Date la vuelta. Despacito.", // lost · kryllian · flirtation
    "…Me?": "…¿Yo?", // lost · hero · embarrassment
    "…What? Nothing. Mind the lamp.": "…¿Qué? Nada. Cuidado con la lámpara.", // lost · kryllian · embarrassment
    "{K}? Are we dead?": "¿{K}? ¿Estamos muertos?", // lost · heroine · fear
    "You are between one 14:27 and the next. It is quiet. I get a lot done.": "Estáis entre unas 14:27 y las siguientes. Es tranquilo. Aquí me cunde mucho.", // lost · kryllian · boredom
    "Who are you?": "¿Quién eres?", // lost · heroine · neutral
    "Asleep, I think.": "Una que está dormida, creo.", // lost · kryllian · embarrassment
    "When the clock goes back, everything I fix comes undone. Gate metal doesn't. Show me your tokens.": "Cuando el reloj vuelve atrás, todo lo que arreglo se deshace. El metal de las puertas, no. Enseñadme las fichas.", // lost · kryllian · neutral
    "And what does it cost?": "¿Y cuánto cuesta?", // lost · hero · complicity
    "All of them.": "Todas.", // lost · kryllian · complicity
    "You came back, hull. Did you miss my hands, eh? Of course you did.": "Has vuelto, casco. ¿Echabas de menos mis manos, eh? Claro que sí.", // lost · kryllian · flirtation
    "We've been here before?": "¿Ya hemos estado aquí?", // lost · heroine · surprise
    "You never remember. She does.": "Nunca os acordáis. Ella sí.", // lost · kryllian · boredom
    "The ship remembers?": "¿La nave se acuerda?", // lost · hero · surprise
    "Everywhere I put the good metal.": "En todos los sitios donde le puse metal del bueno.", // lost · kryllian · flirtation
    "Who flew this? No. Don't raise your hands. Both of you.": "¿Quién pilotaba? No. No levantéis la mano. Los dos.", // lost · kryllian · fury
    "There was a wall.": "Había una pared.", // lost · hero · embarrassment
    "There is always a wall.": "Siempre hay una pared.", // lost · kryllian · boredom
    "Shh, hull. They are leaving soon.": "Chis, casco. Que ya se van.", // lost · kryllian · flirtation
    "We can hear you.": "Te estamos oyendo.", // lost · heroine · surprise
    "So. This wall. Was it thick?": "Bueno. Esa pared. ¿Era gorda?", // lost · kryllian · embarrassment
    "Nice place. Is that a bed?": "Bonito sitio. ¿Eso es una cama?", // lost · hero · laughter
    "It is a workbench.": "Es un banco de trabajo.", // lost · kryllian · boredom
    "It has a pillow.": "Tiene almohada.", // lost · hero · complicity
    "That is for the drill.": "Es para el taladro.", // lost · kryllian · embarrassment
    "The drill has a pillow?": "¿El taladro tiene almohada?", // lost · heroine · surprise
    "…Screws. Let us talk about screws.": "…Tornillos. Hablemos de tornillos.", // lost · kryllian · embarrassment
    "Easy, engine. I know. This time I will not stop before you do.": "Tranquilo, motor. Ya lo sé. Esta vez no paro antes que tú.", // lost · kryllian · flirtation
    "Should we come back later?": "¿Volvemos luego?", // lost · hero · laughter
    "…I stopped once. It was doing so well.": "…Una vez paré. Con lo bien que iba.", // lost · kryllian · sadness
    "Who was?": "¿Quién iba bien?", // lost · heroine · neutral
    "Nobody. Hold the light.": "Nadie. Sujeta la luz.", // lost · kryllian · neutral
    "You are not broken.": "No venís rotos.", // across · kryllian · surprise
    "First time today.": "Por primera vez hoy.", // across · hero · laughter
    "You are crossing. With the gates shut.": "Estáis cruzando. Con las puertas cerradas.", // across · kryllian · fear
    "Is that bad?": "¿Eso es malo?", // across · heroine · fear
    "Give me your tokens. And don't brake.": "Dadme las fichas. Y no frenéis.", // across · kryllian · neutral
    "New scratches, hull? Somebody has been rough with you, eh? Poor thing.": "¿Arañazos nuevos, casco? ¿Quién ha sido tan bruto contigo, eh? Pobrecito.", // across · kryllian · flirtation
    "Several somebodies.": "Varios brutos.", // across · hero · embarrassment
    "They are in order. You have come further.": "Van en orden. Habéis llegado más lejos.", // across · kryllian · complicity
    "14:27. Everything I fixed is broken again.": "Las 14:27. Todo lo que había arreglado está roto otra vez.", // lost · kryllian · sadness
    "Sorry.": "Perdón.", // lost · hero · embarrassment
    "Not this weld. This one held.": "Esta soldadura no. Esta ha aguantado.", // lost · kryllian · surprise
    "What did you use?": "¿Qué usaste?", // lost · heroine · neutral
    "Gate metal. …I don't remember doing this one.": "Metal de las puertas. …No me acuerdo de haberla hecho.", // lost · kryllian · surprise
    "It's crooked. It's yours.": "Está torcida. Es tuya.", // lost · hero · complicity
    "Bring me more tokens.": "Traedme más fichas.", // lost · kryllian · embarrassment
    "Gate metal would hold. It doesn't care what time it is.": "El metal de las puertas aguantaría. A ese le da igual la hora que sea.", // lost · kryllian · neutral
    "We have tokens.": "Tenemos fichas.", // lost · heroine · neutral
    "Then I have a hammer.": "Pues yo tengo un martillo.", // lost · kryllian · complicity
    "14:27. And I had just got you so warm.": "Las 14:27. Con lo calentito que te tenía ya.", // lost · kryllian · flirtation
    "We missed you too.": "Nosotros también te hemos echado de menos.", // lost · hero · complicity
    "The soup. I was talking about the soup.": "La sopa. Lo decía por la sopa.", // lost · kryllian · embarrassment
    "Eat first. Then hammer.": "Primero, comer. Luego, martillo.", // lost · kryx · neutral
    "There is soup in my toolbox.": "Hay sopa en mi caja de herramientas.", // lost · kryllian · boredom
    "It is a good box.": "Es buena caja.", // lost · kryx · complicity
    "Open wide. Wider. …Ooh, there you are.": "Abre. Más. …Uy, ahí estás.", // lost · kryllian · flirtation
    "Not in front of the soup.": "Delante de la sopa, no.", // lost · kryx · fury
    "In front of what? …Is that onion?": "¿Delante de qué? …¿Eso es cebolla?", // lost · kryllian · embarrassment
    "You know it is onion.": "Sabes que es cebolla.", // lost · kryx · boredom
    "What was the last thing you heard?": "¿Qué fue lo último que oísteis?", // lost · kryllian · neutral
    "The alarm.": "La alarma.", // lost · heroine · neutral
    "Good. Not the brakes.": "Bien. Los frenos, no.", // lost · kryllian · sadness
    "I have filled in the form. Cause of damage: the captain.": "He rellenado el formulario. Causa de los daños: el capitán.", // lost · synthetic · neutral
    "I like your forms.": "Me gustan tus formularios.", // lost · kryllian · complicity
    "I was a machine until today. You said good morning to the pump. Not to me.": "Hasta hoy yo era una máquina. A la bomba le diste los buenos días. A mí, no.", // lost · synthetic · neutral
    "Nobody had introduced us.": "Es que no nos habían presentado.", // lost · kryllian · embarrassment
    "…Good morning.": "…Buenos días.", // lost · synthetic · embarrassment
    "Good morning.": "Buenos días.", // lost · kryllian · embarrassment
    "She will hold. I would like her to do more than hold.": "Aguantará. Pero yo quiero que haga algo más que aguantar.", // across · kryllian · flirtation
    "Is that a compliment?": "¿Eso es un piropo?", // across · hero · complicity
    "It is a measurement.": "Es una medida.", // across · kryllian · embarrassment
    "You have been in there with the engine for two hours.": "Llevas dos horas ahí dentro con el motor.", // across · heroine · neutral
    "Eleven. There are eleven kinds of knot.": "Once. Hay once clases de nudo.", // across · kryllian · embarrassment
    "Nobody asked about knots.": "Nadie ha preguntado por los nudos.", // across · hero · laughter
    "People never do.": "La gente nunca pregunta.", // across · kryllian · neutral
    "Breathe in, hull. …Ooh. Look how well it fits you, eh? Turn around. Again.": "Coge aire, casco. …Uy. Mira qué bien te queda, ¿eh? Date la vuelta. Otra vez.", // plate · flirtation
    "Thicker here. Nobody will see it. You will feel it.": "Aquí, más gordo. No lo verá nadie. Lo vais a notar.", // plate · neutral
    "Two millimeters more. That is a lot.": "Dos milímetros más. Eso es muchísimo.", // plate · complicity
    "Ooh. Do that again. …Did you hear that? That noise was for me.": "Uy. Hazlo otra vez. …¿Lo habéis oído? Ese ruido era para mí.", // gun · flirtation
    "You like that, trigger, eh? Easy. Easy. Let it come to you.": "Te gusta, ¿eh, gatillo? Tranquilo. Tranquilo. Deja que venga solo.", // gun · kryllian · flirtation
    "Excuse me?": "¿Perdona?", // gun · heroine · surprise
    "Caliber. I said caliber.": "El calibre. He dicho el calibre.", // gun · kryllian · embarrassment
    "The barrel was lying about its size.": "El cañón mentía sobre su tamaño.", // gun · boredom
    "Who wants to go faster, eh? You do. Yes, you do.": "¿Quién quiere ir más deprisa, eh? Tú. Sí, tú.", // engine · kryllian · flirtation
    "Who are you talking to?": "¿Con quién hablas?", // engine · hero · laughter
    "Nobody. Nice weather.": "Con nadie. Qué buen tiempo hace.", // engine · kryllian · embarrassment
    "We're in space.": "Estamos en el espacio.", // engine · hero · surprise
    "I put oil where nobody ever puts oil. Listen to her. Ooh, she is singing.": "Le he puesto aceite donde nadie pone nunca aceite. Oídla. Uy, está cantando.", // engine · flirtation
    "Don't thank me. Don't brake.": "No me deis las gracias. No frenéis.", // engine · fear
    "So clever now, eh? Say something smart to me. …Ooh. Naughty computer.": "Qué lista te has vuelto, ¿eh? Dime algo inteligente. …Uy. Qué descarada, computadora.", // mind · flirtation
    "It won't make you lucky. It will make you early.": "No os dará suerte. Os dará tiempo.", // mind · neutral
    "I have taught her to listen. Yes, engine. You.": "Le he enseñado a escuchar. Sí, motor. A ti.", // mind · complicity
    "Ooh, you like your {W}, eh? What a sexy noise when I plug you in. Yes, yes. I can tell.": "Uy, te gusta tu {W}, ¿eh? Mira qué ruido más sexy haces cuando te lo conecto. Sí, sí. Se te nota.", // arm · flirtation
    "Hold still, hull. It goes in with one click. …Oh, what a click.": "No te muevas, casco. Entra con un clic. …Ay, qué clic.", // arm · kryllian · flirtation
    "We can wait outside.": "Podemos esperar fuera.", // arm · hero · embarrassment
    "Outside of what? …Have you eaten?": "¿Fuera de dónde? …¿Habéis comido?", // arm · kryllian · embarrassment
    "There was a manual. I needed the paper.": "Había un manual. Me hizo falta el papel.", // arm · embarrassment
    "Look at you with your {W}. Who is dangerous now, eh? You are. Yes, you are.": "Mírate, con tu {W}. ¿Quién es peligrosa ahora, eh? Tú. Sí, tú.", // arm · flirtation
    "That is not enough metal.": "No hay metal bastante.", // boredom
    "Count them again. I did.": "Contadlas otra vez. Yo ya las he contado.", // neutral
    "Don't cry, engine. They will be back with more. They always come back to you.": "No llores, motor. Volverán con más. Siempre vuelven contigo.", // flirtation
    "No answer. I will write \"the captain\".": "No contesta. Pondré «el capitán».", // synthetic · neutral
    "Ha! That's me.": "¡Ja! Ese soy yo.", // hero · laughter
    "That is nobody, {K}.": "Ese no es nadie, {K}.", // heroine · boredom
    "Threshold Station, Dock Nine. State the name of the captain.": "Estación Threshold, muelle nueve. Nombre del capitán.", // dock · synthetic · neutral
    "{K} Marrow.": "{K} Marrow.", // dock · hero · complicity
    "{J} Marrow.": "{J} Marrow.", // dock · heroine · boredom
    "The form has one box.": "El formulario tiene una casilla.", // dock · synthetic · neutral
    "Then write small.": "Pues escribe pequeño.", // dock · heroine · neutral
    "One box, one captain.": "Una casilla, un capitán.", // dock · synthetic · neutral
    "What's it for, anyway?": "¿Y para qué la quieren?", // dock · hero · neutral
    "To know who answers if something happens.": "Para saber quién responde si pasa algo.", // dock · synthetic · neutral
    "Then put {K} Marrow.": "Entonces ponga {K} Marrow.", // dock · hero · neutral
    "Then put {J} Marrow.": "Entonces ponga {J} Marrow.", // dock · heroine · neutral
    "{J} Marrow. Captain.": "{J} Marrow. Capitana.", // dock · answer
    "Every time.": "Siempre igual.", // dock · hero · sadness
    "I'll let you honk the horn.": "Te dejo tocar la bocina.", // dock · heroine · complicity
    "Put his name. He's practiced the signature since he was nine.": "Ponga el suyo. Lleva ensayando la firma desde los nueve años.", // dock · answer
    "…Really?": "…¿De verdad?", // dock · hero · surprise
    "Sign before I change my mind.": "Firma, antes de que me arrepienta.", // dock · heroine · boredom
    "The captain has drawn a ship inside the box.": "Ha dibujado un barco dentro de la casilla.", // dock · synthetic · neutral
    "It's part of the signature.": "Es parte de la firma.", // dock · hero · embarrassment
    "{K} Marrow. Captain. I own the jacket.": "{K} Marrow. Capitán. La chaqueta es mía.", // dock · answer
    "You own a jacket.": "Es *una* chaqueta.", // dock · heroine · boredom
    "It has stripes.": "La chaqueta tiene galones.", // dock · hero · complicity
    "I sewed them on.": "Se los cosí yo.", // dock · heroine · boredom
    "Put her name. She'd only correct mine.": "Ponga el de ella. Si pone el mío, lo va a corregir.", // dock · answer
    "…Thank you.": "…Gracias.", // dock · heroine · surprise
    "It's \"Marrow\" with two Rs.": "Es con dos erres. Marrow.", // dock · heroine · complicity
    "Cargo, one crate. Sender, blank. Recipient, blank.": "Carga: una caja. Remitente, en blanco. Destinatario, en blanco.", // dock · synthetic · neutral
    "That's what I asked when they gave it to us.": "Eso mismo pregunté yo cuando nos la dieron.", // dock · heroine · boredom
    "And I said \"cool\", because they'd already paid.": "Y yo dije «qué bien», porque ya nos habían pagado.", // dock · hero · complicity
    "Where is it to be delivered?": "¿Dónde hay que entregarla?", // dock · synthetic · neutral
    "Other side of the gate. They said somebody would come for it.": "Al otro lado de la puerta. Dijeron que ya vendría alguien.", // dock · heroine · neutral
    "A crate without names requires a witness.": "Una caja sin nombres necesita un testigo.", // dock · synthetic · neutral
    "A witness to what?": "¿Testigo de qué?", // dock · hero · surprise
    "That it exists. There have been cases. This unit will board.": "De que existe. Ha habido casos. Subirá esta unidad.", // dock · synthetic · neutral
    "This unit counts two chairs and one captain.": "Esta unidad cuenta dos sillas y un capitán.", // dock · synthetic · neutral
    "It's a long story.": "Es una historia larga.", // dock · hero · embarrassment
    "It's a short story. He's wrong.": "Es cortísima. Está equivocado él.", // dock · heroine · boredom
    "Station security objects to the crate.": "La seguridad de la estación pone objeciones a la caja.", // dock · synthetic · neutral
    "Objects how?": "¿Qué objeciones?", // dock · heroine · neutral
    "With lasers.": "Láseres.", // dock · synthetic · neutral
    "You're late for lunch. Both of you.": "Llegáis tarde a comer. Los dos.", // hask · kryx · complicity
    "We're working, Hask.": "Estamos trabajando, Hask.", // hask · hero · embarrassment
    "I can hear the working. Who's flying?": "Ya oigo el trabajo. ¿Quién pilota?", // hask · kryx · neutral
    "The captain.": "El capitán.", // hask · heroine · complicity
    "That is not an answer and you know it. Did you eat?": "Eso no es una respuesta, y lo sabes. ¿Habéis desayunado?", // hask · kryx · laughter
    "Coffee.": "Un café.", // hask · hero · embarrassment
    "Nobody chews coffee.": "El café no se mastica.", // hask · kryx · boredom
    "I'm on the belt today, with the miners. I leave you two plates out. Call me after the gate.": "Hoy salgo al cinturón, con los mineros. Os dejo dos platos puestos. Llamadme al pasar la puerta.", // hask · kryx · neutral
    "Emergency operations, Captain Okoro, to all stations.": "Aquí la capitana Okoro, de emergencias, para todas las estaciones.", // okoro · captain · neutral
    "The gates are logging faults that haven't happened yet. Do not enter any of them.": "Las puertas están registrando averías que todavía no han ocurrido. No entren en ninguna.", // okoro · captain · fear
    "And please, keep your repeaters on. Without them, nobody hears this.": "Y no apaguen los repetidores, por favor, que sin ellos esto no llega a nadie.", // okoro · captain · neutral
    "The captain's report is on file as rejected.": "El aviso de la capitana consta como rechazado.", // okoro · synthetic · neutral
    "Why?": "¿Por qué?", // okoro · heroine · surprise
    "The date. A fault cannot be reported before it happens.": "Por la fecha. No se puede dar parte de una avería antes de que ocurra.", // okoro · synthetic · neutral
    "Who rejected it?": "¿Y quién lo ha rechazado?", // okoro · hero · neutral
    "The form.": "El formulario.", // okoro · synthetic · neutral
    "Two more notices. Shuttle Nine is adrift, with forty-one persons aboard.": "Otros dos avisos. La Lanzadera Nueve va a la deriva, con cuarenta y una personas.", // okoro · synthetic · neutral
    "And station security is shutting down the repeater.": "Y la seguridad de la estación está apagando el repetidor.", // okoro · synthetic · neutral
    "Those people are right there. I can see the windows.": "Esa gente está ahí mismo. Estoy viendo las ventanillas.", // okoro · hero · fear
    "Six hundred ships hear Okoro through that repeater. If it goes, they hear nothing.": "Por ese repetidor oyen a Okoro seiscientas naves. Si cae, no oyen nada.", // okoro · heroine · fear
    "I can't see those.": "A esas no las veo.", // okoro · hero · sadness
    "I know. That's why I'm telling you.": "Ya. Por eso te lo digo.", // okoro · heroine · neutral
    "Shuttle Nine is clear. Forty-one persons. They are waving.": "Lanzadera Nueve, a salvo. Cuarenta y una personas. Están moviendo la mano.", // shuttle · synthetic · neutral
    "They're waving at you! Wave back!": "¡Te están saludando! ¡Saluda!", // shuttle · hero · laughter
    "The repeater's gone quiet.": "El repetidor ya no se oye.", // shuttle · heroine · sadness
    "Six hundred ships confirm. Whoever is holding that repeater, thank you.": "Me confirman seiscientas naves. No sé quién está aguantando ese repetidor, pero gracias.", // repeater · captain · complicity
    "Shuttle Nine isn't answering.": "La Lanzadera Nueve no contesta.", // repeater · hero · sadness
    "I know.": "Ya lo sé.", // repeater · heroine · sadness
    "No assistance was rendered. The form does have a box for that.": "No se ha prestado ayuda. Para eso sí que hay casilla.", // neither · synthetic · neutral
    "Counteroffer. No.": "Contraoferta. No.", // surrender · hero · complicity
    "Station security has withdrawn its objection.": "La seguridad de la estación ha retirado sus objeciones.", // withdrawn · synthetic · neutral
    "We blew it up.": "Las hemos reventado.", // withdrawn · heroine · boredom
    "It is on file as withdrawn.": "Consta como retirada.", // withdrawn · synthetic · neutral
    "Okoro said not to enter the gates.": "Okoro ha dicho que no entremos en ninguna.", // gate · heroine · fear
    "Okoro isn't on an exploding dock!": "¡Okoro no está en un muelle que explota!", // gate · hero · fear
    "The crate is making a sound.": "La caja está haciendo un ruido.", // gate · synthetic · neutral
    "Since when?": "¿Desde cuándo?", // gate · heroine · surprise
    "Nine minutes.": "Nueve minutos.", // gate · synthetic · neutral
    "And you didn't say anything?": "¿Y no has dicho nada?", // gate · heroine · fury
    "There was no box for it.": "No había casilla.", // gate · synthetic · neutral
    "I… do not like the box.": "A mí… no me gusta la casilla.", // after · synthetic · fear
    "Did it just say \"I\"?": "¿Ha dicho «a mí»?", // after · hero · surprise
    "I did. Is that allowed?": "Lo he dicho. ¿Está permitido?", // after · synthetic · fear
    "It is on this ship.": "En esta nave, sí.", // after · heroine · complicity
    "Do you have a name?": "¿Tienes nombre?", // after · heroine · neutral
    "Fourteen.": "Catorce.", // after · synthetic · neutral
    "That's a number.": "Eso es un número.", // after · hero · neutral
    "It is mine.": "Es el mío.", // after · synthetic · complicity
    "The other ships have stopped. There are people in them.": "Las otras naves se han parado. Hay gente dentro.", // after · synthetic · fear
    "Are they…?": "¿Están…?", // after · hero · fear
    "Asleep. All of them, in the same second.": "Dormidos. Todos en el mismo segundo.", // after · synthetic · neutral
    "Then why not us?": "¿Y nosotros por qué no?", // after · heroine · neutral
    "The crate is still making the sound.": "La caja sigue haciendo el ruido.", // after · synthetic · surprise
    "No stations. No gates. There's nobody on the network.": "No hay estaciones. No hay puertas. No hay nadie en la red.", // after · heroine · fear
    "There's no network.": "No hay red.", // after · heroine · sadness
    "Who do you call when the network goes down?": "¿Y a quién se llama, cuando se cae la red?", // after · hero · neutral
    "…You call on the network.": "…Se llama por la red.", // after · heroine · sadness
    "Hask said to call after the gate.": "Hask dijo que lo llamáramos al pasar la puerta.", // after · hero · sadness
    "We've got one missed call.": "Tenemos una llamada perdida.", // after · hero · sadness
    "I know. I can see it too.": "Ya. Yo también la veo.", // after · heroine · sadness
    "Do not switch off the crate. That one is free.": "No apaguéis la caja. Esa es gratis.", // contact · contact · neutral
    "Who is this?": "¿Quién eres?", // contact · heroine · neutral
    "That one is not.": "Esa no.", // contact · contact · neutral
    "Is that a costume?": "¿Eso es un disfraz?", // contact · hero · surprise
    "…That one is not free either.": "…Esa tampoco es gratis.", // contact · contact · surprise
    "Fine. How much is a question?": "Vale. ¿A cuánto está la pregunta?", // contact · heroine · neutral
    "One true answer. Yours, for mine.": "A una respuesta de verdad. Una vuestra por una mía.", // contact · contact · neutral
    "Deal. Are you at a party?": "Hecho. ¿Estás en una fiesta?", // contact · hero · complicity
    "{K}!": "¡{K}!", // contact · heroine · fury
    "…No. There is nobody else here.": "…No. Aquí no hay nadie más.", // contact · contact · embarrassment
    "And you dressed up anyway?": "¿Y te has disfrazado igual?", // contact · hero · surprise
    "My turn to ask.": "Ahora pregunto yo.", // contact · contact · neutral
    "Does it show?": "¿Se nota mucho?", // contact · contact · fear
    "That it's a costume? Not at all. The whiskers look real.": "¿Que es un disfraz? Qué va. Los bigotes parecen de verdad.", // contact · hero · complicity
    "…We are even.": "…Estamos en paz.", // contact · contact · complicity
    "Two calls ahead. You will reach one of them.": "Más adelante hay dos llamadas. Llegaréis a una.", // contact · contact · neutral
    "Why only one?": "¿Por qué solo a una?", // contact · heroine · neutral
    "Something is fifteen minutes behind you. You will owe me for that.": "Porque algo os sigue, a quince minutos. Esta me la debéis.", // contact · contact · fear
    "Sorry. Something?": "Perdona. ¿Algo?", // contact · hero · fear
    "Miners. Hask was on a belt run today.": "Mineros. Hask salía hoy al cinturón.", // calls · hero · fear
    "Nobody sleeps in an open hull. Someone patched it from the inside.": "Con el casco abierto no se duerme nadie. Eso lo han remendado desde dentro.", // calls · hero · fear
    "You drop a race buoy where there's a way through. Somebody knew one.": "Una boya de carreras se deja donde hay paso. Alguien conocía el camino.", // calls · heroine · neutral
    "Did we just—": "¿No acabamos de…?", // back1 · hero · surprise
    "Don't say it.": "No lo digas.", // back1 · heroine · fear
    "I've had this exact headache before.": "Este dolor de cabeza ya lo he tenido.", // back2 · heroine · surprise
    "Same one? Or a similar one?": "¿Este? ¿O uno parecido?", // back2 · hero · boredom
    "This unit has a record of something that has not happened.": "Esta unidad tiene registrada una cosa que no ha pasado.", // back3 · synthetic · neutral
    "It will be filed under \"other\".": "Se archivará en «otros».", // back3 · synthetic · neutral
    "The cabin has four active alarms.": "Hay cuatro alarmas sonando en la cabina.", // hero · synthetic · neutral
    "Five. One's shy.": "Cinco. Es que una es tímida.", // hero · hero · complicity
    "Shall this unit turn them off?": "¿Desea que esta unidad las apague?", // hero · synthetic · neutral
    "No. …No, leave them on.": "No. …No, déjalas puestas.", // hero · hero · neutral
    "Are you enjoying this?": "¿Te lo estás pasando bien?", // hero · hero · complicity
    "There is no box for that.": "No hay casilla para eso.", // hero · synthetic · neutral
    "I'll draw you one.": "Yo te la dibujo.", // hero · hero · neutral
    "Want to hear a joke?": "¿Te cuento un chiste?", // hero · hero · complicity
    "This unit has one on file. It is nine pages.": "Esta unidad tiene uno archivado. Son nueve páginas.", // hero · synthetic · neutral
    "…Go on.": "…Venga.", // hero · hero · surprise
    "This unit found an error in the ship's log.": "Esta unidad ha encontrado un error en el diario de a bordo.", // heroine · synthetic · neutral
    "That's not an error. That's my brother.": "No es un error. Es mi hermano.", // heroine · heroine · boredom
    "You count us every time a door shuts.": "Nos cuentas cada vez que se cierra una puerta.", // heroine · heroine · neutral
    "Yes.": "Sí.", // heroine · synthetic · neutral
    "The reason is blank.": "El motivo está en blanco.", // heroine · synthetic · neutral
    "Form Twelve takes two signatures.": "El formulario doce lleva dos firmas.", // heroine · synthetic · neutral
    "Two? Who uses that one?": "¿Dos? ¿Quién usa ese?", // heroine · heroine · surprise
    "Nobody. When something went wrong, they never knew which of the two to call.": "Nadie. Cuando algo salía mal, no se sabía a cuál de los dos llamar.", // heroine · synthetic · neutral
    "You're late for lunch.": "Llegáis tarde a comer.", // kryx · neutral
    "Hask!": "¡Hask!", // hero · laughter
    "You said to call after the gate.": "Dijiste que llamáramos al pasar la puerta.", // hero · embarrassment
    "So. You call. Good.": "Bueno. Habéis llamado. Bien.", // kryx · complicity
    "Returning your call, Hask.": "Te devolvemos la llamada, Hask.", // heroine · complicity
    "You took your time.": "Os habéis tomado vuestro tiempo.", // kryx · boredom
    "You have no smell on this thing. I don't like it. Open the door.": "Por este aparato no oléis a nada. No me gusta. Abrid la puerta.", // kryx · boredom
    "Smoke. A dock. A robot. No breakfast.": "Humo. Un muelle. Un robot. Nada de desayuno.", // kryx · neutral
    "Where is the rest of my ship?": "¿Dónde está el resto de mi nave?", // kryx · neutral
    "Who's behind me?": "¿Quién viene detrás de mí?", // pilot · fear
    "Nobody is behind you.": "Detrás de ti no viene nadie.", // synthetic · neutral
    "…Good. Means I'm winning.": "…Bien. Eso es que voy ganando.", // pilot · complicity
    "You arrived. You owe me one answer.": "Habéis llegado. Me debéis una respuesta.", // debt · contact · neutral
    "Put it on the tab.": "Apúntalo en la cuenta.", // debt · hero · complicity
    "There is no tab. There was a box, at the dock. What name did you put in it?": "No hay cuenta. En el muelle había una casilla. ¿Qué nombre pusisteis?", // debt · contact · boredom
    "{K} Marrow. Why?": "{K} Marrow. ¿Por qué?", // debt · heroine · surprise
    "{J} Marrow. Why?": "{J} Marrow. ¿Por qué?", // debt · heroine · surprise
    "\"The captain.\" That's all it says. Why?": "«El capitán.» No pone más. ¿Por qué?", // debt · heroine · surprise
    "…": "…", // debt · contact · surprise
    "We are even.": "Estamos en paz.", // debt · contact · neutral
    "That's it? That's all you wanted?": "¿Ya está? ¿Solo querías eso?", // debt · hero · surprise
    "It was a great deal.": "Era muchísimo.", // debt · contact · fear
    "Hey, what color's the costume? From here you're all blue.": "Oye, ¿de qué color es el disfraz? Desde aquí se te ve todo azul.", // debt · hero · complicity
    "I could not tell you.": "No sabría decirte.", // debt · contact · neutral
    "Oh. It's a surprise. I won't say a word.": "Ah. Es sorpresa. No digo nada.", // debt · hero · complicity
    "Shuttle Nine. Forty-one persons. All asleep.": "Lanzadera Nueve. Cuarenta y una personas. Todas dormidas.", // hulls · synthetic · neutral
    "Asleep. Not… Okay. Asleep is okay.": "Dormidas. No… Vale. Dormidas está bien.", // hulls · hero · fear
    "Many of them have one hand up, against the window.": "Muchas tienen una mano levantada, contra la ventanilla.", // hulls · synthetic · neutral
    "Are they waving?": "¿Están saludando?", // hulls · hero · surprise
    "I do not think so.": "No creo.", // hulls · synthetic · sadness
    "Mark it. We come back for it.": "Márcala. Volveremos a por ella.", // hulls · heroine · sadness
    "Those hulls were on the repeater's list. They never heard Okoro.": "Esos cascos estaban en la lista del repetidor. No llegaron a oír a Okoro.", // hulls · heroine · sadness
    "How many?": "¿Cuántos?", // hulls · hero · sadness
    "I've stopped reading them out.": "He dejado de leerlos en voz alta.", // hulls · heroine · neutral
    "Shuttle Nine. And the ships that did not hear Okoro.": "Lanzadera Nueve. Y las naves que no oyeron a Okoro.", // hulls · synthetic · neutral
    "I still have the form where I put that we did not help. I would like to lose it.": "Todavía tengo el formulario donde puse que no ayudamos. Me gustaría perderlo.", // hulls · synthetic · sadness
    "Then lose it.": "Pues piérdelo.", // hulls · hero · neutral
    "To lose a form, one fills in another form.": "Para perder un formulario se rellena otro formulario.", // hulls · synthetic · neutral
    "Rocks. I was hoping for, you know. Home.": "Piedras. Yo esperaba… no sé. Casa.", // rocks · hero · embarrassment
    "Half a freighter, dead ahead. That's our beacon.": "Medio carguero, justo delante. Esa es la baliza.", // rocks · heroine · neutral
    "Where's the other half?": "¿Y la otra mitad?", // rocks · hero · fear
    "Not here. I looked. I looked twice.": "Aquí no está. He mirado. He mirado dos veces.", // rocks · synthetic · neutral
    "Good afternoon. Do mind the hulls. They're in order.": "Buenas tardes. Cuidado con los cascos, si son tan amables, que están ordenados.", // corvane · corsair · complicity
    "In order?": "¿Ordenados?", // corvane · hero · surprise
    "By date. I used to keep them by size, and I could never find anything.": "Por fecha. Antes los tenía por tamaño y no encontraba nada.", // corvane · corsair · neutral
    "There are people in those ships.": "Ahí dentro hay gente.", // corvane · heroine · fear
    "Asleep, yes. That's why I'd ask you to keep your voices down.": "Dormida, sí. Por eso les pediría que bajaran la voz.", // corvane · corsair · neutral
    "You're cutting up ships with people inside.": "Está usted cortando las naves con la gente dentro.", // corvane · heroine · fury
    "Around them, miss. Always around them. I have a man who does nothing else.": "Alrededor, señorita. Siempre alrededor. Tengo un hombre que no hace otra cosa.", // corvane · corsair · neutral
    "And what do they say about it?": "¿Y ellos qué dicen?", // corvane · hero · surprise
    "Not one complaint.": "No ha habido ni una queja.", // corvane · corsair · complicity
    "Might I have yours? The ship. I've already measured it.": "¿Me darían la suya? La nave. Ya le he tomado medidas.", // corvane · corsair · neutral
    "No.": "No.", // corvane · heroine · boredom
    "No hurry. Nobody leaves. I merely tidy up.": "Sin prisa. De aquí no se va nadie. Yo solo recojo un poco.", // corvane · corsair · complicity
    "You can hang up now.": "Ya puedes colgar.", // corvane · hero · neutral
    "I was going to.": "Iba a colgar.", // corvane · heroine · neutral
    "Two asleep. One is at the radio. One hand is on the receiver.": "Hay dos dormidos. Uno está al lado de la radio, con la mano en el auricular.", // found · synthetic · neutral
    "The table is set for two. There is a red scarf.": "La mesa está puesta para dos. Hay un pañuelo rojo.", // found · synthetic · neutral
    "What kind of red scarf?": "Un pañuelo rojo, ¿cómo?", // found · hero · surprise
    "The kind with soup on it.": "Con manchas de sopa.", // found · synthetic · neutral
    "Open it. Fourteen, please. Open it.": "Ábrela. Fourteen, por favor. Ábrela.", // found · heroine · fear
    "…You said please.": "…Has dicho «por favor».", // found · synthetic · surprise
    "Two asleep. Somebody tied them together. With rope.": "Hay dos dormidos. Alguien los ha atado el uno al otro, con una cuerda.", // found · synthetic · surprise
    "Can you open it?": "¿Puedes abrirla?", // found · heroine · neutral
    "Yes. I was asking if I should.": "Sí. Preguntaba si debo.", // found · synthetic · neutral
    "Please.": "Por favor.", // found · hero · complicity
    "There is no rest. There is a patch.": "No hay resto. Hay un parche.", // awake · synthetic · sadness
    "Nobody touches the patch.": "El parche no se toca.", // awake · kryllian · fear
    "You did that? From the inside? That's good work.": "¿Lo has hecho tú? ¿Desde dentro? Está muy bien.", // awake · heroine · surprise
    "It is not good work. It is half of it.": "No está bien. Está la mitad.", // awake · kryllian · embarrassment
    "Good afternoon, engine. Ooh, look at you. Who did this to you, eh?": "Buenas tardes, motor. Uy, pero mírate. ¿Quién te ha hecho esto, eh?", // awake · kryllian · flirtation
    "Hi. I'm the captain.": "Hola. Soy el capitán.", // awake · hero · embarrassment
    "Yes. I can see that.": "Sí. Ya se le nota.", // awake · kryllian · neutral
    "Thank you for the soup.": "Gracias por la sopa.", // awake · rift-spinner · complicity
    "What soup?": "¿Qué sopa?", // awake · hero · surprise
    "Ah. We have not had it yet.": "Ah. Todavía no la hemos tomado.", // awake · rift-spinner · neutral
    "Nice ship. Retro. Last one to the galley buys.": "Bonita nave. Retro. El último en llegar a la cocina, paga.", // awake · pilot · complicity
    "Do not run. You will have tripped.": "No corras. Te habrás caído.", // awake · rift-spinner · neutral
    "I'm fine!": "¡Estoy bien!", // awake · pilot · embarrassment
    "Two years out of date, eh, engine? And still so warm. Nobody would ever know.": "Dos años descatalogado, ¿eh, motor? Y todavía tan calentito. No te lo nota nadie.", // day · kryllian · flirtation
    "It's new. We put it in this spring.": "Es nuevo. Lo pusimos esta primavera.", // day · hero · boredom
    "Which spring?": "¿Qué primavera?", // day · kryllian · surprise
    "…What day is it, for you?": "…¿Qué día es, para ti?", // day · heroine · fear
    "Two years and a month since the gates stopped.": "Hace dos años y un mes que se pararon las puertas.", // day · kryllian · neutral
    "They stopped an hour ago.": "Se pararon hace una hora.", // day · hero · fear
    "Both clocks say 14:27. They do not agree on the year.": "Los dos relojes marcan las 14:27. No están de acuerdo en el año.", // day · synthetic · surprise
    "Does the cook know?": "¿Lo sabe el cocinero?", // day · kryllian · sadness
    "The cook is asking if we have any salt.": "El cocinero está preguntando si queda sal.", // day · heroine · sadness
    "Do we?": "¿Y queda?", // day · hero · sadness
    "One packet.": "Un paquete.", // day · heroine · neutral
    "Soup first, then.": "Pues primero la sopa.", // day · hero · sadness
    "Nobody's flown a ship like this since the gates stopped.": "Una nave así no la pilota nadie desde que se pararon las puertas.", // day · pilot · complicity
    "That was an hour ago.": "De eso hace una hora.", // day · hero · surprise
    "A year. Good one, though. …That was a joke, right?": "Un año. Pero ha tenido gracia. Era una broma, ¿no?", // day · pilot · laughter
    "What is a gate?": "¿Qué es una puerta?", // day · rift-spinner · neutral
    "It's… a place you go in, and you come out somewhere else.": "Pues… un sitio por el que entras y sales en otro lado.", // day · hero · surprise
    "Like a door.": "Como una puerta.", // day · rift-spinner · neutral
    "…Yes.": "…Sí.", // day · hero · embarrassment
    "Three clocks. The same hour. Three different years.": "Tres relojes. La misma hora. Tres años distintos.", // day · synthetic · surprise
    "Check them again.": "Míralos otra vez.", // day · heroine · fear
    "I was testing an engine. Crossing without a gate.": "Yo probaba un motor. Para cruzar sin puerta.", // crate · kryllian · neutral
    "Did it work?": "¿Funcionó?", // crate · heroine · neutral
    "It broke. I want to know where.": "Se rompió. Quiero saber por dónde.", // crate · kryllian · embarrassment
    "You need a part that keeps time off you. Nobody has one.": "Le falta una pieza que te quite el tiempo de encima. No la tiene nadie.", // crate · kryllian · neutral
    "The crate is purring.": "La caja está ronroneando.", // crate · synthetic · neutral
    "Is it? …Hello, you.": "¿Ah, sí? Hola, guapa.", // crate · kryllian · flirtation
    "Tikka. That's cargo.": "Tikka. Eso es la carga.", // crate · heroine · boredom
    "Cargo. Yes. …What is in it?": "La carga. Claro. ¿Y qué lleva dentro?", // crate · kryllian · embarrassment
    "People jump without gates now. Some come out.": "Ahora la gente salta sin puerta. Algunos salen.", // crate · pilot · neutral
    "They cross without a coat. You crossed with one on.": "Pasan sin abrigo. Vosotros habéis pasado con uno puesto.", // crate · rift-spinner · neutral
    "What coat?": "¿Qué abrigo?", // crate · heroine · surprise
    "It is purring, in your hold.": "Está ronroneando, en la bodega.", // crate · rift-spinner · complicity
    "If they're asleep, how did they get here?": "Si van dormidos, ¿cómo han llegado hasta aquí?", // lamp · hero · surprise
    "Autopilot. When it is lost, it looks for a light and stays beside it.": "Con el piloto automático. Cuando no sabe dónde está, busca una luz y se queda al lado.", // lamp · synthetic · neutral
    "Clean cuts on those hulls. Good saw. Somebody comes here for parts.": "Esos cascos están bien cortados. Buena sierra. Aquí viene alguien a por piezas.", // lamp · kryllian · neutral
    "A light with no keeper is a trap. Break it.": "Un faro sin farero es una trampa. Rómpelo.", // lamp · kryllian · fury
    "No. If my pack is lost, it will look for a light.": "No. Si mi manada se ha perdido, buscará una luz.", // lamp · kryx · neutral
    "Leave it on.": "Déjala encendida.", // lamp · kryx · sadness
    "Hey, that's your line!": "¡Anda, si es tu frase!", // lamp · hero · laughter
    "Everybody says that.": "Eso lo dice todo el mundo.", // lamp · pilot · embarrassment
    "Nobody says that.": "Eso no lo dice nadie.", // lamp · heroine · neutral
    "It's a lie. It isn't clear. Shoot it. Just shoot it.": "Es mentira. No está libre. Dispárale. Tú dispárale.", // lamp · pilot · fury
    "Do not break it. It is all they are holding on to.": "No la rompáis. Es lo único a lo que están agarrados.", // lamp · rift-spinner · sadness
    "It's the only light they've got.": "Es la única luz que tienen.", // lamp · hero · fear
    "Every time it blinks, somebody else comes.": "Cada vez que parpadea, llega alguien más.", // lamp · heroine · neutral
    "Now it is dark for everyone.": "Ahora no ve nadie.", // broken · kryx · sadness
    "There they go. Last time, it was six.": "Ahí van. La otra vez fueron seis.", // broken · rift-spinner · sadness
    "The light on the left is out. Good. You could be seen from very far away.": "Se ha apagado la luz de la izquierda. Bien. Se os veía desde muy lejos.", // broken · contact · neutral
    "And where are you seeing it from?": "¿Y tú desde dónde la ves?", // broken · heroine · surprise
    "…That is a question.": "…Eso es una pregunta.", // broken · contact · embarrassment
    "It works perfectly. That's the problem.": "Funciona perfectamente. Ese es el problema.", // kryllian · sadness
    "Okay. It's your ship. Okay.": "Vale. Es vuestra nave. Vale.", // pilot · sadness
    "The light on the left is still on. You can be seen from very far away.": "La luz de la izquierda sigue encendida. Se os ve desde muy lejos.", // contact · neutral
    "Good afternoon. This is a recording. I do apologize.": "Buenas tardes. Esto es una grabación, y les pido disculpas.", // deal · corsair · neutral
    "You'll now say something rude. I'll wait.": "Ahora me dirán ustedes una grosería. Espero.", // deal · corsair · complicity
    "…Well, now I don't want to.": "…Pues ahora ya no me sale.", // deal · hero · embarrassment
    "Thank you. Very colorful.": "Gracias. Muy expresivo.", // deal · corsair · neutral
    "If you broke my lamp: that was my good lamp.": "Si me han roto el faro, sepan que era el bueno.", // deal · corsair · sadness
    "You cross, and you arrive awake. May I ask how?": "Cruzan ustedes, y llegan despiertos. ¿Puedo preguntar cómo lo hacen?", // deal · corsair · neutral
    "Tell the launch. It will leave you a guest of mine.": "Díganselo a la lancha. Ella les dejará a un huésped mío.", // deal · corsair · complicity
    "A young pilot. I would rather not keep this one.": "Es un piloto, muy joven. Preferiría no tener que quedármelo.", // deal · corsair · sadness
    "At least he says good afternoon.": "Por lo menos da las buenas tardes.", // deal · heroine · neutral
    "You cross, and you arrive awake. May I ask how? I'm asking.": "Cruzan ustedes, y llegan despiertos. ¿Puedo preguntar cómo lo hacen? Se lo estoy preguntando.", // deal · corsair · neutral
    "I'd part with a guest. A cook, by the scarf.": "A cambio les cedería a un huésped. Cocinero, por el pañuelo.", // deal · corsair · complicity
    "Hask.": "Hask.", // deal · hero · fear
    "Don't say the name. He'll raise the price.": "No digas el nombre, que sube el precio.", // deal · heroine · fear
    "A friend! How nice. No, no, the price is the same.": "¡Un amigo! Cuánto me alegro. No, no, el precio es el mismo.", // deal · corsair · complicity
    "One doesn't charge friends more. It would look bad.": "A los amigos no se les cobra más; estaría feo.", // deal · corsair · neutral
    "Ah. The soup.": "Ah. La sopa.", // deal · rift-spinner · complicity
    "Tell him anything. There's a person in there.": "Dile lo que sea. Ahí dentro hay una persona.", // deal · hero · fear
    "If he can cross, he takes that saw everywhere.": "Si aprende a cruzar, se lleva esa sierra a todas partes.", // deal · heroine · fear
    "It's the crate. We don't know how it does it. Now let him go.": "Es la caja. No sabemos cómo lo hace. Y ahora suéltelo.", // deal · answer
    "It's the crate. It keeps time off us.": "Es la caja. Nos quita el tiempo de encima.", // deal · answer
    "It's the crate. It works like a coat.": "Es la caja. Funciona como un abrigo.", // deal · answer
    "If this one is playing, you told the truth. I recorded it last.": "Si está sonando esta, es que han dicho la verdad. La grabé la última.", // deal · corsair · surprise
    "I didn't know if I'd need it.": "No sabía si hacía falta.", // deal · corsair · neutral
    "The truth. I'd forgotten the sound of it.": "La verdad. Mire, no me acordaba de cómo sonaba.", // deal · corsair · surprise
    "Your cook. The scarf is included.": "Su cocinero. El pañuelo va incluido.", // deal · corsair · neutral
    "It's the engine. We built it ourselves.": "Es el motor. Lo hicimos nosotros.", // deal · answer
    "The engine. I'll draw you a diagram.": "El motor. Le hago un dibujo.", // deal · answer
    "How practical. I'll try it on one I can spare.": "Qué práctico. Lo probaré en uno que me sobre.", // deal · corsair · complicity
    "One what?": "¿Una qué?", // deal · heroine · fear
    "You told him it's clear. …It isn't clear.": "Le habéis dicho que se puede pasar. Y no se puede.", // deal · pilot · sadness
    "No answer. Quite right. I wouldn't tell me either.": "No contestan. Hacen bien. Yo tampoco me lo diría.", // deal · corsair · neutral
    "As you wish. I wouldn't tell me either.": "Como gusten. Yo tampoco me lo diría.", // deal · corsair · neutral
    "Don't fret. My guests keep very well.": "No se apuren. Mis huéspedes se conservan muy bien.", // deal · corsair · complicity
    "Did you see? The scarf was still on.": "¿Lo has visto? Llevaba el pañuelo puesto.", // deal · hero · sadness
    "…What did you just say?": "…¿Qué acabas de decir?", // deal · heroine · surprise
    "What? What'd I say?": "¿Qué? ¿Qué he dicho?", // deal · pilot · surprise
    "There is oil on me. Not mine. Someone slept near me.": "Tengo aceite en el pelo. No es mío. Alguien ha dormido a mi lado.", // deal · kryx · neutral
    "We only got you.": "Solo nos han dado a ti.", // deal · heroine · sadness
    "Then we are not finished.": "Entonces no hemos terminado.", // deal · kryx · neutral
    "Rock does not smell like that.": "La roca no huele así.", // before · kryx · neutral
    "Like what?": "¿Así, cómo?", // before · hero · surprise
    "Hungry.": "A hambre.", // before · kryx · neutral
    "Well. Business is done. May I have the ship now?": "Pues ya está todo hablado. ¿Me darían ahora la nave?", // before · corsair · neutral
    "Still no.": "Sigue siendo que no.", // before · heroine · boredom
    "I'm so sorry. I've already started.": "Cuánto lo siento. Es que ya he empezado.", // before · corsair · complicity
    "There are cable marks here. Somebody towed something away.": "Aquí hay marcas de cable. Alguien se ha llevado algo a remolque.", // fallen · synthetic · surprise
    "The other half.": "La otra mitad.", // fallen · heroine · neutral
    "Then there is another half.": "Entonces hay otra mitad.", // fallen · kryx · neutral
    "Oh, well flown. She was my best.": "Ah, qué bien volado. Era la mejor que tenía.", // fallen · corsair · surprise
    "Good night, Constancy. You were very patient.": "Buenas noches, *Constancia*. Has tenido mucha paciencia.", // fallen · corsair · sadness
    "I'll build another. There's no shortage.": "Haré otra. Material no falta.", // fallen · corsair · neutral
    "Did he just say good night to a ship?": "¿Le ha dado las buenas noches a una nave?", // fallen · hero · surprise
    "You apologize to ours.": "Tú a la nuestra le pides perdón.", // fallen · heroine · neutral
    "That's different.": "Es distinto.", // fallen · hero · embarrassment
    "Sit. Eat. Talk after.": "Comed. Luego se habla.", // table · kryx · neutral
    "There are seven plates too many.": "Sobran siete platos.", // table · synthetic · neutral
    "I'm not hungry.": "No tengo hambre.", // table · kryllian · sadness
    "Nobody asked. Eat.": "No he preguntado. Come.", // table · kryx · neutral
    "You see? The soup.": "¿Lo veis? La sopa.", // table · rift-spinner · complicity
    "There's hair in it.": "Tiene un pelo.", // table · pilot · surprise
    "It is good hair.": "Es pelo bueno.", // table · kryx · neutral
    "Somebody gave me a plate. I do not eat.": "Me han puesto un plato. Yo no como.", // table · synthetic · surprise
    "It is still your plate.": "Sigue siendo tu plato.", // table · kryx · neutral
    "What do I do with it?": "¿Y qué hago con él?", // table · synthetic · neutral
    "Wash it. After. Like everybody.": "Fregarlo. Luego. Como todos.", // table · kryx · neutral
    "Aren't you sitting, Hask?": "¿Tú no te sientas, Hask?", // table · hero · neutral
    "I stand.": "Yo, de pie.", // table · kryx · neutral
    "Dinner. It is rectangular.": "La cena. Es rectangular.", // table · synthetic · neutral
    "I've eaten seat covers better than this.": "He mordido fundas de asiento más ricas.", // table · pilot · boredom
    "There was soup. I was sure there was soup.": "Había sopa. Me acuerdo de la sopa.", // table · rift-spinner · sadness
    "Who's the extra plate for?": "¿Para quién es ese?", // table · heroine · neutral
    "You know who.": "Ya sabes para quién.", // table · hero · sadness
    "Fourteen, stop doing voices.": "Fourteen, deja de poner voces.", // echo · hero · boredom
    "That was not me.": "No he sido yo.", // echo · synthetic · fear
    "It's an echo. It's our own signal, bouncing back.": "Es un eco. Es nuestra señal, que rebota.", // echo · heroine · neutral
    "See? Echo.": "¿Ves? Un eco.", // echo · hero · boredom
    "That's from the dock. Echoes don't wait an hour.": "Eso lo dije en el muelle. Un eco no tarda una hora.", // echo · heroine · surprise
    "You okay in there?": "¿Estás bien, ahí dentro?", // echo · hero · neutral
    "Is that allowed?": "¿Está permitido?", // echo · devourer · fear
    "Is what allowed?": "¿El qué?", // echo · hero · surprise
    "You're talking to static.": "Estás hablando con la estática.", // echo · heroine · boredom
    "It sounded scared.": "Es que parecía que tenía miedo.", // echo · hero · neutral
    "Gone. See? Echo.": "Ya está. ¿Ves? Un eco.", // echo · heroine · neutral
    "Nobody ships that many seeds unless somebody's starving.": "Nadie manda tantas semillas si no hay alguien pasando hambre.", // ahead · heroine · neutral
    "A rescue ship that needs rescuing. That's us.": "Una nave de rescate que necesita que la rescaten.", // ahead · hero · complicity
    "Ten credits on whichever one you don't pick.": "Diez créditos a la que no elijáis.", // ahead · pilot · complicity
    "Left hums. Right rings. …Where does it hurt, eh, right one? I could fix you.": "La izquierda zumba. La derecha tintinea. ¿Dónde te duele, eh, derecha? Yo eso te lo arreglo.", // ahead · kryllian · flirtation
    "The left one smells of honey. Too much honey.": "La de la izquierda huele a miel. Demasiada miel.", // ahead · kryx · neutral
    "Your box is not lost. It follows a thread.": "Vuestra caja no está perdida. Va siguiendo un hilo.", // ahead · rift-spinner · neutral
    "One of you is the thread.": "El hilo es uno de vosotros.", // ahead · rift-spinner · complicity
    "14:27. My favorite time of day.": "Las 14:27. Mi hora favorita.", // back1 · hero · boredom
    "It's the only one we've got.": "Es la única que tenemos.", // back1 · heroine · boredom
    "We were there. Now we are here. I would like a form.": "Estábamos allí. Ahora estamos aquí. Necesito un formulario.", // back2 · synthetic · surprise
    "Log it.": "Apúntalo.", // back3 · heroine · neutral
    "Log what? It hasn't happened.": "¿El qué? Si no ha pasado.", // back3 · hero · surprise
    "Again? Good. The soup is still hot.": "¿Otra vez? Bien. La sopa sigue caliente.", // backkryx · kryx · complicity
    "Good afternoon, engine. Yes, we have met. …Every time like the first time, eh?": "Buenas tardes, motor. Sí, ya nos conocemos. Pero siempre como la primera vez, ¿eh?", // backkryllian · kryllian · flirtation
    "Rematch.": "Revancha.", // backpilot · pilot · complicity
    "Yes, that one hurt. You will do it better before.": "Sí, esa ha dolido. Antes lo haréis mejor.", // backrift-spinner · rift-spinner · neutral
    "Oh, they're in a terrible hurry.": "Ay, qué prisa llevan.", // bloomstrider · enemy · neutral
    "Gently, sprout. But do shoot them.": "Con cuidado, brotecito. Pero dispárales.", // bloomstrider · enemy · complicity
    "Somebody grew each of those.": "Cada uno de esos lo ha criado alguien.", // bloomstrider · enemy · sadness
    "Let me see. No, the other one. That's just paint.": "A ver. No, el otro. Eso es solo pintura.", // bloomstrider · hit · neutral
    "Breathe in. Slower. There. Now you may swear.": "Coge aire. Más despacio. Eso. Ahora ya puedes decir palabrotas.", // bloomstrider · hit · complicity
    "I'll stop for you. I always stop. That's the trouble.": "Por ti me paro. Yo siempre me paro. Ese es el problema.", // bloomstrider · hit · sadness
    "Plants grow around those. You might try.": "Las plantas crecen alrededor de eso. Podrías probar.", // bloomstrider · wall · complicity
    "It's only a bruise. On both of you.": "Es solo un moratón. En los dos.", // bloomstrider · wall · neutral
    "Sorry. I made everyone sleepy for a second there.": "Perdón. Por un segundo os he dado sueño a todos.", // bloomstrider · wall · embarrassment
    "You're quite good at pruning.": "Podar se te da bastante bien.", // bloomstrider · spree · surprise
    "A weed is only a plant in the wrong place.": "Una mala hierba es solo una planta en mal sitio.", // bloomstrider · spree · neutral
    "I'll be sorry for them later. I'm slow.": "Luego me darán pena. Yo voy despacio.", // bloomstrider · spree · sadness
    "Stay with me, sprout. Look at the light.": "Quédate conmigo, brotecito. Mira la luz.", // bloomstrider · low · fear
    "I've kept worse alive with less.": "He mantenido con vida cosas peores con menos.", // bloomstrider · low · neutral
    "Two days. I could have you well in two days.": "Dos días. Con dos días te curaba.", // bloomstrider · low · fear
    "I grew a flower. That was quick, for me.": "Me ha salido una flor. Para mí, eso es rapidísimo.", // bloomstrider · miss · surprise
    "It was in too much of a hurry to hit you.": "Iba con demasiada prisa para darte.", // bloomstrider · miss · neutral
    "My roots let go of the floor. All of them.": "Se me han soltado las raíces del suelo. Todas.", // bloomstrider · miss · embarrassment
    "There. New growth.": "Ya está. Brote nuevo.", // bloomstrider · heal · complicity
    "It heals crooked. That's all right. So do trees.": "Cura torcido. No pasa nada. Los árboles también.", // bloomstrider · heal · neutral
    "One more day is still a day.": "Un día más sigue siendo un día.", // bloomstrider · heal · sadness
    "Smell it first. You'd be surprised.": "Huélelo primero. Te sorprenderías.", // bloomstrider · gain · neutral
    "Put it in the light. Let's see what it does.": "Ponlo a la luz. A ver qué hace.", // bloomstrider · gain · complicity
    "Some things you carry for someone else.": "Hay cosas que se llevan para otra persona.", // bloomstrider · gain · neutral
    "Goodness. That's an entire summer.": "Madre mía. Eso es un verano entero.", // bloomstrider · power · surprise
    "My leaves are standing up!": "¡Se me han puesto las hojas de punta!", // bloomstrider · power · laughter
    "That cost something. Bright things do.": "Eso ha costado algo. Lo que brilla siempre cuesta.", // bloomstrider · power · neutral
    "Moss! Look, moss! Hello, moss.": "¡Musgo! ¡Mira, musgo! Hola, musgo.", // bloomstrider · secret · laughter
    "Damp, dark, and nobody shouting. I'd stay.": "Húmedo, oscuro y nadie grita. Yo me quedaba.", // bloomstrider · secret · neutral
    "Good soil. Not the right soil. But good.": "Buena tierra. No es la buena. Pero es buena.", // bloomstrider · secret · sadness
    "Give it a little while. Most things open.": "Dale un ratito. Casi todo se abre.", // bloomstrider · door · neutral
    "Doors are young. They don't know any better.": "Las puertas son jóvenes. No saben más.", // bloomstrider · door · complicity
    "I hope someone held it open as long as they could.": "Espero que alguien la sujetara abierta todo lo que pudo.", // bloomstrider · door · sadness
    "Lovely. Do nothing a little longer.": "Qué gusto. No hagas nada un poquito más.", // bloomstrider · idle · neutral
    "I've watered you twice. You didn't notice.": "Te he regado dos veces. Ni te has dado cuenta.", // bloomstrider · idle · complicity
    "Three thousand six hundred and… I'm counting again.": "Tres mil seiscientos y… Ya estoy contando otra vez.", // bloomstrider · idle · sadness
    "Two hundred for the lot. As scrap.": "Doscientos por todos. Como chatarra.", // valerius · enemy · neutral
    "Somebody overpaid for those hulls. Show them.": "Alguien pagó de más por esos cascos. Que se note.", // valerius · enemy · complicity
    "I'm not worried. Nine to one I'm not worried.": "No me preocupa. Nueve a uno a que no me preocupa.", // valerius · enemy · fear
    "That's coming out of your deposit.": "Eso sale de tu fianza.", // valerius · hit · boredom
    "Eighty for the panel. Forty if you stop screaming.": "Ochenta por el panel. Cuarenta si dejas de gritar.", // valerius · hit · neutral
    "How much is… No. Never mind how much.": "¿Cuánto cuesta…? No. Da igual cuánto cueste.", // valerius · hit · fear
    "Three hundred. I counted the scratches.": "Trescientos. He contado los arañazos.", // valerius · wall · boredom
    "I insured us against you on the first day.": "El primer día aseguré la nave contra ti.", // valerius · wall · complicity
    "Walls are honest. They never negotiate.": "Las paredes son honradas. No negocian.", // valerius · wall · neutral
    "Now that is a return on investment.": "Eso sí que es rentabilizar una inversión.", // valerius · spree · complicity
    "Don't stop! I bet on you! At terrible odds!": "¡No pares! ¡He apostado por ti! ¡Y se pagaba fatal!", // valerius · spree · laughter
    "Everything has a price. Nobody told them theirs.": "Todo tiene un precio. A estos nadie les dijo el suyo.", // valerius · spree · neutral
    "Give them whatever they want.": "Dales lo que quieran.", // valerius · low · fear
    "I've walked out of worse deals. Walk out.": "De tratos peores me he levantado. Levántate.", // valerius · low · neutral
    "Don't haggle. Not with this. Just go.": "No regatees. Con esto, no. Vete y ya está.", // valerius · low · sadness
    "That was worth more than the ship.": "Eso valía más que la nave.", // valerius · miss · surprise
    "You got a discount. Don't ask for another.": "Te han hecho un descuento. No pidas otro.", // valerius · miss · neutral
    "I didn't put a number on that. Did you notice?": "A eso no le he puesto cifra. ¿Lo has notado?", // valerius · miss · embarrassment
    "One-fifty. For you, one-forty.": "Ciento cincuenta. Para ti, ciento cuarenta.", // valerius · heal · neutral
    "Old hull, new plates. I know the feeling.": "Casco viejo, chapa nueva. Conozco la sensación.", // valerius · heal · complicity
    "No charge. …Don't look at me like that.": "Gratis. …No me mires así.", // valerius · heal · embarrassment
    "Don't look happy. They raise the price.": "No pongas esa cara de alegría, que suben el precio.", // valerius · gain · complicity
    "Six hundred. Nine, if you say where you found it.": "Seiscientos. Novecientos si dices dónde lo has encontrado.", // valerius · gain · neutral
    "Some things I don't sell. One thing.": "Hay cosas que no vendo. Una cosa.", // valerius · gain · neutral
    "Do you know what that costs per second?": "¿Tú sabes lo que cuesta eso por segundo?", // valerius · power · surprise
    "Again! On the crew's account!": "¡Otra vez! ¡A cuenta de la tripulación!", // valerius · power · laughter
    "With one of those, I'd never have had to be charming.": "Con uno de esos no me habría hecho falta ser encantadora.", // valerius · power · neutral
    "Unlisted property. My two favorite words.": "Propiedad sin declarar. Mis palabras favoritas.", // valerius · secret · complicity
    "Empty, dry, no windows. Twelve a night.": "Vacío, seco y sin ventanas. Doce la noche.", // valerius · secret · neutral
    "Someone was going to come back for this.": "Alguien pensaba volver a por esto.", // valerius · secret · sadness
    "Nobody locks an empty room. Four hundred, unopened.": "Nadie cierra con llave un cuarto vacío. Cuatrocientos, sin abrir.", // valerius · door · neutral
    "Ask what it wants. Everything wants something.": "Pregúntale qué quiere. Todo quiere algo.", // valerius · door · boredom
    "I always try my key. It's never the one.": "Yo siempre pruebo mi llave. Nunca es la buena.", // valerius · door · sadness
    "Time is money. This is a great deal of money.": "El tiempo es oro. Esto es muchísimo oro.", // valerius · idle · boredom
    "I could sell this silence.": "Este silencio lo podría vender.", // valerius · idle · complicity
    "Eleven minutes is a long time. You'd be surprised.": "Once minutos es mucho rato. Te sorprenderías.", // valerius · idle · sadness
    "They're not angry. They're cold.": "No están enfadados. Están fríos.", // celestiari · enemy · neutral
    "So much noise, and none of them means it.": "Tanto ruido, y a ninguno le sale de dentro.", // celestiari · enemy · boredom
    "Tell me which of them turned it off.": "Decidme cuál de ellos la apagó.", // celestiari · enemy · fury
    "That burned. I felt all of you feel it.": "Eso ha quemado. He notado cómo lo notabais todos.", // celestiari · hit · fear
    "Easy. You're running hot.": "Tranquilidad. Estás que ardes.", // celestiari · hit · neutral
    "I closed up just then. Sorry. I don't do that anymore.": "Ahora mismo me he cerrado. Perdón. Eso ya no lo hago.", // celestiari · hit · sadness
    "You're embarrassed. It's rather warm.": "Te da vergüenza. Es bastante calentito.", // celestiari · wall · complicity
    "The wall feels nothing. I envy it.": "La pared no siente nada. Qué envidia.", // celestiari · wall · boredom
    "You were thinking about somebody else.": "Estabas pensando en otra persona.", // celestiari · wall · neutral
    "You're enjoying this. It's catching. I'm enjoying this.": "Te lo estás pasando bien. Se pega. Me lo estoy pasando bien.", // celestiari · spree · laughter
    "More! …That wasn't mine. Whose was that?": "¡Más! …Eso no era mío. ¿De quién era?", // celestiari · spree · surprise
    "It gets quiet after. I know that quiet.": "Luego se queda todo callado. Conozco ese silencio.", // celestiari · spree · sadness
    "You're so cold. Say something warm.": "Estás helándote. Di algo cálido.", // celestiari · low · fear
    "Everyone aboard just reached for you.": "Todos los de a bordo acaban de buscarte a la vez.", // celestiari · low · neutral
    "Don't go quiet. Please. Not you too.": "No te apagues. Por favor. Tú también, no.", // celestiari · low · fear
    "Your heart skipped. Mine went with it.": "Te ha dado un vuelco el corazón. El mío se ha ido detrás.", // celestiari · miss · surprise
    "Half the crew just screamed. Politely. Inside.": "Media tripulación acaba de gritar. Con educación. Por dentro.", // celestiari · miss · complicity
    "You weren't afraid. I looked. You really weren't.": "No tenías miedo. He mirado. No tenías nada de miedo.", // celestiari · miss · neutral
    "Better. You're the right temperature again.": "Mejor. Ya vuelves a estar a tu temperatura.", // celestiari · heal · neutral
    "The whole ship just dropped its shoulders.": "La nave entera acaba de bajar los hombros.", // celestiari · heal · complicity
    "If only everything opened again that easily.": "Ojalá todo se volviera a abrir así de fácil.", // celestiari · heal · sadness
    "You want the bright one. You're glowing at it.": "Quieres el que brilla. Se te enciende la cara.", // celestiari · gain · complicity
    "Whoever made it was happy that day.": "Quien lo hizo estaba contento ese día.", // celestiari · gain · neutral
    "My sister would tell you to say thank you.": "Mi hermana te diría que des las gracias.", // celestiari · gain · sadness
    "That was nearly the right note.": "Eso era casi la nota buena.", // celestiari · power · surprise
    "My hands are glowing!": "¡Me brillan las manos!", // celestiari · power · laughter
    "For one second it sounded like before.": "Por un segundo ha sonado como antes.", // celestiari · power · sadness
    "Someone was happy here. Quietly.": "Aquí alguien fue feliz. Sin hacer ruido.", // celestiari · secret · neutral
    "It's warm. Rooms remember.": "Está caliente. Las habitaciones se acuerdan.", // celestiari · secret · complicity
    "Nobody knew they were here. That's a cold one.": "Nadie sabía que estaban aquí. Eso es de lo más frío.", // celestiari · secret · sadness
    "Someone was frightened in there. It's still in the metal.": "Ahí dentro alguien pasó miedo. Todavía está en el metal.", // celestiari · door · neutral
    "Put your hand on it. It's only shy.": "Ponle la mano encima. Solo es tímida.", // celestiari · door · complicity
    "I closed one once. Just one.": "Yo cerré una, una vez. Solo una.", // celestiari · door · sadness
    "Shh. …No. I thought I heard it.": "Chis. …No. Creía que la había oído.", // celestiari · idle · surprise
    "Someone aboard is bored. It's spreading.": "Alguien se aburre a bordo. Se está contagiando.", // celestiari · idle · boredom
    "It was one long note. You never noticed it, did you?": "Era una nota larga, una sola. Nunca te diste cuenta, ¿verdad?", // celestiari · idle · sadness
    "Contacts. Get behind me. …Right. It's a ship.": "Contactos. Póngase detrás de mí. …Ya. Es una nave.", // joric · enemy · neutral
    "Hold the line. We're the line.": "Aguanten la línea. La línea somos nosotros.", // joric · enemy · complicity
    "Check who they are. Check first.": "Mire quiénes son. Primero, mire.", // joric · enemy · sadness
    "I've had worse shaving.": "Afeitándome me he hecho cosas peores.", // joric · hit · neutral
    "That's what armor's for. Mine, preferably.": "Para eso está la armadura. La mía, a ser posible.", // joric · hit · complicity
    "Who's hurt? Names. Give me names.": "¿Hay heridos? Nombres. Dígame nombres.", // joric · hit · fear
    "Wall secured.": "Pared asegurada.", // joric · wall · neutral
    "At the academy we ran laps for that.": "En la academia, por eso nos hacían dar vueltas al patio.", // joric · wall · boredom
    "Ha! I once did that to a cathedral.": "¡Ja! Yo eso se lo hice una vez a una catedral.", // joric · wall · laughter
    "Clean work. Nobody got past.": "Trabajo limpio. No ha pasado ni uno.", // joric · spree · complicity
    "We stand between. You stand in front, apparently.": "Nosotros nos ponemos en medio. Usted, por lo visto, delante.", // joric · spree · neutral
    "I used to like this part.": "Antes esta parte me gustaba.", // joric · spree · sadness
    "Fall back. That isn't shame. That's an order.": "Retírese. No es una vergüenza. Es una orden.", // joric · low · fear
    "You've held long enough. Let someone else hold.": "Ya ha aguantado bastante. Que aguante otro.", // joric · low · neutral
    "Not this one. Not on my list.": "Este no. En mi lista, no.", // joric · low · sadness
    "By my beard!": "¡Por mis barbas!", // joric · miss · surprise
    "Good footwork. For something with no feet.": "Buen juego de pies. Para no tener pies.", // joric · miss · laughter
    "Some shots ought to miss.": "Hay disparos que hacen bien en fallar.", // joric · miss · neutral
    "Patched. Back on the wall.": "Remendada. Otra vez al muro.", // joric · heal · neutral
    "A scar is a medal with less paperwork.": "Una cicatriz es una medalla con menos papeleo.", // joric · heal · complicity
    "One more standing. Those I do count.": "Uno más en pie. Esos sí los cuento.", // joric · heal · neutral
    "Check it for traps. Then for receipts.": "Mire si tiene trampa. Y luego, si tiene recibo.", // joric · gain · neutral
    "Give it to whoever needs it most. Fine. You.": "Déselo a quien más lo necesite. Bueno, vale. A usted.", // joric · gain · complicity
    "They gave me a medal once. I'd rather have this.": "A mí me dieron una medalla una vez. Preferiría esto.", // joric · gain · sadness
    "Cover your ears! …Too late.": "¡Tápense los oídos! …Tarde.", // joric · power · surprise
    "Now that is a warning shot!": "¡Eso sí que es un disparo de advertencia!", // joric · power · laughter
    "Point it away from the small ships. Always.": "No apunte nunca a las naves pequeñas. Nunca.", // joric · power · neutral
    "Survivors? …No. Carry on.": "¿Supervivientes? …No. Sigamos.", // joric · secret · neutral
    "Good place to make a stand. I always look.": "Buen sitio para resistir. Yo siempre me fijo.", // joric · secret · complicity
    "I'll write it down. Somebody may come asking.": "Lo apuntaré. Puede que venga alguien preguntando.", // joric · secret · sadness
    "Stand behind me. Then we knock.": "Detrás de mí. Y luego llamamos.", // joric · door · neutral
    "A door is just a wall that trusts people.": "Una puerta es una pared que se fía de la gente.", // joric · door · complicity
    "When it opens, look before you fire. Promise me.": "Cuando se abra, mire antes de disparar. Prométamelo.", // joric · door · sadness
    "I'll take the watch.": "La guardia la hago yo.", // joric · idle · neutral
    "That wasn't snoring. That was the armor.": "No eran ronquidos. Era la armadura.", // joric · idle · embarrassment
    "Quiet nights are when I read the list.": "Las noches tranquilas son para leer la lista.", // joric · idle · sadness
    "You'll go left. …Or not. Or not!": "Ahora vas a la izquierda. …O no. ¡O no!", // lisa-park · enemy · surprise
    "You're about to say something clever. Don't.": "Ahora vas a decir algo ingenioso. No lo digas.", // lisa-park · enemy · complicity
    "I've never seen those before. I've never seen those!": "A esos no los había visto nunca. ¡A esos no los había visto nunca!", // lisa-park · enemy · laughter
    "Yep. You do that.": "Sí. Eso siempre lo haces.", // lisa-park · hit · boredom
    "Four minutes to fix. Three and a half if you shut up.": "Cuatro minutos y lo arreglo. Tres y medio si te callas.", // lisa-park · hit · neutral
    "That's not how it goes. You don't get hit there.": "Esto no va así. Ahí no te dan.", // lisa-park · hit · fear
    "Ha! …Sorry. You hadn't hit it yet.": "¡Ja! …Perdón. Todavía no te la habías dado.", // lisa-park · wall · laughter
    "Every time. Every single time.": "Todas las veces. Todas, todas.", // lisa-park · wall · boredom
    "You're going to say you saw it. Go on.": "Ahora dirás que la habías visto. Venga.", // lisa-park · wall · complicity
    "This is the bit where you get cocky.": "Aquí es donde te vienes arriba.", // lisa-park · spree · complicity
    "You did that better on a Tuesday. It was all Tuesday.": "Eso te salió mejor un martes. Siempre era martes.", // lisa-park · spree · neutral
    "That's new. When did you learn that? When?": "Eso es nuevo. ¿Cuándo lo has aprendido? ¿Cuándo?", // lisa-park · spree · surprise
    "You get out of this. You usually get out of this.": "De esta sales. De esta sueles salir.", // lisa-park · low · neutral
    "Okay. This is the bit I don't like.": "Vale. Esta es la parte que no me gusta.", // lisa-park · low · fear
    "It doesn't always give people back. Move!": "No siempre devuelve a la gente. ¡Muévete!", // lisa-park · low · fear
    "You lean when you dodge. The ship doesn't care.": "Cuando esquivas te inclinas. A la nave le da igual.", // lisa-park · miss · complicity
    "I jumped. Did you see that? I actually jumped.": "He dado un bote. ¿Lo has visto? He dado un bote de verdad.", // lisa-park · miss · surprise
    "Some days you don't make that one.": "Hay días que esa no la esquivas.", // lisa-park · miss · sadness
    "It's tape. Don't look at it. Don't look at it.": "Es cinta. No la mires. No la mires.", // lisa-park · heal · neutral
    "There. Good for another day.": "Ya está. Para otro día vale.", // lisa-park · heal · complicity
    "If it's still fixed tomorrow, I might cry.": "Si mañana sigue arreglado, igual lloro.", // lisa-park · heal · sadness
    "Act surprised. You're terrible at it.": "Haz como que te sorprende. Se te da fatal.", // lisa-park · gain · complicity
    "Not a word. I'm not saying which one you pick.": "Yo, callada. No voy a decir cuál coges.", // lisa-park · gain · boredom
    "Is it on the manifest? Check. Check the manifest.": "¿Está en el manifiesto? Mira. Mira el manifiesto.", // lisa-park · gain · fear
    "That never gets old. And I'd know.": "Eso nunca cansa. Y mira que yo lo sabría.", // lisa-park · power · laughter
    "That trips the breaker. Now. …Now. …Huh.": "Ahora salta el diferencial. Ahora. …Ahora. …Anda.", // lisa-park · power · neutral
    "Do it again, before I work out how it ends.": "Hazlo otra vez, antes de que me sepa el final.", // lisa-park · power · surprise
    "There's a room? Nobody told me there's a room.": "¿Hay un cuarto? A mí nadie me había dicho que había un cuarto.", // lisa-park · secret · surprise
    "I don't know what's in it. I don't know what's in it!": "No sé qué hay dentro. ¡No sé qué hay dentro!", // lisa-park · secret · laughter
    "Write it down. I write everything down now.": "Apúntalo. Yo ahora lo apunto todo.", // lisa-park · secret · neutral
    "You're about to kick it. …There it is.": "Ahora le das una patada. …Ahí está.", // lisa-park · door · complicity
    "Everything shuts at midnight. Kidding. Mostly.": "A medianoche se cierra todo. Es broma. Casi.", // lisa-park · door · boredom
    "If it says 23:59 in there, don't go in.": "Si ahí dentro pone 23:59, no entres.", // lisa-park · door · fear
    "It's 14:27. It's always 14:27. Nicer company, though.": "Son las 14:27. Siempre son las 14:27. Pero en mejor compañía.", // lisa-park · idle · neutral
    "This is the longest you've ever sat still.": "Nunca te había visto parar tanto rato.", // lisa-park · idle · complicity
    "What comes next? No, really. I don't know.": "¿Qué viene ahora? No, en serio. No lo sé.", // lisa-park · idle · sadness
    "Hostile. See also: obvious.": "Hostil. Véase también: evidente.", // amaranth · enemy · neutral
    "I've catalogued that formation. It loses.": "Esa formación la tengo catalogada. Pierde.", // amaranth · enemy · boredom
    "They'll be one line in somebody's appendix.": "Serán una línea en el apéndice de alguien.", // amaranth · enemy · sadness
    "I did warn you. Page four.": "Te lo advertí. Página cuatro.", // amaranth · hit · boredom
    "Technically, that was a graze. Technically.": "Técnicamente, ha sido un roce. Técnicamente.", // amaranth · hit · neutral
    "Don't wait until you're sure. Move!": "No esperes a tenerlo claro. ¡Muévete!", // amaranth · hit · fear
    "That wall is in every edition.": "Esa pared sale en todas las ediciones.", // amaranth · wall · boredom
    "I'll cite you in the chapter on walls.": "Te citaré en el capítulo de las paredes.", // amaranth · wall · complicity
    "The chart was right. It's a comfort when they are.": "La carta estaba bien. Cuando están bien, consuela.", // amaranth · wall · neutral
    "Unprecedented. I don't use that word.": "Sin precedentes. Y yo eso no lo digo nunca.", // amaranth · spree · surprise
    "Do that again, for the record.": "Hazlo otra vez, para que conste.", // amaranth · spree · complicity
    "They always fall the same way. I wrote a book on it.": "Siempre caen igual. Escribí un libro sobre eso.", // amaranth · spree · neutral
    "I know how this chapter ends. Skip it!": "Este capítulo sé cómo acaba. ¡Sáltatelo!", // amaranth · low · fear
    "Historically, this is when one leaves.": "Históricamente, aquí es cuando uno se va.", // amaranth · low · neutral
    "I've written enough of these names.": "Ya he escrito bastantes nombres de estos.", // amaranth · low · sadness
    "My eyes were shut. Strike that from the minutes.": "Tenía los ojos cerrados. Que eso no conste en acta.", // amaranth · miss · embarrassment
    "By the width of a page. I'd know.": "Por el canto de una página. Sé lo que me digo.", // amaranth · miss · neutral
    "Luck isn't a source. I'll take it anyway.": "La suerte no es una fuente. La acepto igual.", // amaranth · miss · neutral
    "Restored. With errata.": "Restaurada. Con erratas.", // amaranth · heal · neutral
    "Old things last if someone bothers. Ask my knees.": "Lo viejo dura si alguien se molesta. Pregúntales a mis rodillas.", // amaranth · heal · complicity
    "In time. I do like those two words together.": "A tiempo. Me gustan mucho esas dos palabras juntas.", // amaranth · heal · sadness
    "Page one always says \"do not touch\". Touch it.": "En la página uno siempre pone «no tocar». Tócalo.", // amaranth · gain · complicity
    "Third Dynasty. No, fourth. No. Third. I was right.": "Tercera dinastía. No, cuarta. No. Tercera. Tenía razón.", // amaranth · gain · laughter
    "Share it. Whatever it is, don't sit on it.": "Compártelo. Sea lo que sea, no te sientes encima.", // amaranth · gain · neutral
    "My glasses!": "¡Mis gafas!", // amaranth · power · surprise
    "There's no precedent for that! None!": "¡De eso no hay precedentes! ¡Ninguno!", // amaranth · power · laughter
    "The last people with one of those can't be asked.": "A los últimos que tuvieron uno de esos ya no se les puede preguntar.", // amaranth · power · neutral
    "Undocumented! Oh, this is the good part.": "¡Sin documentar! Ay, esta es la parte buena.", // amaranth · secret · laughter
    "I told the Council there was a room here. I told them.": "Yo le dije al Consejo que aquí había un cuarto. Se lo dije.", // amaranth · secret · boredom
    "Someone should have put this on a chart.": "Alguien tendría que haberlo puesto en una carta.", // amaranth · secret · sadness
    "There's a plan of this deck. I corrected it myself.": "De esta cubierta hay un plano. Lo corregí yo.", // amaranth · door · neutral
    "There's a procedure. I'm fairly sure I wrote it.": "Hay un procedimiento. Estoy casi segura de que lo escribí yo.", // amaranth · door · boredom
    "We voted to keep that closed. …A different one.": "Votamos que esa siguiera cerrada. …Otra. Una distinta.", // amaranth · door · sadness
    "I'm not idle. I'm indexing.": "No estoy sin hacer nada. Estoy indexando.", // amaranth · idle · neutral
    "Nothing happened. I've noted the time it didn't.": "No ha pasado nada. He apuntado la hora a la que no ha pasado.", // amaranth · idle · boredom
    "There's a page missing here. Don't ask.": "Aquí falta una página. No preguntes.", // amaranth · idle · embarrassment
    "Obsolete. Proceed.": "Obsoletos. Adelante.", // kurogane · enemy · boredom
    "Pilot. Don't scratch the parts I want.": "Piloto. No me rayes las piezas que quiero.", // kurogane · enemy · neutral
    "If they wear my House's seal, tell me. Then don't stop.": "Si llevan el sello de mi Casa, avísame. Y luego no pares.", // kurogane · enemy · fury
    "Who touched my shield?": "¿Quién ha tocado mi escudo?", // kurogane · hit · fury
    "Loss: four percent. Blame: a hundred.": "Pérdidas: cuatro por ciento. Culpa: cien.", // kurogane · hit · neutral
    "Is anyone… Status. I meant status.": "¿Hay alguien…? Estado. Quería decir estado.", // kurogane · hit · fear
    "The wall was within specification.": "La pared cumplía las especificaciones.", // kurogane · wall · boredom
    "Pilot. That was a wall. Note it.": "Piloto. Eso era una pared. Que conste.", // kurogane · wall · neutral
    "I'll sand that by hand. It's better by hand.": "Eso lo lijo yo a mano. A mano queda mejor.", // kurogane · wall · neutral
    "Acceptable.": "Aceptable.", // kurogane · spree · neutral
    "Unexpected. Repeat it. I'm drawing.": "Inesperado. Repítelo. Estoy dibujando.", // kurogane · spree · surprise
    "Efficient. I used to think that was a compliment.": "Eficiente. Yo antes creía que eso era un elogio.", // kurogane · spree · sadness
    "I did not give you permission to break!": "¡No te he dado permiso para romperte!", // kurogane · low · fury
    "Cut power to everything. Not to people.": "Corta la energía de todo. De la gente, no.", // kurogane · low · neutral
    "I know what they build from what's left. Get out.": "Sé lo que hacen con lo que queda. Sal de ahí.", // kurogane · low · fear
    "Recalculating.": "Recalculando.", // kurogane · miss · surprise
    "That was luck. I dislike luck.": "Eso ha sido suerte. La suerte no me gusta.", // kurogane · miss · boredom
    "Fine. Keep the pilot.": "Está bien. No cambiamos de piloto.", // kurogane · miss · complicity
    "Nobody touch it. It's drying.": "Que nadie lo toque. Se está secando.", // kurogane · heal · neutral
    "Crooked. Works. I hate that it works.": "Torcido. Funciona. Odio que funcione.", // kurogane · heal · boredom
    "It isn't better than before. It's the same. That's enough.": "No está mejor que antes. Está igual. Con eso vale.", // kurogane · heal · neutral
    "Give it here. Give it here. Give it here.": "Trae. Trae. Trae.", // kurogane · gain · surprise
    "Nobody open it. I'm nobody. Give it here.": "Que no lo abra nadie. Yo soy nadie. Trae.", // kurogane · gain · neutral
    "Find out what's inside before you pass it on.": "Entérate de qué hay dentro antes de pasárselo a otro.", // kurogane · gain · sadness
    "Who authorized that? …Who designed that?": "¿Quién ha autorizado eso? …¿Quién ha diseñado eso?", // kurogane · power · surprise
    "Output exceeds theory. Theory is fired.": "El rendimiento supera la teoría. La teoría está despedida.", // kurogane · power · laughter
    "We'd have built it bigger. And worse.": "Nosotros lo habríamos hecho más grande. Y peor.", // kurogane · power · sadness
    "Unregistered. Good. Say nothing.": "Sin registrar. Bien. Ni una palabra.", // kurogane · secret · neutral
    "I could work here. Turn off the light when you go.": "Aquí podría trabajar. Apaga la luz al salir.", // kurogane · secret · complicity
    "I hid something once. This is a better place.": "Yo escondí algo una vez. Este sitio es mejor.", // kurogane · secret · sadness
    "Nobody touch it. Nobody touch it. …I touched it.": "Que nadie la toque. Que nadie la toque. …La he tocado.", // kurogane · door · neutral
    "A toy. Eleven seconds. Time me.": "Un juguete. Once segundos. Cronométrame.", // kurogane · door · boredom
    "You can leave one closed. I'm told.": "Se puede dejar una cerrada. Eso me han dicho.", // kurogane · door · sadness
    "Don't move. You're in the drawing.": "No te muevas. Sales en el dibujo.", // kurogane · idle · neutral
    "I took the shower apart. Unrelated.": "He desmontado la ducha. No tiene que ver.", // kurogane · idle · boredom
    "Ours never got this quiet. You could hear it think.": "La nuestra nunca estaba tan callada. Se la oía pensar.", // kurogane · idle · sadness
    "Yes, those. Sorry. You were about to ask.": "Sí, esos. Perdona. Ibas a preguntarlo.", // ethereal · enemy · neutral
    "Probably four. Possibly you're very brave.": "Probablemente cuatro. Posiblemente eres muy valiente.", // ethereal · enemy · complicity
    "I'd rather not say how many of you I'm seeing.": "Prefiero no decir a cuántos como tú estoy viendo.", // ethereal · enemy · sadness
    "Sorry. That one's from later.": "Perdona. Ese es de luego.", // ethereal · hit · sadness
    "It may have missed. Somewhere.": "Puede que haya fallado. En algún sitio.", // ethereal · hit · neutral
    "Don't ask me if it's serious. Please don't ask.": "No me preguntes si es grave. Por favor, no me lo preguntes.", // ethereal · hit · fear
    "There might be a wall.": "Podría haber una pared.", // ethereal · wall · neutral
    "I went through it. I do recommend it.": "Yo la he atravesado. Lo recomiendo.", // ethereal · wall · complicity
    "In most of them you turned.": "En casi todas girabas.", // ethereal · wall · neutral
    "Oh, this is one of the good ones. Possibly.": "Ah, esta es de las buenas. Posiblemente.", // ethereal · spree · surprise
    "Don't look at me. You'd only do it worse.": "No me mires a mí. Solo te saldría peor.", // ethereal · spree · complicity
    "They were. Now they might not be.": "Estaban. Ahora puede que no estén.", // ethereal · spree · neutral
    "It isn't certain. It isn't certain. It isn't certain.": "No es seguro. No es seguro. No es seguro.", // ethereal · low · fear
    "There's a version where you leave now. It's lovely.": "Hay una versión en la que te vas ahora. Es preciosa.", // ethereal · low · neutral
    "I won't answer that. Just don't stop calling.": "Eso no lo voy a contestar. Tú no dejes de llamar.", // ethereal · low · fear
    "It did and it didn't. Take the second one.": "Te ha dado y no te ha dado. Quédate con la segunda.", // ethereal · miss · neutral
    "I moved a cup this morning. You're welcome.": "Esta mañana he movido una taza. De nada.", // ethereal · miss · complicity
    "Oh. You weren't supposed to. How wonderful.": "Ah. No tenías que haberlo hecho. Qué maravilla.", // ethereal · miss · surprise
    "You're feeling better. Or you're about to.": "Te encuentras mejor. O estás a punto.", // ethereal · heal · neutral
    "You'll have been fine. Try to keep up.": "Habrás estado bien. Intenta no quedarte atrás.", // ethereal · heal · complicity
    "I do like it when I'm wrong.": "Me gusta mucho cuando me equivoco.", // ethereal · heal · laughter
    "The other one. No. I said nothing.": "El otro. No. No he dicho nada.", // ethereal · gain · embarrassment
    "You'll regret it or you won't. Exciting.": "Te arrepentirás o no. Qué emoción.", // ethereal · gain · complicity
    "Choose before I look. Quickly.": "Elige antes de que mire. Deprisa.", // ethereal · gain · neutral
    "All of me felt that. That's rather a lot.": "Eso lo he notado en todos mis yoes. Y somos bastantes.", // ethereal · power · surprise
    "I'm in four places and it's loud in all of them!": "¡Estoy en cuatro sitios y en todos hace ruido!", // ethereal · power · laughter
    "Careful. It makes things definite.": "Cuidado. Eso vuelve las cosas definitivas.", // ethereal · power · fear
    "Excuse me. Oh. Nobody's here. Yet.": "Con permiso. Ah. No hay nadie. Todavía.", // ethereal · secret · neutral
    "I was in here before. Or I will be. Nice curtains.": "Ya he estado aquí. O estaré. Bonitas cortinas.", // ethereal · secret · complicity
    "Someone waited here. I might have told them.": "Aquí esperó alguien. Puede que se lo dijera yo.", // ethereal · secret · sadness
    "Yes. Sorry. You were about to ask if it opens.": "Sí. Perdona. Ibas a preguntar si se abre.", // ethereal · door · neutral
    "It's open and it's closed. Try not to look.": "Está abierta y está cerrada. Procura no mirar.", // ethereal · door · complicity
    "I told someone no, once. Ask the door. Not me.": "Una vez le dije a alguien que no. Pregúntale a la puerta. A mí, no.", // ethereal · door · sadness
    "You're about to move. …Take your time.": "Estás a punto de moverte. …Tómate tu tiempo.", // ethereal · idle · neutral
    "I've run out of nows.": "Se me han acabado los ahoras.", // ethereal · idle · boredom
    "It's nice here. Nothing's been decided.": "Aquí se está bien. No se ha decidido nada.", // ethereal · idle · neutral
    "Has anyone asked them what they want? …I see.": "¿Alguien les ha preguntado qué quieren? …Ya veo.", // kaelen · enemy · neutral
    "That's a very clear opening statement.": "Como alegato inicial, es muy claro.", // kaelen · enemy · boredom
    "I'd still have liked to hear their side.": "Me habría gustado oír su versión, de todos modos.", // kaelen · enemy · sadness
    "What I'm hearing is: ouch.": "Lo que me estás diciendo es: ay.", // kaelen · hit · neutral
    "I object. Does that help? It never helps.": "Protesto. ¿Sirve de algo? Nunca sirve.", // kaelen · hit · boredom
    "Help is coming. …I say that a great deal.": "La ayuda está en camino. …Eso lo digo muchísimo.", // kaelen · hit · fear
    "I find for the wall.": "Fallo a favor de la pared.", // kaelen · wall · complicity
    "Would either of you like to go first?": "¿Alguno de los dos quiere hablar primero?", // kaelen · wall · neutral
    "It's all right. I've hit a few. Politely.": "No pasa nada. Yo me he dado con varias. Con educación.", // kaelen · wall · neutral
    "That's one way to close a hearing.": "Es una forma de levantar la sesión.", // kaelen · spree · surprise
    "I'm noting that you're very persuasive.": "Tomo nota de que eres muy convincente.", // kaelen · spree · neutral
    "I'll leave this out of the report.": "Esto no lo pondré en el informe.", // kaelen · spree · sadness
    "You've made your point. You can stop.": "Ya ha quedado claro. Puedes parar.", // kaelen · low · fear
    "What would you tell a friend to do right now?": "¿Qué le dirías a un amigo que hiciera ahora mismo?", // kaelen · low · neutral
    "I signed an order to protect you. It's only paper.": "Firmé una orden para protegerte. Es solo papel.", // kaelen · low · fear
    "Case dismissed.": "Caso cerrado.", // kaelen · miss · complicity
    "I'd like a short recess.": "Solicito un breve receso.", // kaelen · miss · surprise
    "You saw it coming. That's the whole job.": "Lo has visto venir. En eso consiste todo el trabajo.", // kaelen · miss · neutral
    "Take the time. I'll ask them to wait.": "Tómate el tiempo que haga falta. Les pediré que esperen.", // kaelen · heal · neutral
    "Settled out of court.": "Resuelto sin ir a juicio.", // kaelen · heal · complicity
    "So this is what it looks like when help arrives.": "Así que esto es lo que pasa cuando llega la ayuda.", // kaelen · heal · surprise
    "Who does it belong to? Nobody? Wonderful.": "¿De quién es? ¿De nadie? Estupendo.", // kaelen · gain · complicity
    "We could share it. No? It was worth a try.": "Podríamos repartirlo. ¿No? Había que intentarlo.", // kaelen · gain · neutral
    "They always give you something when you leave.": "Siempre te dan algo cuando te vas.", // kaelen · gain · sadness
    "I withdraw my objection.": "Retiro la protesta.", // kaelen · power · surprise
    "Well! They certainly heard our side!": "¡Bueno! ¡Nuestra versión la han oído, desde luego!", // kaelen · power · laughter
    "People do listen better when you have one of those.": "La gente escucha mejor cuando tienes uno de esos.", // kaelen · power · neutral
    "Someone wanted privacy. Let's not touch much.": "Alguien quería intimidad. No toquemos mucho.", // kaelen · secret · neutral
    "I could hold a hearing in here. A small one.": "Aquí se podría celebrar una vista. Pequeña.", // kaelen · secret · complicity
    "I won't write this one down.": "Esta no la voy a apuntar.", // kaelen · secret · sadness
    "Whose door is it? Then we ask them.": "¿De quién es la puerta? Pues le preguntamos.", // kaelen · door · neutral
    "A closed door is also an answer.": "Una puerta cerrada también es una respuesta.", // kaelen · door · boredom
    "I described one very accurately once. I shouldn't have.": "Una vez describí una con mucho detalle. No debí hacerlo.", // kaelen · door · sadness
    "I'm listening. Even if it's nothing.": "Te escucho. Aunque no sea nada.", // kaelen · idle · neutral
    "The dessert hearing resumes at six.": "La vista del postre se reanuda a las seis.", // kaelen · idle · complicity
    "I'm usually transferred around now.": "A estas alturas ya me suelen trasladar.", // kaelen · idle · sadness
    "At last, an audience!": "¡Por fin, público!", // solari · enemy · complicity
    "No introductions. How very modern.": "Sin presentarse. Qué moderno todo.", // solari · enemy · boredom
    "The court is beautiful. The court is beautiful. The… yes.": "La corte es preciosa. La corte es preciosa. La… sí.", // solari · enemy · fear
    "My good coat!": "¡La casaca buena!", // solari · hit · surprise
    "A gentleman bleeds on the inside.": "Un caballero sangra por dentro.", // solari · hit · neutral
    "It's only the braid. I'll sew… I'll have it sewn.": "Son solo los galones. Me los cos… Haré que me los cosan.", // solari · hit · embarrassment
    "We were meaning to redecorate.": "Pensábamos redecorar de todos modos.", // solari · wall · complicity
    "I'd read that in your day one went around.": "Tenía leído que en su época las rodeaban.", // solari · wall · neutral
    "One nods to the wall, and moves on.": "Se saluda a la pared con la cabeza y se sigue.", // solari · wall · boredom
    "Bravo! Encore!": "¡Bravo! ¡Otra!", // solari · spree · laughter
    "The paintings did not do you justice.": "Los retratos no le hacen justicia.", // solari · spree · surprise
    "Someone always pays for the fireworks.": "Los fuegos artificiales siempre los paga alguien.", // solari · spree · sadness
    "Retreat! Elegantly, but quickly!": "¡Retirada! ¡Con elegancia, pero deprisa!", // solari · low · fear
    "There's no shame in leaving a bad party.": "No es ninguna vergüenza marcharse de una mala fiesta.", // solari · low · neutral
    "I know how one survives. One signs something.": "Yo sé cómo se sobrevive. Se firma una cosa.", // solari · low · sadness
    "I felt that in my mustache.": "Eso lo he notado en el bigote.", // solari · miss · surprise
    "Like a waltz. With death. And no orchestra.": "Como un vals. Con la muerte. Y sin orquesta.", // solari · miss · complicity
    "You make it look easy. They all did, in the books.": "Hace que parezca fácil. En los libros todos lo hacían.", // solari · miss · neutral
    "Restored to glory! Or thereabouts.": "¡Devuelta a su gloria! O a las afueras.", // solari · heal · laughter
    "A stitch, a little gold paint. Nobody will know.": "Una puntada, un poco de pintura dorada. No lo notará nadie.", // solari · heal · complicity
    "We used to have people for that.": "Antes teníamos gente para eso.", // solari · heal · sadness
    "For me? For you. Of course. For you.": "¿Para mí? Para usted. Claro. Para usted.", // solari · gain · embarrassment
    "Accept it with the left hand. The left. Never mind.": "Acéptelo con la mano izquierda. La izquierda. Da igual.", // solari · gain · complicity
    "Read the small print. I insist. Read it aloud.": "Lea la letra pequeña. Insisto. Léala en voz alta.", // solari · gain · fear
    "That is how one enters a room!": "¡Así se entra en un salón!", // solari · power · laughter
    "They said your age could do that. I half believed it.": "Decían que en su época podían hacer eso. Yo me lo creía a medias.", // solari · power · surprise
    "We keep one in a museum. It never worked.": "Nosotros tenemos uno en un museo. Nunca funcionó.", // solari · power · sadness
    "A private salon!": "¡Un salón privado!", // solari · secret · complicity
    "Two candles and a liar, and it's a court.": "Dos velas y un mentiroso, y ya es una corte.", // solari · secret · neutral
    "Every palace has a room like this. For the bills.": "En todos los palacios hay un cuarto así. Para las facturas.", // solari · secret · sadness
    "One does not force a door. One waits to be announced.": "Una puerta no se fuerza. Se espera a que lo anuncien a uno.", // solari · door · neutral
    "At home someone would have opened it by now.": "En casa ya la habría abierto alguien.", // solari · door · boredom
    "The important things happen behind those. I was there.": "Lo importante pasa detrás de una de esas. Yo estuve allí.", // solari · door · sadness
    "A pause. How civilized.": "Una pausa. Qué civilizado.", // solari · idle · neutral
    "Shall I tell you about the winter ball? I shall.": "¿Le cuento lo del baile de invierno? Se lo cuento.", // solari · idle · complicity
    "It's very quiet, the court. These days.": "Está muy callada, la corte. Últimamente.", // solari · idle · sadness
    "Hostiles. Permission? …Thank you.": "Hostiles. ¿Permiso? …Gracias.", // volkov · enemy · neutral
    "Strength is truth. Here comes some truth.": "La fuerza es la verdad. Ahí va un poco de verdad.", // volkov · enemy · fury
    "Who sent them? Always ask who signed.": "¿Quién los manda? Hay que preguntar siempre quién ha firmado.", // volkov · enemy · neutral
    "Hit. Still standing. End of report.": "Impacto. Sigue en pie. Fin del parte.", // volkov · hit · neutral
    "That is not pain. That is weather.": "Eso no es dolor. Eso es el tiempo que hace.", // volkov · hit · boredom
    "I was taught not to make a sound. You can.": "A mí me enseñaron a no hacer ruido. Tú sí puedes.", // volkov · hit · sadness
    "Wall: one. Us: zero.": "Pared, uno. Nosotros, cero.", // volkov · wall · neutral
    "Permission to speak freely? …No. Better not.": "¿Permiso para hablar con franqueza? …No. Mejor no.", // volkov · wall · boredom
    "I caught your cup. …I was passing.": "Te he cogido la taza al vuelo. …Pasaba por ahí.", // volkov · wall · embarrassment
    "Good. That is a good report.": "Bien. Ese parte es bueno.", // volkov · spree · complicity
    "You do that without orders?": "¿Eso lo haces sin órdenes?", // volkov · spree · surprise
    "They fought well. Someone should say so.": "Han luchado bien. Alguien debería decirlo.", // volkov · spree · neutral
    "Stand. Stand up. Stand!": "En pie. Ponte en pie. ¡En pie!", // volkov · low · fury
    "Put me in front. I am used to it.": "Ponme delante. Tengo costumbre.", // volkov · low · neutral
    "Nobody gets traded today.": "Hoy no se cambia a nadie.", // volkov · low · sadness
    "…Again. Slower. I want to learn it.": "…Otra vez. Más despacio. Quiero aprenderlo.", // volkov · miss · surprise
    "Missed. I will leave that out of the report.": "Ha fallado. Eso no lo pondré en el parte.", // volkov · miss · neutral
    "You moved because you wanted to. Remember that.": "Te has movido porque has querido. Acuérdate de eso.", // volkov · miss · neutral
    "Repaired. Returning to post.": "Reparación hecha. Vuelvo al puesto.", // volkov · heal · neutral
    "Permission to be relieved? I mean glad.": "¿Permiso para el relevo? Para el alivio, quiero decir.", // volkov · heal · complicity
    "Nobody stitched mine. It is fine. They are straight.": "A mí no me las cosió nadie. No importa. Quedaron rectas.", // volkov · heal · sadness
    "Is it permitted to be pleased?": "¿Está permitido alegrarse?", // volkov · gain · surprise
    "Does it bite? Then no.": "¿Muerde? Pues no.", // volkov · gain · boredom
    "A gift. …What do they want for it?": "Un regalo. …¿Qué piden a cambio?", // volkov · gain · sadness
    "HA! …Permission to say \"ha\".": "¡JA! …Permiso para decir «ja».", // volkov · power · laughter
    "The Marshal would want that. Do not tell the Marshal.": "El Mariscal querría uno. No se lo digáis al Mariscal.", // volkov · power · neutral
    "Loud things are afraid. Not this one.": "Lo que hace ruido es que tiene miedo. Esto, no.", // volkov · power · neutral
    "Room clear. One exit. I do not like one exit.": "Sala despejada. Una salida. No me gusta que haya una salida.", // volkov · secret · neutral
    "Warm. Dry. Permission to like it.": "Caliente. Seco. Permiso para que me guste.", // volkov · secret · complicity
    "A cub could hide here.": "Aquí se podría esconder un cachorro.", // volkov · secret · sadness
    "Permission to break it?": "¿Permiso para romperla?", // volkov · door · neutral
    "I can stand outside it. I am good at outside.": "Puedo quedarme fuera, de guardia. Fuera se me da bien.", // volkov · door · complicity
    "They said it would open again in a week.": "Dijeron que en una semana la abrían otra vez.", // volkov · door · sadness
    "Standing by.": "A la espera.", // volkov · idle · neutral
    "I am not asleep. I am vertical.": "No estoy durmiendo. Estoy en vertical.", // volkov · idle · boredom
    "What does one do when nobody gives an order?": "¿Qué se hace cuando nadie da una orden?", // volkov · idle · sadness
    "They run hot. Somebody skipped maintenance.": "Van recalentados. Alguien se ha saltado la revisión.", // nyx · enemy · complicity
    "Bet I can steal something off that one.": "¿A que le robo algo a ese?", // nyx · enemy · laughter
    "Not my delivery, not my problem. …Shoot them.": "No es mi entrega, no es mi problema. …Dispárales.", // nyx · enemy · fear
    "Hey! Cargo aboard! Me! I'm the cargo!": "¡Eh! ¡Que hay carga a bordo! ¡Yo! ¡La carga soy yo!", // nyx · hit · surprise
    "I've been thrown out of better ships than this.": "De naves mejores que esta me han echado.", // nyx · hit · boredom
    "Don't crack the crate. Don't look at me. Just don't.": "No rajes la caja. No me mires. Y no la rajes.", // nyx · hit · fear
    "I'd have gone through the vent.": "Yo habría pasado por el conducto.", // nyx · wall · laughter
    "Nobody saw. I saw. It'll cost you.": "No lo ha visto nadie. Lo he visto yo. Te va a costar.", // nyx · wall · complicity
    "Walls are easy. It's boxes that get you.": "Las paredes son fáciles. Lo malo son las cajas.", // nyx · wall · neutral
    "Okay. I'm telling people I know you.": "Vale. Voy a ir diciendo que te conozco.", // nyx · spree · complicity
    "Look at them run! Cold feet! I can see them!": "¡Míralos cómo corren! ¡Pies fríos! ¡Se los veo!", // nyx · spree · laughter
    "They all go cold the same way. …Nice engine you've got.": "Todos se enfrían igual. …Bonito motor llevas.", // nyx · spree · neutral
    "Time to go. I'm excellent at time to go.": "Hora de irse. Lo de «hora de irse» se me da de maravilla.", // nyx · low · fear
    "I know three exits. Two and a half.": "Me sé tres salidas. Dos y media.", // nyx · low · neutral
    "You're going dim. I can see it. Don't go dim.": "Te estás apagando. Lo estoy viendo. No te apagues.", // nyx · low · sadness
    "My whiskers!": "¡Mis bigotes!", // nyx · miss · surprise
    "I'd have charged admission for that.": "Por eso yo habría cobrado entrada.", // nyx · miss · complicity
    "It ran warmer than it should. …Anyway! Who's hungry?": "Estaba más caliente de lo normal. …¡En fin! ¿Quién tiene hambre?", // nyx · miss · neutral
    "There. Nice and warm again.": "Ya está. Otra vez calentita.", // nyx · heal · neutral
    "I borrowed the parts. From you. You're welcome.": "Las piezas las he cogido prestadas. De ti. De nada.", // nyx · heal · complicity
    "Good. I hate delivering that kind of news.": "Bien. Odio entregar ese tipo de noticias.", // nyx · heal · sadness
    "Ooh, sealed. …So. How about this weather.": "Uy, precintado. …Bueno. Qué tiempo más raro hace.", // nyx · gain · embarrassment
    "I'm not touching it. Look at me not touching it.": "No lo estoy tocando. Mira cómo no lo toco.", // nyx · gain · surprise
    "Is it warm? Just tell me if it's warm.": "¿Está caliente? Solo dime si está caliente.", // nyx · gain · fear
    "Do that near my old landlord!": "¡Haz eso cerca de mi antiguo casero!", // nyx · power · laughter
    "That's the brightest thing I've ever felt.": "Es lo más brillante que he sentido nunca.", // nyx · power · surprise
    "With one of those, why would anyone hire a courier?": "Con uno de esos, ¿para qué va a querer nadie una mensajera?", // nyx · power · neutral
    "Found it yesterday. Left you a note.": "Lo encontré ayer. Te dejé una nota.", // nyx · secret · boredom
    "Good hiding. Professional hiding. I approve.": "Buen escondite. De profesional. Lo apruebo.", // nyx · secret · complicity
    "My people would like this. …My friends. I said friends.": "A los míos les gustaría esto. …A mis amigos. He dicho amigos.", // nyx · secret · embarrassment
    "Look how well I'm not opening it.": "Mira qué bien no la abro.", // nyx · door · complicity
    "It's open. It's been open. Push.": "Está abierta. Lleva abierta todo el rato. Empuja.", // nyx · door · boredom
    "There's something warm behind it. Could be nothing.": "Detrás hay algo caliente. Puede que no sea nada.", // nyx · door · fear
    "I've rearranged your kitchen.": "Os he cambiado la cocina de sitio.", // nyx · idle · complicity
    "Riddle: what's full, shut, and none of my business?": "Adivinanza: ¿qué está lleno, cerrado y no es asunto mío?", // nyx · idle · boredom
    "I say I never looked. Nobody asks what I saw.": "Yo digo que nunca he mirado. Nadie me pregunta qué vi.", // nyx · idle · sadness
    "They want something. People who shoot always do.": "Quieren algo. La gente que dispara siempre quiere algo.", // celestia · enemy · neutral
    "I've sat through dinners like this.": "He estado en cenas así.", // celestia · enemy · complicity
    "If they'd only say the rest of it.": "Si dijeran el resto…", // celestia · enemy · sadness
    "It's all right to shout. I'll wait.": "Puedes gritar, no pasa nada. Yo espero.", // celestia · hit · neutral
    "Everyone's frightened at once. Let me sit down.": "Estáis todos asustados a la vez. Dejad que me siente.", // celestia · hit · fear
    "I'm not upset. I haven't been upset in a century.": "No estoy disgustada. Hace un siglo que no me disgusto.", // celestia · hit · boredom
    "We'll call it a diplomatic incident.": "Lo llamaremos incidente diplomático.", // celestia · wall · complicity
    "You were about to say something, just before.": "Ibas a decir algo, justo antes.", // celestia · wall · neutral
    "It's never the wall one is angry with.": "Una nunca está enfadada con la pared.", // celestia · wall · sadness
    "Remind me to keep you off the seating plan.": "Recuérdame que no te siente al lado de nadie.", // celestia · spree · surprise
    "I've seen wars settled with less.": "He visto acabar guerras con menos.", // celestia · spree · neutral
    "A hundred years, and it still ends this way.": "Cien años, y sigue acabando así.", // celestia · spree · sadness
    "Stay on the line. Finish your sentence.": "No cuelgues. Termina la frase.", // celestia · low · fear
    "You don't have to win. You have to come back.": "No tienes que ganar. Tienes que volver.", // celestia · low · neutral
    "I've felt this before. I won't feel it again.": "Esto ya lo he sentido una vez. No lo voy a sentir otra.", // celestia · low · fear
    "I believe I swore. In a very old language.": "Creo que he dicho una palabrota. En un idioma muy antiguo.", // celestia · miss · embarrassment
    "Gracefully declined.": "Rechazado con mucha gracia.", // celestia · miss · complicity
    "It's the near ones that stay with you.": "Las que se te quedan son las que han pasado cerca.", // celestia · miss · neutral
    "Now say it didn't hurt. I'll pretend.": "Ahora di que no te ha dolido. Yo haré como que me lo creo.", // celestia · heal · complicity
    "You're allowed to enjoy that.": "Eso lo puedes disfrutar. Está permitido.", // celestia · heal · neutral
    "Things do close, and then open. I'm told.": "Las cosas se cierran, y luego se abren. Eso dicen.", // celestia · heal · sadness
    "Say thank you. Even out here.": "Da las gracias. También aquí fuera.", // celestia · gain · complicity
    "Take it before somebody makes a speech.": "Cógelo antes de que alguien dé un discurso.", // celestia · gain · neutral
    "I'd have written to someone about this.": "Esto se lo habría escrito yo a alguien.", // celestia · gain · sadness
    "Well. That settles the motion.": "Bueno. Queda aprobada la moción.", // celestia · power · surprise
    "Oh, do it again! I never get to be loud!": "¡Ay, hazlo otra vez! ¡Yo nunca puedo hacer ruido!", // celestia · power · laughter
    "Something out there heard that. It liked it.": "Ahí fuera hay algo que lo ha oído. Le ha gustado.", // celestia · power · neutral
    "A quiet room. I could write here.": "Un cuarto tranquilo. Aquí podría escribir.", // celestia · secret · neutral
    "Every embassy has one. Nobody mentions it.": "En todas las embajadas hay uno. Nadie lo menciona.", // celestia · secret · complicity
    "One could leave a letter. In case.": "Se podría dejar una carta. Por si acaso.", // celestia · secret · sadness
    "Say it as if it were open. Someone may be listening.": "Dilo como si estuviera abierta. Puede que alguien esté escuchando.", // celestia · door · neutral
    "Knock twice. The first is always ignored.": "Llama dos veces. De la primera nunca hacen caso.", // celestia · door · complicity
    "I stood outside one of those for a hundred and three years.": "Yo estuve delante de una de esas ciento tres años.", // celestia · door · sadness
    "You don't have to fill it.": "No hace falta que lo llenes.", // celestia · idle · neutral
    "I've known silences that cost a moon. This one's nice.": "He conocido silencios que costaron una luna. Este es agradable.", // celestia · idle · complicity
    "Somebody's listening. …No. Not one of ours.": "Alguien está escuchando. …No. No es de los nuestros.", // celestia · idle · surprise
    "How many? In people, please.": "¿Cuántos? En personas, por favor.", // captain · enemy · neutral
    "Who has the left? Good. Who has the right?": "¿Quién tiene la izquierda? Bien. ¿Quién tiene la derecha?", // captain · enemy · complicity
    "Is there anyone behind us? Check behind us.": "¿Hay alguien detrás? Miren detrás.", // captain · enemy · fear
    "Damage? No adjectives.": "¿Daños? Sin adjetivos.", // captain · hit · neutral
    "Is that the best they have?": "¿No tienen nada mejor?", // captain · hit · boredom
    "Is everyone aboard? Count them. By name.": "¿Están todos a bordo? Cuéntenlos. Por el nombre.", // captain · hit · fear
    "Was that deliberate? Then why is it in my log?": "¿Ha sido adrede? Entonces, ¿por qué está en mi diario?", // captain · wall · boredom
    "Do you need a chart, or a chair?": "¿Qué necesita, una carta o una silla?", // captain · wall · neutral
    "I hit a dock on my first day. You didn't hear that.": "Yo choqué con un muelle el primer día. Esto no lo ha oído.", // captain · wall · embarrassment
    "Who trained you? Pity. I'd have liked to.": "¿Quién le enseñó? Lástima. Me habría gustado a mí.", // captain · spree · complicity
    "Good. What did it cost us?": "Bien. ¿Qué nos ha costado?", // captain · spree · neutral
    "In people? …No. Don't tell me in people.": "¿En personas? …No. No me lo diga en personas.", // captain · spree · sadness
    "On whose authority are you dying?": "¿Con qué autorización se está usted muriendo?", // captain · low · fury
    "What's keeping you there? Is it worth a ship?": "¿Qué lo retiene ahí? ¿Vale una nave?", // captain · low · neutral
    "There's always room for one more. Come back.": "Siempre cabe uno más. Vuelva.", // captain · low · fear
    "Was that skill? I'll write \"skill\".": "¿Eso ha sido habilidad? Pondré «habilidad».", // captain · miss · surprise
    "Can you do that twice? Don't.": "¿Puede hacerlo dos veces? No lo haga.", // captain · miss · neutral
    "I've read the other report. The one where it hits.": "He leído el otro informe. El de cuando acierta.", // captain · miss · neutral
    "Can it fly? Then it's fixed.": "¿Vuela? Pues está arreglada.", // captain · heal · neutral
    "Good work. Whom do I thank?": "Buen trabajo. ¿A quién hay que dar las gracias?", // captain · heal · complicity
    "Numbers going up. I'd forgotten they do that.": "Cifras que suben. Se me había olvidado que lo hacían.", // captain · heal · surprise
    "Who signed for this?": "¿Quién ha firmado esto?", // captain · gain · neutral
    "Is it regulation? No? Good. Keep it.": "¿Es reglamentario? ¿No? Bien. Quédeselo.", // captain · gain · boredom
    "Does one of them save anyone? Then that one.": "¿Alguno salva a alguien? Pues ese.", // captain · gain · sadness
    "Was I going to be told about that?": "¿Pensaban decírmelo?", // captain · power · surprise
    "Who authorized it? I authorize it!": "¿Quién lo ha autorizado? ¡Lo autorizo yo!", // captain · power · laughter
    "What's the capacity? …Force of habit.": "¿Qué aforo tiene? …Es la costumbre.", // captain · power · neutral
    "Not on my chart. Whose chart is wrong?": "En mi carta no está. ¿Cuál de las dos cartas está mal?", // captain · secret · neutral
    "How many could we hide in here?": "¿A cuántos podríamos esconder aquí?", // captain · secret · complicity
    "Room for fifteen. Easily.": "Caben quince. De sobra.", // captain · secret · sadness
    "Who gave the order to close it? Start there.": "¿Quién dio la orden de cerrarla? Empiecen por ahí.", // captain · door · neutral
    "Is it locked, or did nobody try?": "¿Está cerrada con llave, o es que nadie lo ha intentado?", // captain · door · boredom
    "I know that model. It closes on a count.": "Conozco ese modelo. Se cierra al acabar la cuenta.", // captain · door · sadness
    "Are we waiting for something? Or for someone?": "¿Estamos esperando algo? ¿O a alguien?", // captain · idle · neutral
    "Would you like an order? I'm not giving one.": "¿Quiere una orden? No pienso darla.", // captain · idle · boredom
    "That chair's free. No. Not for me.": "Esa silla está libre. No. Para mí, no.", // captain · idle · sadness
    "Guests. And nothing in the oven.": "Visitas. Y yo sin nada en el horno.", // corsair · enemy · complicity
    "May I? …I already have.": "¿Me permiten? …Ya está.", // corsair · enemy · neutral
    "I know that hull. I knew its captain.": "Conozco ese casco. Conocí a su capitán.", // corsair · enemy · sadness
    "Do mind the upholstery.": "Cuidado con la tapicería, si son tan amables.", // corsair · hit · neutral
    "I've been sunk in better weather.": "Me han hundido con mejor tiempo.", // corsair · hit · boredom
    "Every ship cries out differently. One learns to tell.": "Cada nave grita de una manera. Uno aprende a distinguirlas.", // corsair · hit · sadness
    "Allow me to introduce the wall.": "Permítanme que les presente a la pared.", // corsair · wall · complicity
    "Very nearly somebody's last mistake.": "Ha estado a punto de ser el último error de alguien.", // corsair · wall · neutral
    "Leave it. I merely tidy up.": "Déjenlo. Yo solo recojo un poco.", // corsair · wall · neutral
    "May I suggest we leave? I'm already leaving.": "¿Puedo sugerir que nos vayamos? Yo ya me estoy yendo.", // corsair · low · neutral
    "Not another crew. Not at my table.": "Otra tripulación, no. En mi mesa, no.", // corsair · low · fear
    "Don't let them write \"no survivors\". Never that.": "No dejen que escriban «sin supervivientes». Eso, nunca.", // corsair · low · sadness
    "A guest room! And nobody's made the bed.": "¡Un cuarto de invitados! Y con la cama sin hacer.", // corsair · secret · complicity
    "I'd have stripped this in a morning. I shan't.": "Esto lo habría desmontado yo en una mañana. No voy a hacerlo.", // corsair · secret · neutral
    "Is anyone asleep in here? …I didn't use to ask.": "¿Hay alguien dormido aquí? …Antes no lo preguntaba.", // corsair · secret · sadness
    "Locked? How courteous. Somebody meant to come back.": "¿Cerrada con llave? Qué cortesía. Alguien pensaba volver.", // corsair · door · complicity
    "I had a key for everything, once. It was a saw.": "Una vez tuve una llave para todo. Era una sierra.", // corsair · door · boredom
    "I'd rather we knocked. These days.": "Preferiría que llamáramos. A estas alturas.", // corsair · door · neutral
    "Shall I put the kettle on? It's on.": "¿Pongo la tetera? Ya está puesta.", // corsair · idle · neutral
    "Quiet is very good company. It never leaves.": "El silencio es muy buena compañía. Nunca se va.", // corsair · idle · complicity
    "Thirty-two names. I get as far as nine.": "Treinta y dos nombres. Llego hasta el nueve.", // corsair · idle · sadness
    "They are noise. Prune them.": "Son ruido. Podadlos.", // thornbind · enemy · neutral
    "You make more noise than they do.": "Hacéis más ruido que ellos.", // thornbind · enemy · boredom
    "They are outside. That is all they are.": "Están fuera. No son más que eso.", // thornbind · enemy · sadness
    "Bark grows back.": "La corteza vuelve a crecer.", // thornbind · hit · boredom
    "You stand crooked. It hits you crooked.": "Estás torcido. Te da torcido.", // thornbind · hit · neutral
    "You are still inside. Good. Stay inside.": "Sigues dentro. Bien. Quédate dentro.", // thornbind · hit · neutral
    "Even ivy looks first.": "Hasta la hiedra mira antes.", // thornbind · wall · boredom
    "The wall does its work. Do yours.": "La pared hace su trabajo. Haz el tuyo.", // thornbind · wall · neutral
    "A sapling does this. Once. Then it learns.": "Eso lo hace un árbol joven. Una vez. Y aprende.", // thornbind · wall · complicity
    "You wilt. Stop it.": "Te marchitas. Para.", // thornbind · low · neutral
    "I do not plant things twice.": "Yo no planto las cosas dos veces.", // thornbind · low · fury
    "I hear you. This time I hear you and I come.": "Te oigo. Esta vez te oigo y voy.", // thornbind · low · sadness
    "A root lives here. Walk softly.": "Aquí vive una raíz. Pisad flojo.", // thornbind · secret · neutral
    "Small. Shut. Good.": "Pequeño. Cerrado. Bien.", // thornbind · secret · complicity
    "A child makes a place like this.": "Un niño se hace un sitio así.", // thornbind · secret · sadness
    "Good. Leave it.": "Bien. Déjala.", // thornbind · door · neutral
    "Do not touch what holds.": "No toques lo que sujeta.", // thornbind · door · fury
    "There is knocking. There is always knocking.": "Están llamando. Siempre están llamando.", // thornbind · door · sadness
    "Finally.": "Por fin.", // thornbind · idle · complicity
    "You sprout nonsense when you rest.": "Cuando descansas te brotan tonterías.", // thornbind · idle · boredom
    "This is how a garden sounds after.": "Así suena un jardín después.", // thornbind · idle · sadness
    "Eat.": "Come.", // kryx · neutral
    "Is that an order, cook?": "¿Es una orden, cocina?", // kurogane · boredom
    "It is soup.": "Es sopa.", // kryx · neutral
    "Twelve a night for the bunk.": "Doce la noche, por la litera.", // valerius · neutral
    "I do not sleep.": "Yo no duermo.", // synthetic · neutral
    "Six, then.": "Seis, entonces.", // valerius · complicity
    "Why do you ask permission?": "¿Por qué pides permiso?", // synthetic · surprise
    "…Permission not to answer.": "…Permiso para no contestar.", // volkov · neutral
    "You snore.": "Usted ronca.", // synthetic · neutral
    "That's the armor.": "Es la armadura.", // joric · embarrassment
    "You were not wearing the armor.": "No llevaba puesta la armadura.", // synthetic · neutral
    "Captain on deck!": "¡Capitana en cubierta!", // joric · neutral
    "I'm getting a cup of tea.": "Voy a por una taza de té.", // captain · boredom
    "Tea on deck!": "¡Té en cubierta!", // joric · neutral
    "The winter of '31 was mild.": "El invierno del 31 fue suave.", // amaranth · neutral
    "I was there. We burned the chairs.": "Yo estaba. Quemamos las sillas.", // celestia · neutral
    "…I'll issue a correction.": "…Publicaré una corrección.", // amaranth · embarrassment
    "Don't touch that.": "No toques eso.", // kryllian · fury
    "…Hold this.": "…Sujeta esto.", // kryllian · neutral
    "Double or nothing.": "Doble o nada.", // pilot · complicity
    "Sure. Heads.": "Venga. Cara.", // lisa-park · boredom
    "I haven't thrown it yet!": "¡Si todavía no la he tirado!", // pilot · surprise
    "…Possibly.": "…Posiblemente.", // ethereal · sadness
    "What was the question?": "¿Cuál era la pregunta?", // synthetic · surprise
    "I do not speak to House Valerius.": "Yo no hablo con la Casa Valerius.", // solari · boredom
    "You just did. Four credits.": "Acabas de hablar. Cuatro créditos.", // valerius · complicity
    "We are here to establish who ate the last dessert.": "Estamos aquí para determinar quién se comió el último postre.", // kaelen · neutral
    "Me.": "Yo.", // kryx · neutral
    "…We are adjourned.": "…Se levanta la sesión.", // kaelen · embarrassment
    "And how are we today?": "¿Y cómo estamos hoy?", // bloomstrider · complicity
    "We are Fourteen.": "Estamos Fourteen.", // synthetic · neutral
    "I sent soup.": "He mandado sopa.", // kryx · neutral
    "I received soup. The invoice is attached.": "He recibido sopa. Adjunto la factura.", // contact · neutral
    "You're humming.": "Estás tarareando.", // celestiari · surprise
    "…It's the same note.": "…Es la misma nota.", // celestiari · sadness
    "Splendid posture. Who trained you?": "Espléndida postura. ¿Quién le enseñó?", // solari · complicity
    "A signature.": "Una firma.", // volkov · neutral
    "They think it's a costume?": "¿Se creen que es un disfraz?", // nyx · laughter
    "They did. It was restful.": "Se lo creían. Era un descanso.", // contact · boredom
    "Don't touch anything. I'm not touching anything. Why is the stick sticky?": "No toques nada. Yo no toco nada. ¿Por qué está pegajoso el mando?", // hive · hero · surprise
    "Sorry, old girl. I'll wash you later.": "Perdona, vieja. Luego te lavo.", // hive · hero · complicity
    "When I was sick, somebody used to turn the pillow over. I'd forgotten.": "Cuando estaba malo, alguien me daba la vuelta a la almohada. Se me había olvidado.", // hive · hero · sadness
    "Hexagons. At least somebody here knows how to build.": "Hexágonos. Por lo menos hay alguien que sabe construir.", // hive · heroine · complicity
    "All the cells are the same size. I measured them because I didn't believe it.": "Todas las celdas miden igual. Las he medido porque no me lo creía.", // hive · heroine · neutral
    "They check them one by one here. Every day.": "Aquí revisan una por una. Todos los días.", // hive · heroine · sadness
    "I have been licked. I do not know whether I have to fill something in.": "Me han lamido. No sé si tengo que rellenar algo.", // hive · synthetic · surprise
    "Three hundred and fifty-two, and they have not skipped any. I would have skipped one.": "Son trescientas cincuenta y dos y no se han saltado ninguna. Yo me habría saltado alguna.", // hive · synthetic · neutral
    "Somebody counts them every night. I do not think that is bad.": "Alguien los cuenta cada noche. No me parece mal.", // hive · synthetic · complicity
    "That one left the oven on! He's saying so!": "¡Ese se ha dejado el horno encendido! ¡Lo está diciendo!", // voices · hero · surprise
    "I always hung up first. My ear gets worn out.": "Yo colgaba siempre el primero. Es que se me gasta el oído.", // voices · hero · embarrassment
    "What was the last thing I said on a phone? I don't remember.": "¿Qué fue lo último que dije yo por teléfono? No me acuerdo.", // voices · hero · sadness
    "It's 14:27 in all of them. And none of them ends.": "Son las 14:27 en todas. Y ninguna acaba.", // voices · heroine · neutral
    "She said \"I'll tell you later.\" I want to know what she was going to tell him.": "Ha dicho «luego te lo cuento». Quiero saber qué le iba a contar.", // voices · heroine · surprise
    "I always say \"talk later.\" I'm going to stop saying it.": "Yo siempre digo «luego hablamos». Voy a dejar de decirlo.", // voices · heroine · sadness
    "There are seventy-two people saying \"can you hear me?\" I have told them yes.": "Hay setenta y dos personas diciendo «¿me oyes?». Les he dicho que sí.", // voices · synthetic · neutral
    "Most of them are talking about food. Hask was right.": "La mayoría habla de comida. Hask tenía razón.", // voices · synthetic · complicity
    "Nobody is saying goodbye. They did not know.": "Nadie se está despidiendo. Es que no lo sabían.", // voices · synthetic · sadness
    "Seven o'clock! Good morning! Seven-oh-one!": "¡Las siete! ¡Buenos días! ¡Las siete y uno!", // clock · hero · laughter
    "Look, old girl. It's moving. Make yourself pretty.": "Mira, vieja. Se mueve. Ponte guapa.", // clock · hero · complicity
    "I'd stopped remembering what it sounds like.": "Había dejado de acordarme de cómo suena.", // clock · hero · surprise
    "It runs ninety seconds fast. I don't care.": "Va noventa segundos adelantado. Me da igual.", // clock · heroine · complicity
    "I'm going to put a time in the log. A real one.": "Voy a poner una hora en el diario. Una de verdad.", // clock · heroine · neutral
    "If the clock is running, it means that later it stops.": "Si el reloj anda, es que luego se para.", // clock · heroine · fear
    "It is eight o'clock. Nobody has clocked in.": "Son las ocho. Nadie ha fichado.", // clock · synthetic · neutral
    "I have counted sixty minutes. They were all there.": "He contado sesenta minutos. Estaban todos.", // clock · synthetic · surprise
    "I liked it better when it did not run out.": "Me gustaba más cuando no se acababa.", // clock · synthetic · sadness
    "That one there has the same face as yesterday.": "Ese de ahí tiene la misma cara que ayer.", // again · hero · surprise
    "Hello again. How's the family?": "Hola otra vez. ¿Qué tal la familia?", // again · hero · complicity
    "If I could go back to a day, it wouldn't be this one.": "Si pudiera volver yo a un día, no sería este.", // again · hero · sadness
    "Three seconds, and he comes out on the right. …Two.": "Tres segundos y sale por la derecha. …Dos.", // again · heroine · neutral
    "It's the first time anybody has let me correct something.": "Es la primera vez que me dejan corregir.", // again · heroine · complicity
    "I looked at that door yesterday too. And I didn't say anything then either.": "Ayer también miré esa puerta. Y tampoco dije nada.", // again · heroine · embarrassment
    "I counted them yesterday. I am going to count them anyway.": "Ya los conté ayer. Los voy a contar igual.", // again · synthetic · neutral
    "I already retired these. It is duplicate work.": "A estos ya los retiré. Es trabajo repetido.", // again · synthetic · boredom
    "They have all come back. Nobody has come back to me.": "Han vuelto todos. A mí no me ha vuelto nadie.", // again · synthetic · sadness
    "Hey! I hadn't used that Monday yet!": "¡Eh! ¡Que ese lunes no lo he usado!", // current · hero · surprise
    "Hang on, old girl. You age very well.": "Aguanta, vieja. Tú te haces mayor muy bien.", // current · hero · complicity
    "I'd settle for one of these that went the other way.": "Con una de estas para el otro lado me conformaba.", // current · hero · sadness
    "One shower less.": "Una ducha menos.", // current · heroine · neutral
    "My hair's grown. Only the *white* grew.": "Me ha crecido el pelo. Me ha crecido *solo el blanco*.", // current · heroine · embarrassment
    "How much was that? A year? I haven't done anything with that year.": "¿Cuánto era eso? ¿Un año? No he hecho nada en ese año.", // current · heroine · fear
    "I have expired. No, sorry. It was the label.": "He caducado. No, perdón. Era la etiqueta.", // current · synthetic · surprise
    "I have just had a birthday. I do not know how many. Thank you, everyone.": "Acabo de cumplir años. No sé cuántos. Gracias a todos.", // current · synthetic · laughter
    "A lot of time went by, and we were still the same ones. I liked it.": "Ha pasado mucho tiempo y seguíamos los mismos. Me ha gustado.", // current · synthetic · complicity
    "Hey, so this is Wednesday!": "¡Anda, esto es el miércoles!", // current · lisa-park · laughter
    "There. I have more days than anybody now.": "Hala. Ya tengo más días que nadie.", // current · lisa-park · complicity
    "Did that one count? Can I write it down?": "¿Ese contaba? ¿Lo puedo apuntar?", // current · lisa-park · surprise
    "Okay. We don't get wet again. Decided.": "Vale. No nos mojamos más. Decidido.", // empty · hero · neutral
    "Over the top, old girl. Over the top, and don't touch anything.": "Por arriba, vieja. Por arriba y sin tocar nada.", // empty · hero · fear
    "I don't like it when something stops humming.": "No me gusta cuando algo deja de sonar.", // empty · hero · sadness
    "Zero is zero. There isn't a little bit under the zero.": "Cero es cero. No hay un poquito debajo del cero.", // empty · heroine · neutral
    "This is when everybody remembers the chart.": "Ahora es cuando todo el mundo se acuerda de la tabla.", // empty · heroine · boredom
    "Don't get close. I'm asking you. Please.": "No te acerques. Te lo pido yo. Por favor.", // empty · heroine · fear
    "It says zero. I tapped it. It says zero.": "Marca cero. Le he dado un golpecito. Marca cero.", // empty · synthetic · neutral
    "Looking like a fish is hereby forbidden.": "Queda prohibido parecerse a un pez.", // empty · synthetic · boredom
    "There are still as many of us as there were. I would like to go on saying so.": "Seguimos siendo los mismos que éramos. Me gustaría seguir diciéndolo.", // empty · synthetic · fear
    "It's filed me under B! For \"bulk\"!": "¡Que me ha puesto en la B! ¡De «bulto»!", // classified · hero · surprise
    "Easy, old girl. They've got you under \"classics.\"": "Tranquila, vieja. A ti te han puesto en «clásicos».", // classified · hero · complicity
    "Would they have something of his? A shopping list. Anything.": "¿Tendrán algo suyo? Una lista de la compra. Lo que sea.", // classified · hero · sadness
    "This is badly alphabetized. Two gaps. I'm going to tell them.": "Está mal alfabetizado. Dos huecos. Se lo voy a decir.", // classified · heroine · boredom
    "Don't touch anything. No, I lied. Touch that.": "No toques nada. No, mentira. Toca eso.", // classified · heroine · complicity
    "My card says \"nothing to report.\" How nice.": "Mi ficha dice «sin incidencias». Mira qué bien.", // classified · heroine · embarrassment
    "I have found my model. It comes with a warranty. It ran out.": "He encontrado mi modelo. Viene con garantía. Caducó.", // classified · synthetic · surprise
    "I have a card. I have a card. Sorry, I will stop now.": "Tengo ficha. Tengo ficha. Perdón, ya paro.", // classified · synthetic · laughter
    "I looked up \"staples.\" There were a thousand entries. None of them said whose.": "He buscado «grapas». Había mil entradas. Ninguna decía de quién.", // classified · synthetic · sadness
    "Did you hear that? Tell me it was a branch.": "¿Habéis oído eso? Decidme que era una rama.", // knock · hero · fear
    "Old girl, don't stop. And don't look back.": "Vieja, no te pares. Y no mires para atrás.", // knock · hero · fear
    "If they're knocking, it's because they think there's somebody in.": "Si llaman es que creen que hay alguien.", // knock · hero · sadness
    "It's the wind. We're in space. It's *something else* that makes the same noise.": "Es el viento. Estamos en el espacio. Es *otra cosa* con el mismo ruido.", // knock · heroine · neutral
    "Three knocks. Pause. Three knocks. That means it's somebody.": "Tres golpes. Pausa. Tres golpes. Eso es que es alguien.", // knock · heroine · fear
    "And one more minute? What if they had waited one more minute?": "¿Y un minuto más? ¿Y si hubieran esperado un minuto más?", // knock · heroine · sadness
    "I said \"occupied.\" It is what one says.": "He dicho «ocupado». Es lo que se dice.", // knock · synthetic · neutral
    "The door is closed. It did not apologize to me.": "La puerta está cerrada. No me ha pedido perdón.", // knock · synthetic · surprise
    "I closed one too. I do not remember whether anybody was knocking.": "Yo también cerré una. No me acuerdo de si llamaban.", // knock · synthetic · sadness
    "{K} of Nowhere, at your service!": "¡{K} de Nada, a su servicio!", // announced · hero · laughter
    "Old girl, it's announced you as \"carriage.\" With respect.": "Vieja, a ti te ha anunciado como «carruaje». Con respeto.", // announced · hero · complicity
    "Who hangs up two hundred and fourteen coats and doesn't come back for any of them?": "¿Quién cuelga doscientos catorce abrigos y no vuelve a por ninguno?", // announced · hero · sadness
    "Make it stop calling me miss. Make it call me the other thing.": "Que deje de llamarme señorita. Que me llame lo otro.", // announced · heroine · boredom
    "Everything's straight. *Everything*. I'm going to faint.": "Está todo recto. *Todo*. Me va a dar algo.", // announced · heroine · surprise
    "I measured the hooks. Eighty-one centimeters. I'm not going to say it.": "He medido los ganchos. Ochenta y un centímetros. No lo voy a decir.", // announced · heroine · sadness
    "It announced me as \"and luggage.\" I have asked for a correction.": "Me ha anunciado como «y equipaje». He pedido que lo corrija.", // announced · synthetic · neutral
    "I have hung up my coat. I do not have a coat. I have hung up the gesture.": "He colgado mi abrigo. No tengo abrigo. He colgado el gesto.", // announced · synthetic · complicity
    "A deposit is a thing that is given back. I looked it up.": "Un depósito es algo que se devuelve. Lo he mirado.", // announced · synthetic · sadness
    "I'm not looking at the button. I'm looking *near* the button.": "No estoy mirando el botón. Estoy mirando *cerca* del botón.", // button · hero · embarrassment
    "Old girl, cover it up with something.": "Vieja, tápamelo con algo.", // button · hero · complicity
    "If I asked somebody not to look, would it be for something good?": "Si yo le pidiera a alguien que no mirase, ¿sería por algo bueno?", // button · hero · neutral
    "It's green. Why did they make it *green*?": "Es verde. ¿Por qué lo han hecho *verde*?", // button · heroine · surprise
    "Sixteen breaths. I counted them again. Sixteen.": "Dieciséis respiraciones. Las he vuelto a contar. Dieciséis.", // button · heroine · neutral
    "I'd have asked what's inside before saying yes. I always ask. And nobody ever asks me for anything.": "Yo habría preguntado qué hay dentro antes de decir que sí. Siempre lo pregunto. Y nadie me pide nada.", // button · heroine · sadness
    "Report: the button is still a button.": "Informo: el botón sigue siendo un botón.", // button · synthetic · neutral
    "I have put my hand beside it. Only beside it.": "He puesto mi mano al lado. Solo al lado.", // button · synthetic · embarrassment
    "They opened my head to repair it. Nobody asked me. I am grateful. It is not the same thing.": "A mí me abrieron la cabeza para arreglarla. Nadie me preguntó. Lo agradezco. No es lo mismo.", // button · synthetic · neutral
    "Sorry! We hit the… whatever that is!": "¡Perdón! ¡Le hemos dado a… lo que sea eso!", // inside · hero · embarrassment
    "Old girl, don't touch anything. It's all wet.": "Vieja, no toques nada. Está todo mojado.", // inside · hero · fear
    "It beats just like ours when she's nervous.": "Late igual que la nuestra cuando está nerviosa.", // inside · hero · surprise
    "Seventy-two a minute. Seventy-three.": "Setenta y dos por minuto. Setenta y tres.", // inside · heroine · neutral
    "It's a structure. It has beams. Beams shouldn't *swallow*.": "Es una estructura. Tiene vigas. Las vigas no deberían *tragar*.", // inside · heroine · fear
    "It's hungry, and it eats what fits. I can't be angry at that. I tried.": "Tiene hambre y se come lo que le cabe. No puedo enfadarme con eso. Lo he intentado.", // inside · heroine · sadness
    "We are in a place that is called \"place.\" I looked for the rest of the name.": "Estamos en un sitio que se llama lugar. He buscado el resto del nombre.", // inside · synthetic · neutral
    "There is an entire station in here. Nobody has told its family.": "Aquí dentro hay una estación entera. Nadie ha avisado a su familia.", // inside · synthetic · sadness
    "I have carried people inside me too. I used to wonder whether I would notice. I think that one does.": "Yo también he llevado gente dentro. Me preguntaba si lo notaría. Creo que sí.", // inside · synthetic · complicity
    "Enemies. Ahead.": "Enemigos. Delante.", // hushed · hero · neutral
    "You know already.": "Ya lo sabes.", // hushed · hero · neutral
    "…Watch the left.": "…Cuidado, a la izquierda.", // hushed · hero · sadness
    "Three. Left.": "Tres. Izquierda.", // hushed · heroine · neutral
    "You don't need me to say it.": "No hace falta que lo diga.", // hushed · heroine · neutral
    "I looked at the bolts. They've been there ten years.": "He mirado los tornillos. Llevan ahí diez años.", // hushed · heroine · sadness
    "I am reporting to each of you separately. It is twice the work.": "Informo a los dos por separado. Es el doble de trabajo.", // hushed · synthetic · neutral
    "I wrote down \"silence.\" I was asked to be more specific.": "He apuntado «silencio». Me han pedido que concrete.", // hushed · synthetic · embarrassment
    "Is there something that can be stapled?": "¿Hay algo que se pueda grapar?", // hushed · synthetic · sadness
    "Somebody's singing! And really badly!": "¡Hay alguien cantando! ¡Y muy mal!", // net · hero · laughter
    "Hear that, old girl? Everybody's home.": "Vieja, ¿oyes? Está todo el mundo en casa.", // net · hero · complicity
    "I never used to hear this. I used to say, \"what a racket.\"": "Yo antes esto no lo oía. Decía «cuánto ruido».", // net · hero · sadness
    "Two billion. That's an approximation.": "Dos mil millones. Es una aproximación.", // net · heroine · surprise
    "Somebody's dictating a shopping list. Don't correct it. Don't correct it.": "Alguien está dictando una lista de la compra. No la corrijas. No la corrijas.", // net · heroine · complicity
    "I heard a \"good night.\" It was half past two in the afternoon. It wasn't for anybody here.": "He oído un «buenas noches». Eran las dos y media de la tarde. No era para nadie de aquí.", // net · heroine · sadness
    "I have found a channel that only tells the time. 14:26.": "He encontrado un canal que solo dice la hora. Las 14:26.", // net · synthetic · surprise
    "There is an entire station asking for a form. I told them to write small.": "Hay una estación entera pidiendo un formulario. Les he dicho que escriban pequeño.", // net · synthetic · complicity
    "In one minute I am going to wake up on a dock. I would like to be there.": "Dentro de un minuto me voy a despertar en un muelle. Me gustaría estar.", // net · synthetic · sadness
    "It's purring louder.": "Ronronea más fuerte.", // parcel · hero · surprise
    "Easy, we're nearly there.": "Tranquila, que ya casi estamos.", // parcel · hero · complicity
    "Nobody told us who'd come for it.": "Nadie nos dijo quién vendría a por ella.", // parcel · hero · neutral
    "On the other side of the door. That's where it had to be delivered.": "Al otro lado de la puerta. Ahí había que entregarla.", // parcel · heroine · neutral
    "Recipient, blank. Sender, blank.": "Destinatario, en blanco. Remitente, en blanco.", // parcel · heroine · boredom
    "If it's locked from the inside, somebody locked it.": "Si está cerrada por dentro, alguien la cerró.", // parcel · heroine · fear
    "I am the witness. I certify that it exists.": "Soy el testigo. Doy fe de que existe.", // parcel · synthetic · neutral
    "There is no record of who sends it. I have looked everywhere.": "No consta quién la manda. Lo he mirado en todos los sitios.", // parcel · synthetic · boredom
    "Perhaps whoever was coming to pick it up has come already.": "A lo mejor el que vendría a recogerla ya ha venido.", // parcel · synthetic · surprise
    "Has that always been there?": "¿Eso siempre ha estado ahí?", // lisa-park · surprise
    "The star?": "¿La estrella?", // hero · neutral
    "…There are more?": "…¿Hay más?", // lisa-park · surprise
    "They started it. Put that in the log.": "Han empezado ellos. Que conste en el diario.", // hero · enemy · complicity
    "Don't worry, old girl. They're more scared than you.": "Tranquila, vieja. Te tienen más miedo ellos a ti.", // hero · enemy · complicity
    "Everybody in? Everybody's in. Okay. Go.": "¿Estamos todos? Estamos todos. Vale. Tira.", // hero · enemy · fear
    "That was the good paint!": "¡Que esa era la pintura buena!", // hero · hit · fear
    "Sorry, old girl. She didn't mean it.": "Perdona, vieja. No lo ha hecho queriendo.", // hero · hit · embarrassment
    "Which alarm is that? No, leave it on. Leave it on.": "¿Qué alarma es esa? No, no la quites. Déjala que suene.", // hero · hit · fear
    "The wall was there first.": "La pared estaba antes.", // hero · wall · laughter
    "We'll call that parking.": "A eso lo vamos a llamar aparcar.", // hero · wall · complicity
    "Hey. You never hit walls. What's wrong?": "Oye. Tú nunca te das con las paredes. ¿Qué te pasa?", // hero · wall · surprise
    "Do that again! I wasn't filming!": "¡Otra vez, otra vez, que no estaba mirando!", // hero · spree · laughter
    "I had a plan for that. It was that.": "Tenía un plan para esto. Era justo ese.", // hero · spree · complicity
    "Huh. You fly like him when you're not thinking.": "Anda. Cuando no piensas, vuelas igual que él.", // hero · spree · sadness
    "Hey. Slow down. Please.": "Oye. Más despacio. Por favor.", // hero · low · fear
    "Funny story. No. Actually, I don't have one.": "Me sé una muy buena. No. La verdad es que no me sé ninguna.", // hero · low · fear
    "I'll go down and look. …No. Nobody goes to look.": "Bajo yo a mirar. …No. No baja nadie a mirar.", // hero · low · fear
    "I closed my eyes. Did we do it?": "He cerrado los ojos. ¿Ha salido bien?", // hero · miss · surprise
    "Don't tell the ship how close that was.": "No le digas a la nave lo cerca que ha pasado.", // hero · miss · laughter
    "Don't do that. I've only got one of you.": "No hagas eso. Hermana solo tengo una.", // hero · miss · fear
    "Look at that. Good as old.": "Mírala. Como nueva. Bueno, como estaba.", // hero · heal · laughter
    "There you go, old girl. Big breath.": "Eso es, vieja. Respira hondo.", // hero · heal · complicity
    "See? Sometimes things do get fixed.": "¿Ves? Hay cosas que sí se arreglan.", // hero · heal · neutral
    "Ooh. Can we keep it? We're keeping it.": "¿Nos lo podemos quedar? Nos lo quedamos.", // hero · gain · laughter
    "She likes it. Listen. She's purring.": "Le gusta. Escucha. Está ronroneando.", // hero · gain · complicity
    "You choose. I'm bad at the ones that matter.": "Elige tú. A mí las importantes se me dan mal.", // hero · gain · embarrassment
    "That one! That's my favorite button!": "¡Ese! ¡Ese es mi botón favorito!", // hero · power · laughter
    "The wires you complained about? That's the wires.": "¿Te acuerdas de los cables que te molestaban en los pies? Pues son para esto.", // hero · power · complicity
    "Whoa. She never does that for me.": "Hala. Conmigo no lo hace nunca.", // hero · power · surprise
    "How did you even see that?": "Pero ¿cómo has visto eso?", // hero · secret · surprise
    "I'm naming it. Give me a second. …Room.": "Le voy a poner nombre. Espera, que lo pienso. …Cuarto.", // hero · secret · laughter
    "You could fit a lot of people in here.": "Aquí dentro cabe un montón de gente.", // hero · secret · neutral
    "Doors. Why is it always doors?": "Puertas. ¿Por qué son siempre puertas?", // hero · door · boredom
    "Let me talk to it. I'm good with doors.": "Déjame hablar con ella. A mí las puertas me escuchan.", // hero · door · complicity
    "If anybody's behind it: we're coming back. Promise.": "Si hay alguien detrás, que sepa que volvemos.", // hero · door · neutral
    "Are we lost? You can say it.": "¿Nos hemos perdido? Se puede decir, ¿eh?", // hero · idle · boredom
    "I spy something with S. It's space. It's space again.": "Veo, veo. Una cosa que empieza por E. Es el espacio. Ahora otra. También es el espacio.", // hero · idle · boredom
    "Say something. It's too quiet in here.": "Di algo, anda. No se oye nada.", // hero · idle · neutral
    "Rocks! I know rocks. You go around them.": "¡Piedras! De piedras sé. Hay que ir por donde no hay.", // hero · canyon · laughter
    "Breathe in, old girl. Narrow bit.": "Mete tripa, vieja, que esto es estrecho.", // hero · canyon · complicity
    "He'd have gone over the top. …Never mind.": "Él habría pasado por arriba. …Nada, nada.", // hero · canyon · neutral
    "The Lucky Penny. …Well. She was.": "La Buena Suerte. …Bueno. Eso querían.", // hero · named · neutral
    "Say hi. It's rude not to say hi.": "Saluda, mujer. No saludar es de mala educación.", // hero · named · complicity
    "Somebody picked that name. I bet there was a list.": "Ese nombre lo eligió alguien. Seguro que tenían una lista.", // hero · named · sadness
    "All clear! First good news all day.": "¡Paso libre! La primera buena noticia del día.", // hero · light · laughter
    "Anybody who says it twice isn't sure.": "Quien lo dice dos veces es que no está seguro.", // hero · light · boredom
    "I like that somebody left a light on.": "Me gusta que alguien haya dejado una luz encendida.", // hero · light · neutral
    "Contact ahead. The rude kind.": "Gente delante. De la maleducada.", // heroine · enemy · neutral
    "Three of them. Four. Correction noted: four.": "Son tres. Cuatro. Corrijo: cuatro.", // heroine · enemy · neutral
    "Check your seal. I checked it. Check it again.": "Mírate el cierre del traje. Ya lo he mirado yo. Míralo otra vez.", // heroine · enemy · fear
    "That one was avoidable.": "Esa se podía evitar.", // heroine · hit · boredom
    "You're about to say it's a scratch. Measure it.": "Ahora vas a decir que es un rasguño. Pues mídelo.", // heroine · hit · boredom
    "Don't tell me it's nothing. How much nothing?": "No me digas que no es nada. ¿Cuánto es nada?", // heroine · hit · fear
    "That's a wall, captain.": "Eso es una pared, capitán.", // heroine · wall · boredom
    "For the log: the wall did not move.": "Para el diario: la pared no se ha movido.", // heroine · wall · neutral
    "I said left. I did say left. …Didn't I?": "He dicho izquierda. Lo he dicho. …¿Lo he dicho?", // heroine · wall · surprise
    "…Fine. That was good.": "…Vale. Eso ha estado bien.", // heroine · spree · complicity
    "That's not in any manual. I've read them all.": "Eso no viene en ningún manual, y me los he leído todos.", // heroine · spree · surprise
    "I'm not impressed. This is my normal voice.": "No estoy impresionada. Es mi voz normal.", // heroine · spree · embarrassment
    "I need you to not be brave right now.": "Necesito que dejes de ser valiente un rato.", // heroine · low · fear
    "Options: get hit less. That's the whole list.": "Opciones: que te den menos. Ya está, no hay más opciones.", // heroine · low · neutral
    "Forget the box. Forget the contract. Get out of there.": "Olvídate de la caja. Olvídate del contrato. Sal de ahí.", // heroine · low · fear
    "By how much? No. Don't tell me how much.": "¿Por cuánto? No. No me digas por cuánto.", // heroine · miss · fear
    "A hand's width. I'd have left two.": "Un palmo. Yo habría dejado dos.", // heroine · miss · boredom
    "You did that on purpose. You did that on purpose?": "Lo has hecho a propósito. …Dime que lo has hecho a propósito.", // heroine · miss · surprise
    "Better. Not good. Better.": "Mejor. Bien, no. Mejor.", // heroine · heal · neutral
    "Repair logged. Checked. Checked again.": "Reparación apuntada. Revisada. Revisada otra vez.", // heroine · heal · neutral
    "Good. That's one we caught in time.": "Bien. A esta hemos llegado a tiempo.", // heroine · heal · sadness
    "Read the label. There's a label. Read it.": "Lee la etiqueta. Lleva una etiqueta para que la leas.", // heroine · gain · neutral
    "That isn't a plan. That's shopping.": "Eso no es un plan. Eso es ir de compras.", // heroine · gain · boredom
    "Take the one you like. I'll make it work.": "Coge el que te guste. Ya haré yo que funcione.", // heroine · gain · complicity
    "Warn me before you do that!": "¡Avisa antes de hacer eso!", // heroine · power · surprise
    "That voids the warranty. Do it again.": "Con eso se pierde la garantía. Hazlo otra vez.", // heroine · power · neutral
    "Ha! …I mean: noted.": "¡Ja! …Quiero decir: anotado.", // heroine · power · laughter
    "That isn't on the plans. I checked twice.": "Esto no sale en los planos. Los miré dos veces.", // heroine · secret · surprise
    "Somebody left this off the plans. I want a name.": "Alguien se ha dejado un cuarto entero sin dibujar. Quiero su nombre.", // heroine · secret · neutral
    "Don't tell anyone I'm enjoying this.": "No le digas a nadie que me lo estoy pasando bien.", // heroine · secret · complicity
    "Somebody has the pass. Somebody always does.": "El pase lo tiene alguien. Siempre lo tiene alguien.", // heroine · door · neutral
    "No, you can't talk to it. It's a door.": "No, no puedes hablar con ella. Es una puerta.", // heroine · door · boredom
    "It says \"minor fault\". Go around. I hate that word.": "Pone «avería leve». Da la vuelta. No soporto esa palabra.", // heroine · door · sadness
    "I'm not judging. I'm timing.": "No te estoy juzgando. Te estoy cronometrando.", // heroine · idle · neutral
    "We have a schedule. I laminated it.": "Tenemos un horario. Lo he plastificado.", // heroine · idle · boredom
    "…Take a minute. I won't log it.": "…Descansa un minuto. No lo apunto.", // heroine · idle · neutral
    "Forty meters. Then thirty. Then a problem.": "Cuarenta metros. Luego treinta. Luego un problema.", // heroine · canyon · neutral
    "I'm not holding my breath. I'm saving it.": "No estoy aguantando la respiración. La estoy ahorrando.", // heroine · canyon · boredom
    "That creak is normal. …I'm going to check that creak.": "Ese crujido es normal. …Voy a mirar ese crujido.", // heroine · canyon · fear
    "Real registry. Impossible date.": "La matrícula es buena. La fecha es imposible.", // heroine · named · neutral
    "I'm writing them down. Somebody has to.": "Los estoy apuntando. Alguien tiene que apuntarlos.", // heroine · named · neutral
    "There's an inspection seal. \"Passed\", it says. Passed.": "Lleva el sello de la inspección. Pone «apta». Apta.", // heroine · named · sadness
    "Clear of what? By whose reading?": "¿Libre de qué? ¿Quién lo ha medido?", // heroine · light · neutral
    "No name, no date. That's not a report. It's graffiti.": "Sin nombre y sin fecha. Eso no es un aviso, es una pintada.", // heroine · light · boredom
    "That's how they sound. The ones you sign without looking.": "Suenan así. Los que se firman sin mirar.", // heroine · light · sadness
    "Eleven security units retired. This unit has no box for that.": "Once unidades de seguridad retiradas. Para eso no hay casilla.", // unit · clear · neutral
    "Threat resolved. Please rate the service.": "Amenaza resuelta. Puntúe el servicio, por favor.", // unit · clear · neutral
    "Three aboard. This unit counted again. Still three.": "Tres a bordo. Esta unidad ha vuelto a contar. Siguen siendo tres.", // unit · clear · neutral
    "Impact recorded. Shall this unit read it aloud?": "Impacto registrado. ¿Desea que se lea en voz alta?", // unit · hit · neutral
    "Passengers are reminded to remain unharmed.": "Se recuerda a los pasajeros que deben permanecer ilesos.", // unit · hit · neutral
    "This unit moved in front of the pilot. The reason is blank.": "Esta unidad se ha puesto delante de quien pilota. Motivo: en blanco.", // unit · hit · neutral
    "Lifeboats available: none. That was the form.": "Botes salvavidas disponibles: ninguno. No hay más preguntas.", // unit · low · neutral
    "Would the captain like to name a next of kin?": "¿Desea indicar a quién hay que avisar?", // unit · low · neutral
    "This unit does not recommend ending here.": "Esta unidad no recomienda que se acabe aquí.", // unit · low · neutral
    "Undeclared room. A fee applies.": "Sala sin declarar. Lleva recargo.", // unit · secret · neutral
    "This room does not exist. Please leave it.": "Esta sala no existe. Salgan, por favor.", // unit · secret · neutral
    "Someone slept here. The blanket is folded.": "Aquí ha dormido alguien. Ha dejado la manta doblada.", // unit · secret · neutral
    "The door is closed. That is its function.": "La puerta está cerrada. Es para lo que está.", // unit · door · neutral
    "This unit respects the door.": "Esta unidad respeta la puerta.", // unit · door · neutral
    "This unit does not like closed doors. Correction: no opinion.": "A esta unidad no le gustan las puertas cerradas. Corrección: no tiene opinión.", // unit · door · neutral
    "Waiting is free for the first nine minutes.": "La espera es gratuita durante los nueve primeros minutos.", // unit · idle · neutral
    "Is this the part where people talk?": "¿Es ahora cuando se habla?", // unit · idle · neutral
    "It is quiet. This unit had not noticed quiet before.": "No se oye nada. Esta unidad no se había fijado nunca.", // unit · idle · neutral
    "I counted them. I did not enjoy it.": "Los he contado. No me ha gustado.", // synthetic · enemy · neutral
    "New rule: shoot back. I wrote it just now.": "Norma nueva: devolver los disparos. La acabo de escribir.", // synthetic · enemy · complicity
    "There are many of them. Is this what fear is for?": "Son muchos. ¿Para esto sirve el miedo?", // synthetic · enemy · fear
    "Ow. Is that correct? I said ow.": "Ay. ¿Es correcto? He dicho ay.", // synthetic · hit · surprise
    "I have a form for this. I drew it myself.": "Tengo un formulario para esto. Lo he dibujado yo.", // synthetic · hit · neutral
    "Is everyone still here? I will count. I will count again.": "¿Seguimos todos? Voy a contar. Voy a volver a contar.", // synthetic · hit · fear
    "Rule nineteen: do not mention the wall.": "Norma diecinueve: no mencionar la pared.", // synthetic · wall · neutral
    "I have filed a complaint against the wall.": "He puesto una reclamación contra la pared.", // synthetic · wall · boredom
    "My arm caught you. It did not ask me first.": "Mi brazo te ha sujetado. No me ha preguntado antes.", // synthetic · wall · embarrassment
    "I am told this is where one cheers. Hooray.": "Me dicen que aquí es cuando se celebra. Hurra.", // synthetic · spree · laughter
    "I felt proud. Where do I put that?": "He sentido orgullo. ¿Dónde se pone eso?", // synthetic · spree · surprise
    "I used to write \"retired\". It was easier to write.": "Yo antes escribía «retirada». Era más fácil de escribir.", // synthetic · spree · sadness
    "I do not want this to stop. I checked. I do not.": "No quiero que esto se acabe. Lo he comprobado. No quiero.", // synthetic · low · fear
    "I know all the words for calm. None are working.": "Me sé todas las palabras para la calma. No funciona ninguna.", // synthetic · low · neutral
    "There are seats for everyone. I counted. There are seats.": "Hay asiento para todos. Los he contado. Hay asientos.", // synthetic · low · fear
    "I held my breath. I do not breathe.": "He aguantado la respiración. Yo no respiro.", // synthetic · miss · surprise
    "Rule twenty: pretend it was planned.": "Norma veinte: hacer como que estaba previsto.", // synthetic · miss · complicity
    "A little more, and there would be one fewer.": "Un poco más, y habría uno menos.", // synthetic · miss · fear
    "You are being repaired. It suits you.": "Os están reparando. Os sienta bien.", // synthetic · heal · neutral
    "I patched it with staples. Staples are underrated.": "Lo he arreglado con grapas. No se valoran lo suficiente, las grapas.", // synthetic · heal · complicity
    "Somebody did this for me once. I did not say thank you.": "Esto me lo hizo alguien una vez. No le di las gracias.", // synthetic · heal · sadness
    "Is it for us? Nobody gives us things.": "¿Es para nosotros? A nosotros nadie nos da cosas.", // synthetic · gain · surprise
    "It has no instructions. Neither do I. Good.": "No trae instrucciones. Yo tampoco. Bien.", // synthetic · gain · neutral
    "May I keep the box? I have never kept anything.": "¿Puedo quedarme la caja? Nunca me he quedado nada.", // synthetic · gain · embarrassment
    "Again! Please. I said please.": "¡Otra vez! Por favor. He dicho por favor.", // synthetic · power · laughter
    "That is not in the manual. I love that it is not.": "Eso no viene en el manual. Me encanta que no venga.", // synthetic · power · surprise
    "It is loud. I think I like loud.": "Hace mucho ruido. Creo que me gusta el ruido.", // synthetic · power · neutral
    "A room nobody declared. I will not tell.": "Una sala que nadie ha declarado. No se lo voy a decir a nadie.", // synthetic · secret · complicity
    "It is not on the plan. Like me.": "No sale en el plano. Como yo.", // synthetic · secret · surprise
    "I always check these now. In case someone is waiting.": "Ahora estas las miro siempre. Por si hay alguien esperando.", // synthetic · secret · sadness
    "The door says no. I would like to ask it again.": "La puerta dice que no. Me gustaría volver a preguntárselo.", // synthetic · door · neutral
    "I used to be on the door's side.": "Yo antes estaba de parte de la puerta.", // synthetic · door · boredom
    "Please don't close one while I'm counting.": "Por favor, no cerréis ninguna mientras estoy contando.", // synthetic · door · fear
    "Silence. Rule four says I should not point it out.": "Silencio. La norma cuatro dice que no hay que señalarlo.", // synthetic · idle · neutral
    "I shortened the joke. It is six pages now.": "He acortado el chiste. Ahora son seis páginas.", // synthetic · idle · complicity
    "I was thinking about nothing. It was wonderful.": "No estaba pensando en nada. Ha sido maravilloso.", // synthetic · idle · surprise
    "The walls are close. I did not invite them.": "Las paredes están muy cerca. No las he invitado yo.", // synthetic · canyon · surprise
    "Rule five: do not pat the rocks.": "Norma cinco: no se acarician las rocas.", // synthetic · canyon · neutral
    "I have counted us twice. It is a narrow place.": "Os he contado dos veces. Es que esto es muy estrecho.", // synthetic · canyon · neutral
    "It has a name. I have a name. We are doing well.": "Tiene nombre. Yo también tengo nombre. Vamos muy bien.", // synthetic · named · complicity
    "Its form is incomplete. They all are.": "Tiene el formulario a medias. Todas lo tienen a medias.", // synthetic · named · neutral
    "A lifeboat is missing. I hope it was not full.": "Falta un bote salvavidas. Espero que no saliera lleno.", // synthetic · named · sadness
    "It says everything is fine. I did not ask.": "Dice que va todo bien. Yo no había preguntado.", // synthetic · light · neutral
    "I used to say that. It was a recording then, too.": "Yo antes decía eso mismo. También era una grabación.", // synthetic · light · neutral
    "It has not counted anyone.": "No ha contado a nadie.", // synthetic · light · fear
    "Cheap engines. You can hear it from here.": "Motores baratos. Se oye desde aquí.", // kryllian · enemy · neutral
    "Poor things. Nobody has put a hand on those engines in a year.": "Pobrecitos. Hace un año que nadie les pone una mano encima a esos motores.", // kryllian · enemy · complicity
    "They brake late. Everybody brakes late.": "Frenan tarde. Todo el mundo frena tarde.", // kryllian · enemy · fear
    "I just tightened that!": "¡Que eso lo acabo de apretar!", // kryllian · hit · fury
    "Shh, hull, shh. I know where it hurts. I am coming down.": "Chis, casco, chis. Ya sé dónde te duele. Ahora bajo.", // kryllian · hit · flirtation
    "It isn't the metal that fails first.": "Lo primero que falla no es el metal.", // kryllian · hit · sadness
    "She felt that. Apologize to her.": "Eso le ha dolido. Pídele perdón.", // kryllian · wall · fury
    "You had four meters. You needed five.": "Tenías cuatro metros. Necesitabas cinco.", // kryllian · wall · boredom
    "Don't brake. Whatever you do, don't brake.": "No frenes. Hagas lo que hagas, no frenes.", // kryllian · wall · fear
    "Good rhythm. That's how a forge sounds.": "Buen ritmo. Así suena una forja.", // kryllian · spree · complicity
    "Ooh, you're glowing. You like that, eh? Don't stop on my account.": "Uy, cómo brillas. Te gusta, ¿eh? Por mí no pares.", // kryllian · spree · flirtation
    "For a moment I forgot to listen for the fault.": "Por un momento se me ha olvidado escuchar si algo falla.", // kryllian · spree · surprise
    "She has less left than you think. More than she says.": "Le queda menos de lo que crees. Y más de lo que dice.", // kryllian · low · neutral
    "Nobody dies in a ship I've repaired.": "En una nave que he arreglado yo no se muere nadie.", // kryllian · low · fury
    "I can patch half of it. Only ever half.": "Puedo arreglar la mitad. Siempre es solo la mitad.", // kryllian · low · fear
    "Within tolerance. Barely.": "Dentro del margen. Por los pelos.", // kryllian · miss · surprise
    "Ooh. A tight fit. My favorite kind.": "Uy. Qué justito. Como a mí me gusta.", // kryllian · miss · flirtation
    "You didn't flinch. How do you not flinch?": "Ni te has encogido. ¿Cómo haces para no encogerte?", // kryllian · miss · neutral
    "Better weld than the last one. Still ugly.": "Mejor soldadura que la última. Sigue siendo fea.", // kryllian · heal · boredom
    "Good morning, pump. You kept me up all night, eh?": "Buenos días, bomba. No me has dejado dormir en toda la noche, ¿eh?", // kryllian · heal · flirtation
    "If you patch it in time, nobody has to know.": "Si lo arreglas a tiempo, no tiene por qué enterarse nadie.", // kryllian · heal · sadness
    "Let me see the seams before you say thank you.": "Déjame ver las juntas antes de dar las gracias.", // kryllian · gain · neutral
    "Ooh, you're new. Don't be shy. Show me your wiring.": "Uy, tú eres nuevo. No seas tímido. Enséñame los cables.", // kryllian · gain · flirtation
    "It worked the first time. They do, sometimes.": "Ha ido a la primera. A veces pasa.", // kryllian · gain · sadness
    "Who wired that? No. Don't tell me. I'll cry.": "¿Quién ha cableado eso? No. No me lo digas. Que lloro.", // kryllian · power · surprise
    "Nine seconds at full load. You can take ten, can't you? Yes, you can.": "Nueve segundos a plena carga. Tú aguantas diez, ¿a que sí? Claro que sí.", // kryllian · power · flirtation
    "Let it run. Don't be scared of it. Let it run.": "Déjalo correr. No le tengas miedo. Déjalo correr.", // kryllian · power · fear
    "Dust on the hinge. A century of it.": "Polvo en la bisagra. De un siglo.", // kryllian · secret · neutral
    "Nobody has opened you in a century. We'll go slowly.": "Un siglo sin que te abra nadie. Iremos despacito.", // kryllian · secret · flirtation
    "I'd have crawled in here too.": "Yo también me habría metido aquí.", // kryllian · secret · sadness
    "Good hinge. Bad lock. Somebody was in a hurry.": "Buena bisagra. Mala cerradura. Alguien tenía prisa.", // kryllian · door · neutral
    "Good evening, door. Relax. I warmed the wrench.": "Buenas noches, puerta. Relájate. He calentado la llave.", // kryllian · door · flirtation
    "Sealed from the inside. Neat work. Shaking hands.": "Sellada desde dentro. Buen trabajo. Le temblaban las manos.", // kryllian · door · sadness
    "Good. I'll tighten something.": "Bien. Voy a apretar algo.", // kryllian · idle · neutral
    "The engine and I need a minute. …Ten minutes.": "El motor y yo necesitamos un minuto. …Diez minutos.", // kryllian · idle · flirtation
    "Quiet enough to go through the log. …No. Later.": "Ya hay calma para repasar el registro. …No. Luego.", // kryllian · idle · embarrassment
    "I smell them. Nervous. Good.": "Los huelo. Nerviosos. Bien.", // kryx · enemy · neutral
    "Quick. The soup is on.": "Rápido. La sopa está al fuego.", // kryx · enemy · complicity
    "Nobody bites this pack.": "A esta manada no la muerde nadie.", // kryx · enemy · fury
    "The soup!": "¡La sopa!", // kryx · hit · fury
    "You bleed? No? Then fight now, eat later.": "¿Sangras? ¿No? Pues ahora pelea. Luego comes.", // kryx · hit · neutral
    "Say something, all of you. One by one.": "Decid algo todos. De uno en uno.", // kryx · hit · fear
    "The wall smells fine. You, no.": "La pared huele bien. Tú, no.", // kryx · wall · boredom
    "Cubs turn before the wall.": "Los cachorros giran antes de la pared.", // kryx · wall · laughter
    "Plates fell. Seven. None broken. Good.": "Se han caído platos. Siete. Ninguno roto. Bien.", // kryx · wall · neutral
    "Now you hunt!": "¡Ahora sí cazas!", // kryx · spree · laughter
    "You earn the big piece tonight.": "Hoy te ganas el trozo grande.", // kryx · spree · complicity
    "The pack should see this.": "Esto tendría que verlo la manada.", // kryx · spree · sadness
    "Come home. No fight is worth dinner.": "Vuelve a casa. Ninguna pelea vale una cena.", // kryx · low · fear
    "I smell smoke. I know my smoke. This is yours.": "Huelo humo. Mi humo lo conozco. Este es tuyo.", // kryx · low · neutral
    "I am at the radio. I stay at the radio.": "Estoy en la radio. Me quedo en la radio.", // kryx · low · fear
    "My fur felt that.": "Eso lo ha notado mi pelo.", // kryx · miss · surprise
    "Ha! It wants you and it gets air.": "¡Ja! Te quiere a ti y se lleva aire.", // kryx · miss · laughter
    "Careful. I have one plate for each.": "Cuidado. Tengo un plato para cada uno.", // kryx · miss · neutral
    "Better. You smell like you again.": "Mejor. Ya vuelves a oler a ti.", // kryx · heal · complicity
    "Now you eat. The ship is not the only one.": "Ahora comes tú. La nave no es la única.", // kryx · heal · boredom
    "Good. Nobody leaves the table today.": "Bien. Hoy no se levanta nadie de la mesa.", // kryx · heal · neutral
    "Is it food? No? Fine.": "¿Se come? ¿No? Bueno.", // kryx · gain · boredom
    "Take it. You are too thin as you are.": "Cógelo. Bastante poca cosa eres ya.", // kryx · gain · complicity
    "Save half. Someone always comes late.": "Guarda la mitad. Siempre llega alguien tarde.", // kryx · gain · sadness
    "My ears! …Do it again.": "¡Mis orejas! …Hazlo otra vez.", // kryx · power · surprise
    "That one I feel in the teeth.": "Ese lo noto en los dientes.", // kryx · power · laughter
    "Loud. Good. Maybe they hear us.": "Mucho ruido. Bien. A lo mejor nos oyen.", // kryx · power · neutral
    "Old smell. Someone cooked here.": "Olor viejo. Aquí cocinaba alguien.", // kryx · secret · neutral
    "Good den. Dry. Small door.": "Buena guarida. Seca. Puerta pequeña.", // kryx · secret · complicity
    "I check for seven. …No. Go on.": "Miro si hay siete. …No. Seguid.", // kryx · secret · sadness
    "Smells of people. Old. Three, maybe. Knock first.": "Huele a gente. Vieja. Tres, puede. Llama antes.", // kryx · door · neutral
    "I can open it. You will not like how.": "Yo la abro. No te va a gustar cómo.", // kryx · door · boredom
    "On the other side, always someone hungry.": "Al otro lado siempre hay alguien con hambre.", // kryx · door · neutral
    "Good. Sit. Eat.": "Bien. Siéntate. Come.", // kryx · idle · complicity
    "You think too much on an empty stomach.": "Piensas demasiado con el estómago vacío.", // kryx · idle · boredom
    "At this hour we are all at the table.": "A esta hora estamos todos en la mesa.", // kryx · idle · sadness
    "Race you. First to ten.": "Una carrera. El primero que llegue a diez.", // pilot · enemy · complicity
    "You take the ugly ones. So, all of them.": "Tú quédate con los feos. O sea, con todos.", // pilot · enemy · laughter
    "Sky's… It's not. It's not clear. Go.": "El cielo está… No. No está libre. Tira.", // pilot · enemy · neutral
    "You meant that, right? Tell me you meant that.": "Lo has hecho queriendo, ¿no? Dime que lo has hecho queriendo.", // pilot · hit · laughter
    "I've had worse from a parking droid.": "Más daño me ha hecho a mí un robot de aparcamiento.", // pilot · hit · boredom
    "You okay? Say yes. And mean it.": "¿Estás bien? Di que sí. Y que sea verdad.", // pilot · hit · fear
    "Points for style. None for steering.": "En estilo, un diez. En conducir, un cero.", // pilot · wall · laughter
    "I bet on the wall. Pay up.": "Yo había apostado por la pared. A pagar.", // pilot · wall · complicity
    "I did that once. In front of everyone. Don't ask.": "Yo hice eso una vez. Delante de todo el mundo. No preguntes.", // pilot · wall · embarrassment
    "Okay. Okay! Where'd you learn that?": "Vale. ¡Vale! ¿Dónde has aprendido eso?", // pilot · spree · surprise
    "I'm counting. You're behind me. Barely.": "Voy contando. Vas detrás de mí. Por poco.", // pilot · spree · complicity
    "I'd have stopped to wave. That's my whole problem.": "Yo me habría parado a saludar. Ese es mi problema.", // pilot · spree · neutral
    "Pull out. It's not a race. It's not a race!": "Sal de ahí. No es una carrera. ¡Que no es una carrera!", // pilot · low · fear
    "You don't get a trophy for this part.": "Por esta parte no dan trofeo.", // pilot · low · neutral
    "Don't do it because somebody's watching.": "No lo hagas porque haya alguien mirando.", // pilot · low · sadness
    "Ohh, that's a nine. Nine and a half.": "Uuuh, eso es un nueve. Nueve y medio.", // pilot · miss · laughter
    "I'd have gone left. I'd be dead. Good call.": "Yo habría ido por la izquierda. Y me habría matado. Bien visto.", // pilot · miss · surprise
    "You looked first. I never look first.": "Has mirado antes. Yo nunca miro antes.", // pilot · miss · neutral
    "Pit stop! Four seconds. I've seen better.": "¡Parada en boxes! Cuatro segundos. Las he visto mejores.", // pilot · heal · complicity
    "Good as new. You, I mean. The ship's a wreck.": "Como nuevos. Vosotros, digo. La nave es una ruina.", // pilot · heal · laughter
    "Get all of it fixed. All of it. Then we go.": "Que lo arreglen todo. Todo. Y luego nos vamos.", // pilot · heal · neutral
    "Dibs. What is it? Dibs.": "Me lo pido. ¿Qué es? Me lo pido.", // pilot · gain · surprise
    "Bet you pick the boring one.": "¿A que coges el aburrido?", // pilot · gain · complicity
    "I've got a cup at home. I keep it facing the wall.": "En casa tengo una copa. La tengo de cara a la pared.", // pilot · gain · embarrassment
    "YES. Tell me you've got more of those!": "¡SÍ! ¡Dime que te quedan más de esos!", // pilot · power · laughter
    "I want one. How do I get one?": "Quiero uno. ¿Cómo se consigue?", // pilot · power · surprise
    "Careful. That's how I start showing off.": "Cuidado. Así es como empiezo yo a lucirme.", // pilot · power · neutral
    "Shortcut! I love a shortcut.": "¡Un atajo! Me encantan los atajos.", // pilot · secret · laughter
    "You found it. I'm naming it after me.": "Lo has encontrado tú. Le pongo mi nombre.", // pilot · secret · complicity
    "Don't mark it. Somebody'll follow the mark.": "No lo marques. Que alguien seguirá la marca.", // pilot · secret · sadness
    "Race you to the vent.": "Te echo una carrera hasta el conducto.", // pilot · door · complicity
    "Boring. Next.": "Qué rollo. Otra.", // pilot · door · boredom
    "If I say it's… If I say it's fine, check it yourself.": "Si digo que está… Si digo que está bien, míralo tú.", // pilot · door · sadness
    "I'm growing a beard over here.": "Me está saliendo barba.", // pilot · idle · boredom
    "Five credits says you've fallen asleep.": "Cinco créditos a que te has dormido.", // pilot · idle · complicity
    "There's a buoy out there still saying it's… Never mind.": "Hay una boya por ahí que sigue diciendo que está… Nada, da igual.", // pilot · idle · sadness
    "They have lost already. Now they will arrive.": "Ya han perdido. Ahora van a llegar.", // rift-spinner · enemy · neutral
    "Ah, this one. You were good at this one.": "Ah, este. Este se te dio muy bien.", // rift-spinner · enemy · complicity
    "I count them in sixes. It is only a habit.": "Los cuento de seis en seis. Es solo una costumbre.", // rift-spinner · enemy · sadness
    "That was tomorrow's bruise. You had it early.": "Ese moratón era de mañana. Te lo han dado antes.", // rift-spinner · hit · neutral
    "Oh. By then it was meant to miss.": "Oh. Para entonces tenía que haber fallado.", // rift-spinner · hit · surprise
    "Hold on to something. Not to me.": "Agárrate a algo. A mí no.", // rift-spinner · hit · fear
    "In three of nine, there was no wall.": "En tres de nueve no había pared.", // rift-spinner · wall · neutral
    "You will apologize to it. It was gracious.": "Le pedirás perdón. Se lo tomó muy bien.", // rift-spinner · wall · complicity
    "I would have tied a line there. I tie lines everywhere.": "Yo habría atado un cabo ahí. Yo ato cabos en todas partes.", // rift-spinner · wall · neutral
    "So many ends at once. It makes a sound.": "Tantos finales a la vez. Hacen un ruido.", // rift-spinner · spree · surprise
    "You will tell this story badly. We all laughed.": "Esta historia la contarás fatal. Nos reímos todos.", // rift-spinner · spree · complicity
    "Each was the end of something. Do not count them.": "Cada uno era el final de algo. No los cuentes.", // rift-spinner · spree · sadness
    "This is the thin part. It held. It must hold.": "Esta es la parte fina. Aguantó. Tiene que aguantar.", // rift-spinner · low · neutral
    "Do not look down the thread.": "No mires hacia abajo por el hilo.", // rift-spinner · low · fear
    "I will not cut it. Whatever it weighs.": "No lo voy a cortar. Pese lo que pese.", // rift-spinner · low · sadness
    "I ducked yesterday.": "Yo me agaché ayer.", // rift-spinner · miss · complicity
    "It passed through where you were going to be.": "Ha pasado por donde ibas a estar.", // rift-spinner · miss · neutral
    "That one I did not see. How lovely.": "Ese no lo he visto venir. Qué maravilla.", // rift-spinner · miss · surprise
    "Mended. A knot is stronger than the rope.": "Remendado. Un nudo aguanta más que la cuerda.", // rift-spinner · heal · neutral
    "You will be well. You were so tedious about it.": "Te pondrás bien. Fue un aburrimiento oírte.", // rift-spinner · heal · complicity
    "One should always mend. There was time to mend.": "Siempre hay que remendar. Hubo tiempo de remendar.", // rift-spinner · heal · sadness
    "You have already chosen. Look surprised.": "Ya has elegido. Pon cara de sorpresa.", // rift-spinner · gain · neutral
    "Thank you. You give it to me later.": "Gracias. Me lo das más tarde.", // rift-spinner · gain · complicity
    "It is tied to something. Everything is. Pull gently.": "Está atado a algo. Todo lo está. Tira con cuidado.", // rift-spinner · gain · neutral
    "It sings! It sang. It is about to sing.": "¡Canta! Cantó. Está a punto de cantar.", // rift-spinner · power · laughter
    "Every thread jumped. Do that more often.": "Han saltado todos los hilos. Hazlo más a menudo.", // rift-spinner · power · surprise
    "Careful. It pulls on everyone tied to you.": "Cuidado. Tira de todos los que están atados a ti.", // rift-spinner · power · fear
    "We left something here. We have not come yet.": "Aquí nos dejamos algo. Todavía no hemos venido.", // rift-spinner · secret · neutral
    "I hung my web here when there was a ceiling.": "Yo colgué aquí mi tela cuando había techo.", // rift-spinner · secret · complicity
    "The old rope went through this room.": "La cuerda vieja pasaba por este cuarto.", // rift-spinner · secret · sadness
    "It opened. It will. We are only early.": "Se abrió. Se abrirá. Solo hemos llegado antes.", // rift-spinner · door · neutral
    "Everyone says \"late\". What is \"late\"?": "Todos dicen «tarde». ¿Qué es «tarde»?", // rift-spinner · door · boredom
    "Behind it, someone was pulling. Or will be.": "Detrás había alguien tirando. O lo habrá.", // rift-spinner · door · sadness
    "Nothing is happening. Beautifully.": "No pasa nada. Y qué bien pasa.", // rift-spinner · idle · complicity
    "Rest. You are very busy in an hour.": "Descansa. Dentro de una hora tienes muchísimo lío.", // rift-spinner · idle · neutral
    "Listen. Six notes. …No. It is the pump.": "Escucha. Seis notas. …No. Es la bomba.", // rift-spinner · idle · sadness
    "You are being shot at. No charge.": "Os están disparando. No cobro.", // contact · enemy · boredom
    "They are warm. That is all I will say for free.": "Están calientes. Gratis no digo más.", // contact · enemy · neutral
    "There are more behind them. …That one was free.": "Detrás vienen más. …Esa ha sido gratis.", // contact · enemy · fear
    "That sounded expensive.": "Eso ha sonado caro.", // contact · hit · neutral
    "I accept no liability.": "No me hago responsable.", // contact · hit · boredom
    "You are still there. Good. I was not worried.": "Seguís ahí. Bien. No estaba preocupado.", // contact · hit · embarrassment
    "The wall was on the other side. …I imagine.": "La pared estaba al otro lado. …Me imagino.", // contact · wall · boredom
    "I will remember this. I will not sell it. Yet.": "De esto me acordaré. No lo voy a vender. Aún.", // contact · wall · neutral
    "I have heard you do that before. Better.": "Eso ya os lo he oído hacer. Mejor.", // contact · wall · complicity
    "Leave. I am not asking. I never ask.": "Marchaos. No lo pido. Yo no pido nunca.", // contact · low · fear
    "If you die you will owe me. I collect.": "Si os morís me lo deberéis. Y yo cobro.", // contact · low · neutral
    "I know the sound of a line going dead. Do not.": "Sé cómo suena una línea cuando se corta. No lo hagáis.", // contact · low · sadness
    "There is a room there. What is in it? …I did not ask.": "Ahí hay un cuarto. ¿Qué hay dentro? …No he preguntado.", // contact · secret · surprise
    "Leave it shut. Or open it. Open it.": "Dejadlo cerrado. O abridlo. Abridlo.", // contact · secret · neutral
    "Good walls. Nobody would find anyone in there.": "Buenas paredes. Ahí dentro no encontraría nadie a nadie.", // contact · secret · sadness
    "I know what is behind it. That will cost you.": "Sé lo que hay detrás. Eso os va a costar.", // contact · door · neutral
    "It is closed. How closed. That was not a question.": "Está cerrada. Cómo de cerrada. No era una pregunta.", // contact · door · fear
    "Some of those should stay shut. Believe me.": "Algunas de esas es mejor no abrirlas. Creedme.", // contact · door · sadness
    "You have stopped. I noticed. That is free.": "Os habéis parado. Me he dado cuenta. Eso es gratis.", // contact · idle · neutral
    "I have three favorites aboard. One talks too much.": "Tengo tres favoritos a bordo. Uno habla demasiado.", // contact · idle · boredom
    "It is quieter when you are quiet. I do not like it.": "Cuando os calláis se oye menos. No me gusta.", // contact · idle · embarrassment
    "What year is it with you?": "¿En qué año está usted?", // bench · years · juno
    "Two. And with you?": "En el dos. ¿Y vosotros?", // bench · years · tikka
    "We haven't got one. We missed it.": "En ninguno. Se nos ha pasado.", // bench · years · juno
    "Bring me that wing, hull. *You* haven't changed a bit, eh? I wouldn't give you a year.": "Trae ese ala, casco. *Tú* sí que no has cambiado nada, ¿eh? Ni un año te echaría yo.", // bench · years · tikka
    "A hundred and three.": "Ciento tres.", // bench · years · kai
    "…Two. I said two. Millimeters.": "…Dos. He dicho dos. Milímetros.", // bench · years · tikka
    "A hundred and three, engine? Who would have thought. You ought to be in a display case.": "¿Ciento tres añitos, motor? Quién lo diría. Si estás para que te miren en una vitrina.", // bench · told · tikka
    "Odile said the same thing.": "Odile dijo eso mismo.", // bench · told · kai
    "Odile meant the price.": "Odile lo decía por el precio.", // bench · told · tikka
    "Bram saluted it.": "Bram le ha hecho un saludo militar.", // bench · told · kai
    "Good. It earned that.": "Bien. Se lo merece.", // bench · told · tikka
    "When we get back we stop at my bench, and I'll finish all of this properly. I have the good wrench there.": "Al volver paso por mi banco y os lo dejo todo fino. Tengo allí la llave buena.", // bench · hidden · tikka
    "Tikka.": "Tikka.", // bench · hidden · juno
    "What?": "¿Qué?", // bench · hidden · tikka
    "…Thanks. That's all.": "…Que gracias.", // bench · hidden · juno
    "You again. And the same things broken.": "Otra vez vosotros. Y con lo mismo roto.", // bench · sameday · tikka
    "It's always the same day over there.": "Es que allí es siempre el mismo día.", // bench · sameday · juno
    "Did you hear that, hull? Every day, the first date. Don't look at me like that, I get lost.": "¿Has oído, casco? Todos los días la primera cita. No me mires así, que me pierdo.", // bench · sameday · tikka
    "Lost in what?": "¿Que te pierdes en qué?", // bench · sameday · kai
    "…Threads. You have to count them. I get lost.": "…Roscas. Se cuentan. Y me pierdo.", // bench · sameday · tikka
    "She says nothing to the engine today. Hask leaves a plate on top of the toolbox.": "Hoy no le dice nada al motor. Hask deja un plato encima de la caja de herramientas.", // bench · plate · note
    "I haven't earned it.": "No me lo he ganado.", // bench · plate · tikka
    "I did not ask.": "No he preguntado.", // bench · plate · hask
    "He doesn't know. She doesn't touch it until he has gone.": "Él no lo sabe. Ella no lo toca hasta que se va.", // bench · plate · note
    "You give it a thump there, and it starts. …Oh, no. That was the other one.": "Le das un golpe ahí y arranca. …Ah, no. Eso era en la otra.", // bench · thump · lisa
    "You used to *thump* it?": "¿Le dabas *golpes*?", // bench · thump · tikka
    "Once. Every day at ten.": "Uno. Todos los días a las diez.", // bench · thump · lisa
    "Don't listen to her, engine. Nobody here is going to do that to you.": "No la escuches, motor. Aquí nadie te va a hacer eso.", // bench · thump · tikka
    "You're wet.": "Venís mojados.", // bench · wet · tikka
    "We're going to look for a pearl.": "Es que vamos a buscar una perla.", // bench · wet · kai
    "How big?": "¿Cómo de grande?", // bench · wet · tikka
    "{K} closes his fist. Tikka measures it with two fingers, as if it were a bolt.": "{K} cierra el puño. Tikka se lo mide con dos dedos, como si fuera un tornillo.", // bench · wet · note
    "Did you hear that, engine? They're bringing you company. Hold still, I'm going to make some room.": "¿Has oído, motor? Que te traen compañía. Estate quieto, que te voy a hacer sitio.", // bench · wet · tikka
    "What's she doing?": "¿Qué hace?", // bench · wet · juno
    "Filing. I'm filing. Have you had dinner?": "Limar. Estoy limando. ¿Habéis cenado?", // bench · wet · tikka
    "It doesn't need anything else. It runs on its own.": "No le hace falta nada más. Va solo.", // bench · alone · tikka
    "And aren't you happy?": "¿Y no te alegras?", // bench · alone · kai
    "Very.": "Mucho.", // bench · alone · tikka
    "She keeps her hand on top of the engine for a while. She says nothing to it.": "Se queda un rato con la mano encima del motor. No le dice nada.", // bench · alone · note
    "You've changed the light.": "Os habéis cambiado la luz.", // bench · lamp · tikka
    "The left one. It had burned out.": "La de la izquierda. Estaba fundida.", // bench · lamp · kai
    "Ooh, hull. With both of them on. It'll go to your head.": "Uy, casco. Con las dos encendidas. Que te vas a poner tonto.", // bench · lamp · tikka
    "It was like that since the dock. It took somebody to tell us.": "Llevaba así desde el muelle. Nos lo tuvo que decir uno.", // bench · lamp · juno
    "A good friend.": "Buen amigo.", // bench · lamp · tikka
    "The two of them look at each other. That word hadn't occurred to them.": "Los dos se miran. No se les había ocurrido esa palabra.", // bench · lamp · note
    "Yes, it's the seven.": "Sí, es la del siete.", // bench · seven · eventide
    "Tikka looks at the wrench in her hand. It is the seven. She hadn't asked for it yet.": "Tikka mira la llave que tiene en la mano. Es la del siete. Todavía no la había pedido.", // bench · seven · note
    "Don't get jealous, engine.": "No te pongas celoso, motor.", // bench · seven · tikka
    "There's a part missing here. The good one.": "Aquí falta una pieza. La buena.", // bench · missing · tikka
    "We gave it away.": "La regalamos.", // bench · missing · kai
    "Who to?": "¿A quién?", // bench · missing · tikka
    "We don't know what he's called.": "No sabemos cómo se llama.", // bench · missing · kai
    "It's all right, hull. I'm missing half a ship too, and look at me.": "No pasa nada, casco. A mí también me falta media nave, y mira.", // bench · missing · tikka
    "Permission to hold the lamp.": "Permiso para sujetar la lámpara.", // bench · lampman · varga
    "Higher.": "Más arriba.", // bench · lampman · tikka
    "He holds it for three hours. Nobody has told him that it's done. He knows, and he goes on.": "La sujeta tres horas. Nadie le ha dicho que ya está. Lo sabe, y sigue.", // bench · lampman · note
    "Oh, how tight this is. Who did you up so tight?": "Ay, qué apretadito tienes esto. ¿Quién te lo ha apretado así?", // bench · pump · tikka
    "Me. Turn it the other way.": "Yo. Gira hacia el otro lado.", // bench · pump · nyx
    "…You've been unfaithful to me.": "…Me has sido infiel.", // bench · pump · tikka
    "There's been a row in here. This bolt was put in by somebody who didn't know how. With a lot of strength. He stripped it. Oh, you poor thing. The way that man tightened you.": "Aquí ha habido bronca. Este tornillo lo puso alguien que no sabía. Con mucha fuerza. Pasado de rosca. Ay, criatura. Cómo te apretó ese hombre.", // bench · bolt · tikka
    "He was nineteen.": "Tenía diecinueve años.", // bench · bolt · kai
    "He was nineteen, he says.": "Tenía diecinueve años, dice.", // bench · bolt · tikka
    "Are you being serious too? Come here. Somebody shouted at this one, and it shut. You mustn't force it. You talk to it about something else.": "¿Tú también estás seria? Ven aquí. A esta la gritaron, y se cerró. No hay que forzarla. Se le habla de otra cosa.", // bench · weather · tikka
    "About what?": "¿De qué?", // bench · weather · juno
    "The weather.": "Del tiempo.", // bench · weather · tikka
    "The bench is clean, for the first time. There are two mugs where they always sit down.": "El banco está limpio, por primera vez. En el sitio donde se sientan siempre hay dos tazas.", // bench · places · note
    "I don't know who you are. But you always come. And you always come together.": "No sé quiénes sois. Pero venís siempre. Y siempre venís los dos.", // bench · places · tikka
    "How do you know it's \"always,\" if you don't remember?": "¿Cómo sabes que es «siempre», si no te acuerdas?", // bench · places · juno
    "Tikka points at the floor. In front of the bench there are two worn places.": "Tikka señala el suelo. Delante del banco hay dos sitios gastados.", // bench · places · note
    "Because of that.": "Por eso.", // bench · places · tikka
    "You've run so far. You don't have to run anymore.": "Has corrido muchísimo. No hace falta que corras más.", // bench · oncemore · tikka
    "She has her forehead against the plate.": "Tiene la frente apoyada en la chapa.", // bench · oncemore · note
    "Well. Once more.": "Bueno. Una vez más.", // bench · oncemore · tikka
    "He follows you at {min} minutes. It used to be fifteen. Have you spoken to anyone? Do not tell me. I could not afford it.": "Os sigue a {min} minutos. Antes eran quince. ¿Habéis hablado con alguien? No me lo digáis, que me saldría caro.", // 3 · arrive · contact
    "He follows you at {min} minutes, the same as before. I do not know what you have done, but keep doing it.": "Os sigue a {min} minutos, igual que antes. No sé qué habéis hecho, pero seguid haciéndolo.", // 3 · arrive · contact
    "We haven't done anything.": "No hemos hecho nada.", // 3 · arrive · kai
    "That.": "Eso.", // 3 · arrive · contact
    "The one from the party. Ten credits says the costume doesn't come off, even to sleep.": "El de la fiesta. Diez créditos a que no se quita el disfraz ni para dormir.", // 3 · arrive · kai
    "I'm not going to bet on the clothes of somebody who's saving our lives.": "No voy a apostar sobre la ropa de alguien que nos está salvando la vida.", // 3 · arrive · juno
    "There's a convention, on Cygnus. I delivered some boxes. Four thousand people with ears, and the only one getting strange looks was me.": "Hay una convención, en Cygnus. Llevé unas cajas. Cuatro mil personas con orejas, y al único que miraban raro era a mí.", // 3 · arrive · kai
    "So what did you do?": "¿Y qué hiciste?", // 3 · arrive · juno
    "Bought a pair. Eight credits.": "Comprarme unas. Ocho créditos.", // 3 · arrive · kai
    "You never told me that.": "Eso no me lo habías contado.", // 3 · arrive · juno
    "I had a really good time. Nobody asked me who the captain was.": "Es que me lo pasé muy bien. Nadie me preguntó quién era el capitán.", // 3 · arrive · kai
    "It's a beehive. Nobody said \"beehive.\"": "Es una colmena. Nadie dijo «colmena».", // 3 · hive · kai
    "They said the walls were warm.": "Dijeron que las paredes estaban calientes.", // 3 · hive · juno
    "I was thinking central heating.": "Yo pensé en calefacción.", // 3 · hive · kai
    "There are three hundred and forty-three capsules set in the wax. They are clean.": "Hay trescientas cuarenta y tres cápsulas metidas en la cera. Están limpias.", // 3 · hive · fourteen
    "Clean how?": "¿Limpias, cómo?", // 3 · hive · juno
    "As in cleaned. There is a wasp licking a window. It has been at it for a while. Now it is doing the corner.": "De limpiar. Hay una avispa pasándole la lengua a una ventanilla. Lleva un rato. Ahora va a por la esquina.", // 3 · hive · fourteen
    "Is it eating them?": "¿Se los están comiendo?", // 3 · hive · kai
    "They are being turned, so that they do not get sores. At the station we had a protocol for that.": "Les están dando la vuelta, para que no les salgan llagas. En la estación teníamos un protocolo para eso.", // 3 · hive · fourteen
    "And?": "¿Y?", // 3 · hive · juno
    "And we did not do it.": "Que no lo hacíamos.", // 3 · hive · fourteen
    "Thirty-four degrees in every cell. Not half a degree over.": "Treinta y cuatro grados en todas las celdas. Ni medio de más.", // 3 · hive · tikka
    "You're not going to say something nice to it?": "¿No le vas a decir nada bonito?", // 3 · hive · kai
    "To the wall? It is alive. That would be strange.": "¿A la pared? Está viva. Sería raro.", // 3 · hive · tikka
    "I said honey.": "Dije miel.", // 3 · hive · hask
    "You said honey. You didn't say *this*.": "Dijiste miel. No dijiste *esto*.", // 3 · hive · kai
    "Smells of a clean kitchen. I don't trust it. A kitchen like this belongs to someone who plans to eat.": "Huele a cocina limpia. No me fío. Una cocina así es de alguien que piensa comer.", // 3 · hive · hask
    "…no, you get the bread, I'm out late today…": "…No, coge tú el pan, que yo hoy salgo tarde…", // 3 · hollow · crystal
    "Can you hear me? I can hear you. And now?": "¿Me oyes? Yo a ti sí. ¿Y ahora?", // 3 · hollow · crystal
    "You hang up. No, you. No, you hang up…": "Cuelga tú. No, tú. No, cuelga tú…", // 3 · hollow · crystal
    "What is this, a switchboard?": "¿Esto qué es, una centralita?", // 3 · hollow · kai
    "They are the conversations that were on the network at 14:27. The crystal kept the last thing it heard.": "Son las conversaciones que había en la red a las 14:27. El cristal se ha quedado con lo último que oyó.", // 3 · hollow · fourteen
    "Well, that was it, really. I just felt like talking.": "Bueno, pues nada. Era por hablar.", // 3 · hollow · crystal
    "Turn the speakers off.": "Apaga los altavoces.", // 3 · hollow · juno
    "It is not the speakers.": "No son los altavoces.", // 3 · hollow · fourteen
    "Where's Hask gone? —To call those two. —Well, it's getting cold.": "¿Dónde se ha metido Hask? —Ha ido a llamar a esos dos. —Pues que se le enfría.", // 3 · hollow · crystal
    "The two of them look at Hask. Hask looks at the ice.": "Los hermanos miran a Hask. Hask mira el hielo.", // 3 · hollow · note
    "They were eating.": "Estaban comiendo.", // 3 · hollow · hask
    "Good.": "Bien.", // 3 · hollow · hask
    "Am I on there? Can you hear me, in there somewhere?": "¿Yo salgo? ¿Se me oye a mí, por ahí?", // 3 · hollow · ivo
    "Better.": "Mejor.", // 3 · hollow · ivo
    "Sure?": "¿Seguro?", // 3 · hollow · ivo
    "There are two asleep. One has a lantern round her neck. The other has an auction catalog. The one with the lantern is in the catalog.": "Hay dos dormidas. Una lleva un farol al cuello. La otra lleva un catálogo de subastas. La del farol viene en el catálogo.", // 3 · foundA · fourteen
    "What do you mean, she's in the catalog?": "¿Cómo que viene en el catálogo?", // 3 · foundA · juno
    "\"Lot nine. Seed freighter in good condition, with contents. Includes ornamental plant, large.\"": "«Lote nueve. Carguero de semillas en buen estado, con su contenido. Incluye planta ornamental de gran tamaño.»", // 3 · foundA · fourteen
    "Don't touch anything, it has all been inventoried. And who might you be?": "No toquen nada, que está todo inventariado. ¿Y usted quién es?", // 3 · awakeA · odile
    "Fourteen. Rescue.": "Fourteen. Rescate.", // 3 · awakeA · fourteen
    "How marvelous. And it talks all by itself?": "Qué maravilla. ¿Y habla él solo?", // 3 · awakeA · odile
    "Good morning. Am I there yet?": "Buenos días. ¿Ya he llegado?", // 3 · awakeA · linden
    "Somebody has tucked me in with wax. How thoughtful.": "Alguien me ha tapado con cera. Qué detalle.", // 3 · awakeA · linden
    "Oh, dear God. The plant.": "Ay, Dios mío. La planta.", // 3 · awakeA · odile
    "Do we know each other?": "¿Nos conocemos?", // 3 · awakeA · linden
    "You see, this is very awkward. I'm afraid I bought you.": "Verá, esto es muy violento. Me temo que la he comprado.", // 3 · awakeA · odile
    "Odile shows her the catalog. Linden reads all of it, slowly, and turns it over in case there is more.": "Odile le enseña el catálogo. Linden lo lee entero, con calma, y le da la vuelta por si hay más.", // 3 · awakeA · note
    "\"Ornamental.\"": "«Ornamental.»", // 3 · awakeA · linden
    "I didn't write the entry. I intended to complain.": "La ficha no la escribí yo. Pensaba reclamar.", // 3 · awakeA · odile
    "No, no, it's very kind. And I went to sleep without combing.": "No, si es muy amable. Y eso que me dormí sin peinar.", // 3 · awakeA · linden
    "And who did you pay?": "¿Y a quién le pagó?", // 3 · awakeA · linden
    "The liquidator.": "Al liquidador.", // 3 · awakeA · odile
    "What liquidator?": "¿Qué liquidador?", // 3 · awakeA · linden
    "The wasps are here.": "Uno tiene una manta.", // 3 · awakeA · fourteen
    "What a fine reproduction. It even smells. Which museum is it from?": "Qué reproducción tan buena. Si hasta huele. ¿De qué museo es?", // 3 · awakeA · odile
    "It's ours. The engine's from this spring.": "Es nuestra. El motor es de esta primavera.", // 3 · awakeA · kai
    "Of course it is, young man. And the jacket is lovely too.": "Claro que sí, joven. Y la chaqueta también es preciosa.", // 3 · awakeA · odile
    "What are they asking for this?": "¿Qué piden por esto?", // 3 · awakeA · odile
    "The box isn't for sale. Why, what's it worth?": "No se vende. ¿Por qué, cuánto vale?", // 3 · awakeA · juno
    "I don't know.": "No lo sé.", // 3 · awakeA · odile
    "Roughly?": "¿Más o menos?", // 3 · awakeA · juno
    "I'm telling you I don't know. That has never happened to me before.": "Le digo que no lo sé. No me había pasado nunca.", // 3 · awakeA · odile
    "There are two asleep. One has a blanket. The other one put it on him, and fell asleep in the chair beside him.": "Trescientas cuarenta y una celdas llenas y once vacías. Dos eran las vuestras. Las otras nueve también están limpias.", // 3 · foundB · fourteen
    "House Joric, Search and Rescue of Survivors. Stay calm.": "Casa Joric, Búsqueda y Rescate de Supervivientes. Tranquilos.", // 3 · awakeB · bram
    "He takes a very worn card out of his breastplate, and reads.": "Saca una tarjeta muy gastada del peto, y lee.", // 3 · awakeB · note
    "\"You have been found.\"": "«Ha sido usted encontrado.»", // 3 · awakeB · bram
    "We found you.": "Te hemos encontrado nosotros.", // 3 · awakeB · kai
    "He looks at the card. He turns it over. He looks at it again.": "Mira la tarjeta. Le da la vuelta. La vuelve a mirar.", // 3 · awakeB · note
    "That isn't on here.": "Eso no viene.", // 3 · awakeB · bram
    "Survivors of what?": "¿Supervivientes de qué?", // 3 · awakeB · juno
    "What year is that ship?": "¿De qué año es esa nave?", // 3 · awakeB · bram
    "This one.": "De este.", // 3 · awakeB · kai
    "I see. We'll talk later. First let's get the boy out of here.": "Ya. Luego hablamos. Primero vamos a sacar de aquí al muchacho.", // 3 · awakeB · bram
    "Who turned it off?": "¿Quién ha apagado eso?", // 3 · awakeB · caelis
    "Turned what off?": "¿El qué?", // 3 · awakeB · fourteen
    "There was a note. All the time, all my life. It was like hearing the neighbors through the wall: you paid no attention.": "Había una nota. Todo el rato, toda mi vida. Era como oír a los vecinos por la pared: no hacías caso.", // 3 · awakeB · caelis
    "The neighbors are gone.": "No están los vecinos.", // 3 · awakeB · caelis
    "How many have you rescued, sir?": "¿A cuántos ha rescatado usted?", // 3 · awakeB · caelis
    "Counting you, one.": "Contándote a ti, uno.", // 3 · awakeB · bram
    "This month?": "¿Este mes?", // 3 · awakeB · caelis
    "Bram is very busy with a buckle.": "Bram está muy ocupado con una hebilla.", // 3 · awakeB · note
    "Three hundred and forty-one cells full, and eleven empty. Two were yours. The other nine are clean as well.": "Trescientas cuarenta y una celdas llenas y once vacías. Dos eran las vuestras. Las otras nueve también están limpias.", // 3 · sysA · fourteen
    "Empty why?": "¿Vacías por qué?", // 3 · sysA · kai
    "Because the queen eats too, sprout.": "Porque la reina también come, brote.", // 3 · sysA · linden
    "Who cleans the window of somebody they're going to eat?": "¿Quién le limpia la ventana a alguien que se va a comer?", // 3 · sysA · kai
    "Anyone with a vegetable garden. I tend to see it from the lettuce's side.": "Cualquiera que tenga un huerto. Yo es que lo veo más bien desde el lado de la lechuga.", // 3 · sysA · linden
    "Nine out of three hundred and fifty-two. I've lived in cities with worse numbers.": "Nueve de trescientas cincuenta y dos. He vivido en ciudades con peores números.", // 3 · sysA · odile
    "…No. Break it.": "…No. Rómpalo.", // 3 · sysA · odile
    "And tomorrow? They wake up in the dark, with no ship, and hungry. Here at least somebody knows when they need turning.": "¿Y mañana? Se despiertan a oscuras, sin nave y con hambre. Aquí por lo menos hay alguien que sabe cuándo hay que darles la vuelta.", // 3 · sysA · linden
    "It eats them.": "Se los come.", // 3 · sysA · odile
    "Some.": "A algunos.", // 3 · sysA · linden
    "How many does it have to eat before it's wrong? Give me a number.": "¿A cuántos hay que comerse para que esté mal? Dígame un número.", // 3 · sysA · odile
    "I haven't got one either, and it's what I do for a living.": "Yo tampoco lo tengo, y es a lo que me dedico.", // 3 · sysA · odile
    "I have asked them.": "Ya les he preguntado.", // 3 · sysA · fourteen
    "Asked who?": "¿A quién?", // 3 · sysA · juno
    "Them. I sent the question to every capsule, with two boxes: yes and no.": "A ellos. He mandado la pregunta a todas las cápsulas, con dos casillas: sí y no.", // 3 · sysA · fourteen
    "Fourteen, they're asleep.": "Fourteen, están dormidos.", // 3 · sysA · juno
    "That is why there are three hundred and forty-one abstentions.": "Por eso hay trescientas cuarenta y una abstenciones.", // 3 · sysA · fourteen
    "Nobody has said no.": "Nadie ha dicho que no.", // 3 · sysA · odile
    "Nobody has said yes.": "Nadie ha dicho que sí.", // 3 · sysA · linden
    "One of them's wearing slippers. I can see them from here.": "Hay uno que lleva puestas las zapatillas de casa. Lo estoy viendo desde aquí.", // 3 · sysA · kai
    "And who's going to turn them tomorrow? You? There are three hundred and forty-one of them, {K}.": "¿Y quién les va a dar la vuelta mañana? ¿Tú? Hay trescientos cuarenta y uno, {K}.", // 3 · sysA · juno
    "Well. That's that. I'm going to need blankets. How many blankets are there?": "Bueno. Ya está. Voy a necesitar mantas. ¿Cuántas mantas hay?", // 3 · brokeA · linden
    "Four.": "Cuatro.", // 3 · brokeA · kai
    "…Four.": "…Cuatro.", // 3 · brokeA · linden
    "They were checkered. The slippers.": "Eran de cuadros. Las zapatillas.", // 3 · leftA · kai
    "Let the record show that I objected.": "Apunten que me opuse.", // 3 · leftA · odile
    "What for?": "¿Por qué?", // 3 · leftA · juno
    "I don't know. So that it's on the record.": "No lo sé. Para que esté apuntado.", // 3 · leftA · odile
    "Where I come from, a letter to another planet costs two months' pay. Nobody spends two months' pay telling you to buy bread. People only write when somebody has died.": "En mi época, una carta a otro planeta cuesta dos meses de sueldo. Nadie se gasta dos meses de sueldo en decirte que compres pan. Solo se escribe cuando se ha muerto alguien.", // 3 · sysB · bram
    "My mother used to see the mailman coming and shut the door.": "Mi madre veía venir al cartero y cerraba la puerta.", // 3 · sysB · bram
    "…and get some milk too…": "…Y trae también leche…", // 3 · sysB · crystal
    "It's the first time I've heard somebody spend a call on milk.": "Es la primera vez que oigo a alguien gastar una llamada en la leche.", // 3 · sysB · bram
    "It has to be broken. This can be heard from very far off, and we're not the only ones hearing it. Everything that's hungry comes this way.": "Hay que romperlo. Esto se oye desde muy lejos, y no solo lo oímos nosotros. Todo lo que tenga hambre viene hacia aquí.", // 3 · sysB · bram
    "They're people.": "Son personas.", // 3 · sysB · caelis
    "They were, son. The dead are out of danger. It's the only good thing about them.": "Eran, muchacho. Los muertos ya no corren peligro. Es lo único bueno que tienen.", // 3 · sysB · bram
    "They're not dead. They're halfway through a sentence.": "No están muertos. Están a la mitad de una frase.", // 3 · sysB · caelis
    "I have answered one.": "He contestado a uno.", // 3 · sysB · fourteen
    "Which one?": "¿A quién?", // 3 · sysB · juno
    "The one about the bread. I said that I would get it.": "Al del pan. Le he dicho que ya lo cogía yo.", // 3 · sysB · fourteen
    "Fourteen, he can't hear you.": "Fourteen, no te oye.", // 3 · sysB · juno
    "I know. But it did not look as if anyone was going to.": "Ya. Pero no parecía que lo fuera a coger nadie.", // 3 · sysB · fourteen
    "It's all that's left of them, and it's silly stuff, right? And I don't want it to get lost.": "Es lo único que queda de ellos, y es una tontería, ¿no? Y no quiero que se pierda.", // 3 · sysB · kai
    "Every ship that comes by is going to stop and listen, the same as us. And that thing comes behind.": "Cada nave que pase por aquí se va a parar a escuchar, igual que nosotros. Y detrás viene eso.", // 3 · sysB · juno
    "Break it or leave it. I've heard them now.": "Rómpelo o déjalo. Yo ya los he oído.", // 3 · sysB · hask
    "…the milk… —can you hear… —you hang… —the bread… —well, that was…": "…la leche… —¿me oy… —cuelga t… —el pan… —bueno, pues na…", // 3 · brokeB · crystal
    "How many were there?": "¿Cuántos eran?", // 3 · brokeB · bram
    "I did not have time to count them.": "No me ha dado tiempo a contarlos.", // 3 · brokeB · fourteen
    "Bram takes out a pencil, and his list.": "Bram saca un lápiz y su lista.", // 3 · brokeB · note
    "\"The one about the bread.\" \"The one out late.\" \"The one who said you hang up.\"": "«El del pan.» «La que salía tarde.» «El de cuelga tú.»", // 3 · brokeB · bram
    "\"And the other half.\"": "«Y su pareja.»", // 3 · brokeB · bram
    "I think that it is our turn.": "Creo que nos toca.", // 3 · leftB · fourteen
    "What? Mine? Uh… Hi. We're the Marrows. We're fine.": "¿Qué? ¿A mí? Eh… Hola. Somos los Marrow. Estamos bien.", // 3 · leftB · kai
    "There's cake in the fridge. No, there isn't. I don't know why I said that.": "Hay tarta en la nevera. No, no hay. No sé por qué he dicho eso.", // 3 · leftB · kai
    "Leave it like that.": "Déjalo así.", // 3 · leftB · juno
    "You mentioned a liquidator before.": "Antes ha dicho usted un liquidador.", // 3 · nameA · linden
    "Before, I had only just got up. Is there any sugar?": "Antes estaba recién levantada. ¿Hay azúcar?", // 3 · nameA · odile
    "What was being liquidated?": "¿Qué se liquidaba?", // 3 · nameA · linden
    "Where were you taking those seeds?": "¿Adónde llevaba usted esas semillas?", // 3 · nameA · odile
    "To Nearly There.": "A Ya Casi.", // 3 · nameA · linden
    "Nearly where?": "¿Ya casi dónde?", // 3 · nameA · kai
    "That's what it's called. They voted for the name on the way, and once they got there they hadn't the heart to change it. It's small. They're expecting the seeds for spring. I'm two days late, but I sent word.": "Se llama así. Votaron el nombre por el camino, y cuando llegaron les dio pena cambiarlo. Es pequeña. Esperan las semillas para la primavera. Voy con dos días de retraso, pero mandé un aviso.", // 3 · nameA · linden
    "Odile puts down her cup.": "Odile deja la taza.", // 3 · nameA · note
    "It was from there.": "Era de ahí.", // 3 · nameA · odile
    "What was?": "¿El qué?", // 3 · nameA · linden
    "Lot nine. And eight. All of them. One was the houses.": "El lote nueve. Y el ocho. Todos. El uno eran las casas.", // 3 · nameA · odile
    "You don't sell houses with people in them.": "Las casas no se venden con la gente dentro.", // 3 · nameA · linden
    "A flower has come out behind Linden's ear. She takes it off and leaves it on the table.": "A Linden le ha salido una flor detrás de la oreja. Se la quita y la deja en la mesa.", // 3 · nameA · note
    "When was this auction?": "¿Cuándo fue esa subasta?", // 3 · nameA · juno
    "In sixty.": "En el sesenta.", // 3 · nameA · odile
    "Sixty of what?": "¿Sesenta de qué?", // 3 · nameA · juno
    "Of the Silence.": "Del Silencio.", // 3 · nameA · odile
    "What silence?": "¿Qué silencio?", // 3 · nameA · juno
    "Which one do you think? The Silence. When the gates…": "Cuál va a ser. El Silencio. Cuando se pararon las…", // 3 · nameA · odile
    "This is not a reproduction.": "No es una reproducción.", // 3 · nameA · odile
    "When did they stop, for you?": "¿Cuándo se pararon, para vosotros?", // 3 · nameA · odile
    "This afternoon.": "Esta tarde.", // 3 · nameA · juno
    "At first it had no name. People said \"that business with the gates.\" But then it had to go into the contracts, and you can't put \"that business with the gates\" in a contract.": "Al principio no tenía nombre. La gente decía «lo de las puertas». Pero luego hubo que ponerlo en los contratos, y en un contrato no se puede poner «lo de las puertas».", // 3 · nameA · odile
    "Now it's a holiday. The banks close. At two twenty-seven there's a minute's silence, and at two twenty-eight the shops open, because of the sales.": "Ahora es fiesta. Cierran los bancos. A las dos y veintisiete se guarda un minuto, y a las dos y veintiocho abren las tiendas, porque hay rebajas.", // 3 · nameA · odile
    "Sales of what?": "¿Rebajas de qué?", // 3 · nameA · kai
    "Mattresses, mostly.": "De colchones, sobre todo.", // 3 · nameA · odile
    "I don't know why I'm telling you this. Shall I go on? I'm not charging.": "No sé por qué os cuento esto. ¿Queréis que siga? No cobro.", // 3 · nameA · odile
    "I'll go on. I was there. The first year, nobody planted.": "Sigo yo, que estuve. El primer año no plantó nadie.", // 3 · nameA · linden
    "Why not?": "¿Por qué?", // 3 · nameA · kai
    "Because it was going to get fixed. A matter of days, everybody said so. Why start digging, if the bread comes on Tuesday? They weren't stupid. It's just that somebody had always come.": "Porque lo iban a arreglar. Era cosa de días, lo decía todo el mundo. ¿Para qué vas a ponerte a cavar, si el martes llega el pan? No eran tontos. Es que siempre había venido alguien.", // 3 · nameA · linden
    "A sack of grain feeds a house all winter. Planted, it gives ten sacks in the fall. What you can't do is eat it and plant it. So to plant one, you need two.": "Un saco de grano da de comer a una casa todo el invierno. Plantado, da diez sacos en otoño. Lo que no se puede es comérselo y plantarlo, así que para plantar uno hacen falta dos.", // 3 · nameA · linden
    "Whoever had two had ten by the next fall. Whoever had one had a good winter, and in March you could hear the ladle hitting the wood. At night you could hear it all along the street.": "El que tenía dos, al otoño siguiente tenía diez. El que tenía uno pasó un buen invierno, y en marzo se oía el cazo dando en la madera. De noche se oía en toda la calle.", // 3 · nameA · linden
    "And they didn't ask the other one?": "¿Y no le pidió al otro?", // 3 · nameA · kai
    "Of course. And they were given. One sack now, two in the fall. It was very reasonable. In five years, the street belonged to somebody.": "Claro. Y el otro le dio. Un saco ahora, dos en otoño. Era muy razonable. A los cinco años, la calle era suya.", // 3 · nameA · linden
    "Odile has been turning the key round her neck for a while.": "Odile lleva un rato dándole vueltas a la llave que tiene al cuello.", // 3 · nameA · note
    "My grandfather had two sacks.": "Mi abuelo tenía dos sacos.", // 3 · nameA · odile
    "There's a portrait of him in the lobby. Underneath it says \"Visionary.\"": "Hay un retrato suyo en el vestíbulo. Debajo pone «Visionario».", // 3 · nameA · odile
    "How many died?": "¿Cuántos murieron?", // 3 · nameA · juno
    "Don't ask me for a number.": "No me pidas un número.", // 3 · nameA · odile
    "I've got a shirt at the dry cleaner's. I was supposed to pick it up on Thursday.": "Tengo una camisa en la tintorería. Había que recogerla el jueves.", // 3 · nameA · kai
    "You put a card away before.": "Antes se ha guardado una tarjeta.", // 3 · nameB · juno
    "Yes, ma'am.": "Sí, señora.", // 3 · nameB · bram
    "Give it to me.": "Démela.", // 3 · nameB · juno
    "It has to be read out loud. That's point one. Sit down, please. That isn't on the card. That's me.": "Hay que leerla en voz alta. Es el punto uno. Siéntense, por favor. Eso no viene, lo digo yo.", // 3 · nameB · bram
    "He puts on his reading glasses. They are too small for him.": "Se pone las gafas para leer. Le vienen pequeñas.", // 3 · nameB · note
    "\"Two. You are safe.\"": "«Dos. Está usted a salvo.»", // 3 · nameB · bram
    "\"Three. Offer something hot.\" Careful, it burns.": "«Tres. Ofrezca algo caliente.» Cuidado, que quema.", // 3 · nameB · bram
    "\"Four. At 14:27 the gates stopped, and they never worked again. That day is known today as the Great Silence.\"": "«Cuatro. A las 14:27 se pararon las puertas, y ya no volvieron a funcionar. A aquel día se le llama hoy el Gran Silencio.»", // 3 · nameB · bram
    "Why is it called that?": "¿Por qué se llama así?", // 3 · nameB · kai
    "Because nobody answered.": "Porque no contestaba nadie.", // 3 · nameB · bram
    "It says \"today.\"": "Pone «hoy».", // 3 · nameB · juno
    "Yes. \"Since then,\" and here there's a gap. It's filled in with a pencil, so that it can be rubbed out every year.": "«Desde entonces han pasado…» Aquí hay un hueco. Se rellena a lápiz, para poder borrarlo cada año.", // 3 · nameB · bram
    "What does it say?": "¿Y qué diferencia hay?", // 3 · nameB · juno
    "Eighty-eight.": "Ochenta y ocho.", // 3 · nameB · bram
    "The water is still boiling. Nobody gets up to turn it off.": "El agua sigue hirviendo. Nadie se levanta a apagarla.", // 3 · nameB · note
    "\"Five. Do not say that you are sorry: they do not know yet what for.\"": "«Cinco. No le diga que lo siente: todavía no sabe por qué.»", // 3 · nameB · bram
    "\"Six. Do not leave them alone.\"": "«Seis. No lo deje solo.»", // 3 · nameB · bram
    "Is there a seven?": "¿Hay siete?", // 3 · nameB · kai
    "\"Seven. Repeat six.\"": "«Siete. Repita el seis.»", // 3 · nameB · bram
    "Who wrote it?": "¿Quién la escribió?", // 3 · nameB · juno
    "It isn't signed. Somebody who gave it a lot of thought.": "No está firmada. Alguien que se lo pensó mucho.", // 3 · nameB · bram
    "How many people have you read it to?": "¿A cuánta gente se la has leído?", // 3 · nameB · kai
    "You.": "Tú.", // 3 · nameB · bram
    "In eighty-eight years you haven't found anyone?": "¿En ochenta y ocho años no han encontrado a nadie?", // 3 · nameB · juno
    "It's a small department. There's me, and there's a kettle.": "Es un departamento pequeño. Soy yo, y hay un hervidor.", // 3 · nameB · bram
    "And they don't shut it down?": "¿Y no lo cierran?", // 3 · nameB · kai
    "They try. We cost four thousand credits a year, counting the tea. In eighty-eight years, three hundred and fifty-two thousand. In Accounting they divide it by the people rescued, to see what each one comes to.": "Lo intentan. Costamos cuatro mil créditos al año, contando el té. En ochenta y ocho años, trescientos cincuenta y dos mil. En contabilidad lo dividen entre los rescatados, para ver a cuánto sale cada uno.", // 3 · nameB · bram
    "And there are none.": "Y son cero.", // 3 · nameB · juno
    "And you can't divide by none. They can't say it's too expensive, because the sum doesn't come out. If I'd found somebody, they'd have closed me the next day.": "Y entre cero no se puede dividir. No pueden decir que salga caro, porque la cuenta no les sale. Si hubiera encontrado a alguien, me habrían cerrado al día siguiente.", // 3 · nameB · bram
    "And now?": "¿Y ahora?", // 3 · nameB · kai
    "Bram counts on his fingers.": "Bram cuenta con los dedos.", // 3 · nameB · note
    "The boy and the two of you. Three.": "El muchacho y ustedes dos. Tres.", // 3 · nameB · bram
    "Four. Eighty-eight thousand a head.": "Cuatro. Ochenta y ocho mil por cabeza.", // 3 · nameB · bram
    "Well, they'll close me. Drink up, it's getting cold.": "Pues me cierran. Beba, que se le enfría.", // 3 · nameB · bram
    "It is five: there is one more from the same day, asleep, who does not know yet. {J} opens her mouth to correct it, looks down the hall, and shuts it.": "Son cinco: hay uno más del mismo día, dormido, que aún no lo sabe. {J} abre la boca para corregir la cuenta, mira hacia el pasillo y la cierra.", // 3 · nameB · note
    "At school there's a minute's silence, every year. It never works. There's always one kid who gets the giggles.": "En el colegio se guarda un minuto, cada año. No sale nunca. Siempre hay un niño al que le da la risa.", // 3 · nameB · bram
    "It was me.": "Era yo.", // 3 · nameB · bram
    "You knew.": "Lo sabías.", // 3 · truth · juno
    "And it didn't cross your mind to tell us?": "¿Y no se te ocurrió decirlo?", // 3 · truth · kai
    "Several times. I could not find a way to charge for it.": "Varias veces. No encontré la manera de cobrarlo.", // 3 · truth · contact
    "To charge?": "¿De cobrarlo?", // 3 · truth · kai
    "If I give bad news for free, it looks as if I did not care. If I charge, it looks as if I were glad. I have been at it all day.": "Si doy una mala noticia gratis, parece que me da igual. Si la cobro, parece que me alegro. Llevo todo el día con eso.", // 3 · truth · contact
    "It has lowered its head, and all that can be seen of it is the tips of the ears. Nobody mentions the costume.": "Ha agachado la cabeza, y en la silueta solo se le ven las puntas de las orejas. Nadie dice nada del disfraz.", // 3 · truth · note
    "How many years is it? Really.": "¿Cuántos años son? De verdad.", // 3 · truth · juno
    "The last calendar that I saw said one hundred and three.": "El último calendario que vi decía ciento tres.", // 3 · truth · contact
    "Where did you see it?": "¿Dónde lo viste?", // 3 · truth · juno
    "That one does cost.": "Eso sí cuesta.", // 3 · truth · contact
    "The other one does not. And I am sorry about the other one. I do not charge for that either.": "Lo otro, no. Y siento lo otro. Tampoco lo cobro.", // 3 · truth · contact
    "Shall I write it down?": "¿Lo apunto?", // 3 · log · fourteen
    "Write what down?": "¿El qué?", // 3 · log · kai
    "The distance. It was blank, and now we know it.": "La distancia. Estaba en blanco, y ahora ya la sabemos.", // 3 · log · fourteen
    "Who reads the log?": "¿Quién lee el diario?", // 3 · log · juno
    "Everyone. I leave it open on the table. They like the notes.": "Todos. Lo dejo abierto en la mesa. Les gustan las notas.", // 3 · log · fourteen
    "Not today. Let them have dinner in peace for one night. It'll still be a hundred and three tomorrow.": "Hoy no. Que cenen tranquilos una noche. Mañana seguirán siendo ciento tres.", // 3 · log · kai
    "It's theirs. We've known for five minutes, and we're already deciding who else gets to.": "Es suyo. Hace cinco minutos que lo sabemos, y ya estamos decidiendo quién más puede saberlo.", // 3 · log · juno
    "What happened? You all went cold, the three of you at once.": "¿Qué ha pasado? Os habéis quedado fríos los tres a la vez.", // 3 · log · caelis
    "Write it down. Every digit.": "Apúntalo. Con todas las cifras.", // 3 · log · answer
    "Write it down. But I'll tell them. I don't want them reading it alone.": "Apúntalo. Pero se lo digo yo, que no lo lean solos.", // 3 · log · answer
    "Put \"pending confirmation.\"": "Pon «pendiente de confirmar».", // 3 · log · answer
    "Fine. Don't tell me. But don't tell me it's nothing, because I can feel that too.": "Vale. No me lo contéis. Pero no me digáis que no pasa nada, porque eso también lo noto.", // 3 · log · caelis
    "Put that we don't know.": "Pon que no lo sabemos.", // 3 · log · answer
    "Fourteen leaves the gap as it is.": "Fourteen deja el hueco como está.", // 3 · log · note
    "The queen is coming.": "Viene la reina.", // 3 · beforeA · fourteen
    "She's coming to count. She's two short.": "Viene a contar. Le faltan dos.", // 3 · beforeA · linden
    "Which two?": "¿Qué dos?", // 3 · beforeA · kai
    "Us, sprout.": "Nosotras, brote.", // 3 · beforeA · linden
    "Get behind me.": "Pónganse detrás de mí.", // 3 · beforeB · bram
    "Bram, we're in a ship.": "Bram, estamos en una nave.", // 3 · beforeB · juno
    "Then behind me, inside the ship.": "Pues detrás de mí, dentro de la nave.", // 3 · beforeB · bram
    "He isn't angry. It's just that the only thing you can hear now is us.": "No está enfadado. Es que ahora lo único que se oye somos nosotros.", // 3 · beforeB · caelis
    "He isn't angry. He's spent his whole life listening to people talk who don't answer him, and he wants to sleep.": "No está enfadado. Lleva toda la vida oyendo hablar a gente que no le contesta, y quiere dormir.", // 3 · beforeB · caelis
    "It's over.": "Se acabó.", // 3 · afterA · kai
    "I'd say not. Look over there, at the back.": "Yo diría que no. Mira allí, al fondo.", // 3 · afterA · linden
    "They have picked up a larva. They are feeding it.": "Han cogido una larva. Le están dando de comer.", // 3 · afterA · fourteen
    "What's so special about that one?": "¿Y qué tiene esa de especial?", // 3 · afterA · kai
    "Nothing. They're feeding it better than the others.": "Nada. Que le están dando de comer mejor que a las otras.", // 3 · afterA · linden
    "And that's all it takes to make a queen?": "¿Y con eso ya sale una reina?", // 3 · afterA · odile
    "That's all it takes to make a queen.": "Con eso ya sale una reina.", // 3 · afterA · linden
    "…We do the same in my House.": "…En mi Casa lo hacemos igual.", // 3 · afterA · odile
    "The neighbor downstairs.": "El vecino de abajo.", // 3 · afterB · kai
    "The one who bangs on the ceiling with a broom. Poor guy.": "El que da golpes en el techo con la escoba. Pobre hombre.", // 3 · afterB · kai
    "Bram takes the list out again.": "Bram saca la lista otra vez.", // 3 · afterB · note
    "Are you going to write down the snake?": "¿Va a apuntar a la serpiente?", // 3 · afterB · juno
    "I don't know what it was called. I've put \"the neighbor downstairs.\"": "No sé cómo se llamaba. He puesto «el vecino de abajo».", // 3 · afterB · bram
    "The log is open. They read it standing up, one after another, without pushing.": "El diario está abierto. Lo leen de pie, uno detrás de otro, sin empujarse.", // 3 · table · note
    "In one hundred and three years nobody will have renewed my license. I am working without a permit.": "En ciento tres años nadie habrá renovado mi licencia. Estoy trabajando sin permiso.", // 3 · table · fourteen
    "I think that doesn't matter anymore, Fourteen.": "Creo que eso ya da igual, Fourteen.", // 3 · table · kai
    "Then, may I leave?": "Entonces, ¿puedo irme?", // 3 · table · fourteen
    "Whenever you want.": "Cuando quieras.", // 3 · table · juno
    "I will stay. I wanted to know whether I could.": "Me quedo. Quería saber si podía.", // 3 · table · fourteen
    "Hask looks at the seven plates.": "Hask mira los siete platos.", // 3 · table · note
    "A hundred and three. Then they are late. I am late too, some time.": "Ciento tres. Entonces llegan tarde. Yo también he llegado tarde alguna vez.", // 3 · table · hask
    "He picks them up. He stands there with them for a while, and puts them back.": "Los recoge. Se queda un rato con ellos en la mano, y los vuelve a poner.", // 3 · table · note
    "Then somebody must have fixed it by now. The engine. They will have had time.": "Pues alguien lo habrá arreglado ya. El motor. Habrán tenido tiempo.", // 3 · table · tikka
    "We use pearls. One burns up on every trip. No. Nobody fixed it.": "Usamos perlas. Se queman en cada viaje. No. Nadie lo arregló.", // 3 · table · odile
    "Oh.": "Ah.", // 3 · table · tikka
    "…Then it is still you and me, engine.": "…Entonces seguimos tú y yo, motor.", // 3 · table · tikka
    "And who won the race?": "¿Y la carrera quién la ganó?", // 3 · table · ivo
    "Nobody knows.": "Nadie lo sabe.", // 3 · table · note
    "Right. Well. I was in front.": "Ya. Bueno. Yo iba primero.", // 3 · table · ivo
    "It happened to me long ago. You get home and there is no one left to tell you that you are late. One gets used to it.": "A mí me pasó hace mucho. Llegas a tu casa y ya no queda nadie que te diga que llegas tarde. Te acostumbras.", // 3 · table · thread
    "One does not get used to it. I always say so and it is not true.": "No te acostumbras. Lo digo siempre y no es verdad.", // 3 · table · thread
    "Thank you for telling me out loud.": "Gracias por decírmelo con la voz.", // 3 · table · caelis
    "The kitchen is cold. There is a note: \"There is bread.\"": "La cocina está fría. Hay una nota: «Hay pan».", // 3 · table · note
    "Caelis does not leave the bunk. The light under the door goes up and down.": "Caelis no sale de su litera. La luz de debajo de la puerta sube y baja.", // 3 · table · note
    "Ivo is sitting in the shuttle, with the helmet on and the engine off.": "Ivo está sentado en la lanzadera, con el casco puesto y el motor apagado.", // 3 · table · note
    "It is the happiest dinner that this ship has ever had. They all talk about what they will do on the first day.": "Es la cena más alegre que ha habido en esa nave. Hablan todos de lo que harán el primer día.", // 3 · table · note
    "Tuesday the firewood man comes. I must be there.": "El martes viene el de la leña. Hay que estar.", // 3 · table · hask
    "I left my bench in a mess. Two years. The shame, whoever walks in.": "Dejé el banco sin recoger. Dos años. Qué vergüenza, quien entre.", // 3 · table · tikka
    "I've got a bet to collect. They're going to hear me coming.": "Yo voy a cobrar una apuesta. Me van a oír.", // 3 · table · ivo
    "How well you do it. I used to make that face too.": "Qué bien lo hacéis. Yo también ponía esa cara.", // 3 · table · thread
    "I'm not in the habit of keeping a secret without somebody buying it from me.": "No tengo costumbre de guardar un secreto sin que me lo compren.", // 3 · table · odile
    "The card doesn't say what to do about the others. I've looked on both sides.": "La tarjeta no dice qué hacer con los demás. La he mirado por los dos lados.", // 3 · table · bram
    "Aren't you hungry?": "¿No tienes hambre?", // 3 · table · kai
    "They're all so happy…": "Están todos tan contentos…", // 3 · table · caelis
    "All but two.": "Todos menos dos.", // 3 · table · caelis
    "The gap is still blank. They come by one at a time to look at it. Nobody asks.": "El hueco sigue en blanco. Van pasando a mirarlo. Nadie pregunta.", // 3 · table · note
    "Would anybody like me to explain it?": "¿Quiere alguien que lo explique?", // 3 · table · fourteen
    "They all have something to wash.": "Todos tienen algo que fregar.", // 3 · table · note
    "Shall I go on?": "¿Queréis que siga?", // 3 · line · devourer
    "Can you hear me? I can hear you.": "¿Me oyes? Yo a ti sí.", // 3 · line · devourer
    "Go on.": "Sigue.", // 3 · line · answer
    "I can hear you.": "Te oigo.", // 3 · line · answer
    "Depends. What comes next?": "Depende. ¿Qué viene luego?", // 3 · line · answer
    "Yeah, I can hear you, man. Where are you?": "Sí, te oigo, tío. ¿Dónde estás?", // 3 · line · answer
    "I'm not charging.": "No cobro.", // 3 · line · devourer
    "You hang up.": "Cuelga tú.", // 3 · line · devourer
    "Echoes don't choose.": "Los ecos no eligen.", // 3 · line · juno
    "FREIGHTER PROSPERITY. ALL AWAKE. DO NOT RESCUE US TWICE.": "CARGUERO PROSPERITY. TODOS DESPIERTOS. NO NOS RESCATÉIS DOS VECES.", // 3 · ahead · prosperity
    "It is the first one that says \"awake.\"": "Es la primera que dice «despiertos».", // 3 · ahead · fourteen
    "Twice?": "¿Dos veces?", // 3 · ahead · juno
    "Maybe the first time went really badly.": "A lo mejor es que la primera fue muy mal.", // 3 · ahead · kai
    "Two twenty-seven.": "Las dos y veintisiete.", // 3 · back1 · kai
    "How many is that?": "¿Cuántas van?", // 3 · back2 · juno
    "Would you like the number, or shall I say \"a few\"?": "¿Quiere el número o quiere que diga «pocas»?", // 3 · back2 · fourteen
    "Oh. Was that dying? I've had worse winters.": "Ay. ¿Eso ha sido morirse? Pues he estado peor en invierno.", // 3 · backbloomstrider · linden
    "I want it noted that I paid for the whole trip.": "Quiero que conste que pagué el trayecto completo.", // 3 · backvalerius · odile
    "I need a word with whoever wrote this.": "Tengo que hablar con quien la escribió.", // 3 · backjoric · bram
    "You all screamed at once. I don't know which scream was mine.": "Habéis gritado todos a la vez. No sé cuál de los gritos era el mío.", // 3 · backcelestiari · caelis
    "He follows you at {min} minutes. In there it will not matter, because the minutes in there keep their own hours.": "Os sigue a {min} minutos. Ahí dentro va a dar igual, porque los minutos de ahí dentro van por su cuenta.", // 4 · storm · contact
    "What do you mean, their own?": "¿Por su cuenta, cómo?", // 4 · storm · juno
    "I do not know. I am telling you for free because I do not know.": "No lo sé. Lo digo gratis porque no lo sé.", // 4 · storm · contact
    "Both of Contact's ears turn to the left. First one, and then the other.": "Las dos orejas de Contact giran hacia la izquierda. Primero una y luego la otra.", // 4 · storm · note
    "Nothing.": "Nada.", // 4 · storm · juno
    "They moved.": "Se le han movido.", // 4 · storm · juno
    "What did?": "¿El qué?", // 4 · storm · kai
    "The ears. They turned toward the thunder.": "Las orejas. Se han girado hacia el trueno.", // 4 · storm · juno
    "There's a motor in them. Not in mine, mine were eight credits, but they had some for forty with a motor.": "Llevan motor. Las mías no, que eran de ocho créditos, pero las había de cuarenta con motor.", // 4 · storm · kai
    "And who pays forty credits to have their ears move?": "¿Y quién paga cuarenta créditos para que se le muevan las orejas?", // 4 · storm · juno
    "Oh, man. There was a line.": "Uf. Había cola.", // 4 · storm · kai
    "It's so you don't have to say things. You put them down, and people already know it's been a bad day.": "Es para no tener que decir las cosas. Las bajas, y la gente ya sabe que ha sido un mal día.", // 4 · storm · kai
    "It's moving.": "Se mueve.", // 4 · d1six · kai
    "Don't touch it.": "No lo toques.", // 4 · d1six · juno
    "I haven't touched it.": "No lo he tocado.", // 4 · d1six · kai
    "Two minutes past six. Three minutes past six.": "Las seis y dos. Las seis y tres.", // 4 · d1six · fourteen
    "I had forgotten that they did that.": "Se me había olvidado que hacían eso.", // 4 · d1six · fourteen
    "Is that a ship, up ahead?": "¿Eso de ahí delante es una nave?", // 4 · d1six · kai
    "With all its lights on.": "Con todas las luces encendidas.", // 4 · d1six · juno
    "Short and long. Six times. And then again from the start.": "Corto y largo. Seis veces. Y vuelta a empezar.", // 4 · d1six · fourteen
    "You're two minutes late. Today you went to look at the buoy on the left.": "Llegáis dos minutos tarde. Hoy habéis ido a mirar la boya de la izquierda.", // 4 · d1lisa · lisa
    "I know you two. Lisa Park. Now you say \"nice to meet you,\" and she asks what's nice about it.": "Yo a vosotros sí. Lisa Park. Ahora tú dices «encantado» y ella pregunta que de qué.", // 4 · d1lisa · lisa
    "Nice to…": "Enc…", // 4 · d1lisa · kai
    "What's nice about it?": "¿De qué?", // 4 · d1lisa · juno
    "How many times have we been here?": "¿Cuántas veces hemos estado aquí?", // 4 · d1lisa · juno
    "{times}. That I know of.": "{times}. Que yo sepa.", // 4 · d1lisa · lisa
    "What do you mean, \"that you know of\"?": "¿Cómo que «que tú sepas»?", // 4 · d1lisa · juno
    "We'll get to that. Open up, I've got coffee. And watch the elbow.": "Ya llegaremos. Abrid, que llevo café. Y cuidado con el codo.", // 4 · d1lisa · lisa
    "What elbow?": "¿Qué codo?", // 4 · d1lisa · kai
    "She brings a mug with a chipped rim. She puts it on the table, looks at it, and moves it a hand to the right. {K}'s elbow goes through where the mug was.": "Trae una taza con el borde mellado. La deja en la mesa, la mira, y la corre un palmo a la derecha. El codo de {K} pasa por donde estaba la taza.", // 4 · d1lisa · note
    "Nothing. Go on.": "Nada. Sigue.", // 4 · d1lisa · lisa
    "It's always Tuesday here.": "Aquí es siempre martes.", // 4 · d1pay · lisa
    "And does the bread come?": "¿Y llega el pan?", // 4 · d1pay · kai
    "…The same one does.": "…Llega el mismo.", // 4 · d1pay · lisa
    "At midnight the day ends and starts over. Not another one: that one. At first you say, all right, one more Tuesday. And then you just know things. At a quarter past seven an egg falls in the galley. It took me eleven days to learn to catch it.": "A medianoche se acaba el día y empieza otra vez. No otro: ese. Al principio dices, bueno, un martes más. Y luego ya te sabes las cosas. A las siete y cuarto se cae un huevo en la cocina. Tardé once días en aprender a cogerlo al vuelo.", // 4 · d1pay · lisa
    "Hey! And what happened?": "¡Anda! ¿Y qué pasó?", // 4 · d1pay · kai
    "The next day it fell.": "Que al día siguiente se cayó.", // 4 · d1pay · lisa
    "What makes me sick is the pay.": "Lo que me pone mala es lo del sueldo.", // 4 · d1pay · lisa
    "What pay?": "¿Qué sueldo?", // 4 · d1pay · juno
    "They pay us by the day. Sixty credits, and there are nine of us. We're a hundred and seventy-eight Tuesdays in.": "Nos pagan por día. Sesenta créditos, y somos nueve. Llevamos ciento setenta y ocho martes.", // 4 · d1pay · lisa
    "Ninety-six thousand one hundred and twenty.": "Noventa y seis mil ciento veinte.", // 4 · d1pay · fourteen
    "That's what I say. But the contract says that a day is when the clock goes past midnight, and here it doesn't. So they owe us five hundred and forty.": "Eso digo yo. Pero en el contrato pone que un día es cuando el reloj pasa de medianoche, y aquí no pasa. Así que nos deben quinientos cuarenta.", // 4 · d1pay · lisa
    "For half a year?": "¿Por medio año?", // 4 · d1pay · kai
    "For today.": "Por hoy.", // 4 · d1pay · lisa
    "Then the company has a crew that works every day, eats no food, gets no older and is paid once.": "Entonces la empresa tiene una tripulación que trabaja todos los días, no gasta comida, no se hace mayor y cobra una vez.", // 4 · d1pay · fourteen
    "Don't say that too loud.": "No lo digas muy alto.", // 4 · d1pay · lisa
    "Odile has taken out a notebook.": "Odile ha sacado un cuaderno.", // 4 · d1pay · note
    "And you say that the eggs come back? The same eggs?": "¿Y dice que los huevos vuelven? ¿Los mismos huevos?", // 4 · d1pay · odile
    "She writes. She stops. She tears the page out and puts it in her pocket.": "Escribe. Se para. Arranca la hoja y se la guarda en el bolsillo.", // 4 · d1pay · note
    "Forgive me. It's a habit.": "Perdón. Es la costumbre.", // 4 · d1pay · odile
    "Don't let Accounting hear about this.": "Que no se enteren en contabilidad.", // 4 · d1pay · bram
    "And you haven't tried planting anything?": "¿Y no has probado a plantar nada?", // 4 · d1pay · linden
    "Tomatoes. Every morning.": "Tomates. Todas las mañanas.", // 4 · d1pay · lisa
    "And how do they do?": "¿Y qué tal?", // 4 · d1pay · linden
    "I'm wonderful at the first day.": "El primer día se me da de maravilla.", // 4 · d1pay · lisa
    "Nobody's afraid in there. Nobody's anything. It's like a waiting room once the magazines have run out.": "Ahí dentro no tiene miedo nadie. No tienen nada. Es como una sala de espera cuando ya no quedan revistas.", // 4 · d1pay · caelis
    "You are welcome.": "De nada.", // 4 · d1pay · thread
    "Thank you.": "Gracias.", // 4 · d1pay · lisa
    "Nobody else has understood the conversation.": "Nadie más ha entendido la conversación.", // 4 · d1pay · note
    "You said nine. The registry says eleven.": "Has dicho nueve. En el registro pone once.", // 4 · d1cups · juno
    "There were eleven of us.": "Éramos once.", // 4 · d1cups · lisa
    "She turns the mug around on the table.": "Le da vueltas a la taza.", // 4 · d1cups · note
    "Two of them didn't want another Tuesday. In the morning there they were again, sitting at the table, and so angry… And one day they weren't.": "Hubo dos que no quisieron otro martes. Por la mañana estaban ahí otra vez, sentados a la mesa, y con un enfado… Y un día ya no estaban.", // 4 · d1cups · lisa
    "The day didn't give them back?": "¿El día no los devolvió?", // 4 · d1cups · kai
    "There are things it doesn't fix, I guess. But it does the mugs. Every morning there are eleven on the table.": "Se ve que hay cosas que no arregla. Pero las tazas sí. Todas las mañanas hay once en la mesa.", // 4 · d1cups · lisa
    "And what do you do with the other two?": "¿Y qué hacéis con las otras dos?", // 4 · d1cups · juno
    "I wash them.": "Las friego.", // 4 · d1cups · lisa
    "Even if nobody's used them?": "¿Aunque no las haya usado nadie?", // 4 · d1cups · kai
    "Those most of all.": "Esas sobre todo.", // 4 · d1cups · lisa
    "A plate is heard in the galley. Nothing else.": "Se oye un plato en la cocina. Nada más.", // 4 · d1cups · note
    "14:26. Nobody says a word. They have all found somewhere to see it from.": "14:26. Nadie dice nada. Todos se han puesto donde se ve.", // 4 · d1noon · note
    "14:27.": "14:27.", // 4 · d1noon · note
    "Somebody swallows.": "Se oye a alguien tragar saliva.", // 4 · d1noon · note
    "14:28.": "14:28.", // 4 · d1noon · note
    "Hey! Hey, look at that! And twenty-eight!": "¡Anda! ¡Anda, mira! ¡Y veintiocho!", // 4 · d1noon · kai
    "That was all it was.": "Era solo eso.", // 4 · d1noon · juno
    "You always do the same. I never knew why.": "Siempre hacéis lo mismo. Nunca he sabido por qué.", // 4 · d1noon · lisa
    "It is an hour that had got stuck.": "Es una hora que se nos había atascado.", // 4 · d1noon · fourteen
    "And yours, what's inside it?": "Y la vuestra, ¿qué lleva dentro?", // 4 · d1paid · lisa
    "My what?": "¿La qué?", // 4 · d1paid · kai
    "The box. I heard it from outside. We've got a cousin of it down in the hold.": "La caja. Os la he oído desde fuera. Nosotros tenemos una prima suya en la bodega.", // 4 · d1paid · lisa
    "We don't know.": "No lo sabemos.", // 4 · d1paid · answer
    "No idea. But it purrs.": "Ni idea. Pero ronronea.", // 4 · d1paid · answer
    "And yours?": "¿Y la vuestra?", // 4 · d1paid · answer
    "You first.": "Tú primero.", // 4 · d1paid · answer
    "They brought it on Monday. It wasn't on the manifest. No sender, and a label written by hand, in the most beautiful writing. I was paid up front.": "La trajeron el lunes. No estaba en la lista de carga. Sin remitente, y con una etiqueta escrita a mano, con una letra preciosa. Me pagaron por adelantado.", // 4 · d1paid · lisa
    "…How nice of them.": "…Qué majos.", // 4 · d1paid · kai
    "That's what I said.": "Eso dije yo.", // 4 · d1paid · lisa
    "I've had a hundred and seventy-eight Tuesdays to be sorry, and not one Monday. If this started a day earlier, I'd tell him no and that'd be it.": "He tenido ciento setenta y ocho martes para arrepentirme, y el lunes no me ha tocado ninguno. Si esto empezara un día antes, le digo que no y ya está.", // 4 · d1paid · lisa
    "One day. It starts one day late.": "Un día. Empieza tarde por un día.", // 4 · d1paid · lisa
    "The two of them look toward the hold. They say nothing.": "Los hermanos miran a la bodega. No dicen nada.", // 4 · d1paid · note
    "You haven't seen half a freighter, have you? About this big, without the other part.": "¿No habréis visto media nave de carga? Un trozo así, sin la otra parte.", // 4 · d1page · kai
    "It's written down. Page eleven.": "Está apuntado. Página once.", // 4 · d1page · lisa
    "There is no page eleven. It goes from ten to twelve.": "No hay página once. Pasa de la diez a la doce.", // 4 · d1page · fourteen
    "It has been taken out very neatly. Then somebody ran a cloth over it.": "Está muy bien quitada. Después han pasado un trapo.", // 4 · d1page · fourteen
    "That can't be. In a hundred and seventy-eight days, nothing has ever gone missing here.": "Eso no puede ser. En ciento setenta y ocho días aquí no se ha perdido nada.", // 4 · d1page · lisa
    "Tikka is cleaning a wrench that was already clean.": "Tikka está limpiando una llave que ya estaba limpia.", // 4 · d1page · note
    "Racing buoys, I've seen one. It's written down, on page eleven. It says the same silly thing over and over.": "Boyas de carreras he visto una. Está apuntada, en la página once. Repite todo el rato la misma tontería.", // 4 · d1page · lisa
    "What silly thing?": "¿Qué tontería?", // 4 · d1page · ivo
    "\"I'm following you.\"": "«Te sigo.»", // 4 · d1page · lisa
    "Ha.": "Ja.", // 4 · d1page · ivo
    "The shuttle is missing. And Ivo is missing. He has left a note: \"Ten credits says I'm back before dinner.\"": "Falta la lanzadera. Y falta Ivo. Ha dejado una nota: «Diez créditos a que vuelvo antes de la cena.»", // 4 · d1gone · fourteen
    "I'm off to my bunk. At twelve everybody has to be in their place.": "Yo me voy a mi litera. A las doce hay que estar cada uno en su sitio.", // 4 · d1night · lisa
    "And if not?": "¿Y si no?", // 4 · d1night · juno
    "Tomorrow.": "Mañana.", // 4 · d1night · lisa
    "She hurries down. She leaves the mug on the table.": "Baja con prisa. Se deja la taza en la mesa.", // 4 · d1night · note
    "These ten minutes are the best of the day. It's going to be wiped, so people say whatever they like. The cook and the captain have made up a hundred and forty times.": "Estos diez minutos son lo mejor del día. Como se va a borrar, la gente dice lo que sea. El cocinero y el capitán se han pedido perdón ciento cuarenta veces.", // 4 · d1night · lisa
    "The ones from outside forget it too. Nearly always.": "A los de fuera también se os olvida. Casi siempre.", // 4 · d1night · lisa
    "23:58. There is nobody left in the galley but the two of them.": "23:58. En la cocina se quedan solos los dos.", // 4 · d1night · note
    "Hey. Does it really get wiped?": "Oye. ¿De verdad se borra?", // 4 · d1night · kai
    "Okay. So, that night, when it rang…": "Vale. Pues aquella noche, cuando sonó…", // 4 · d1night · kai
    "{K}. If this isn't going to count…": "{K}. Si esto no va a contar…", // 4 · d1night · juno
    "There's a paper I signed. The inspection. I put…": "Hay un papel que firmé. El de la revisión. Puse…", // 4 · d1night · juno
    "I haven't tou…": "No lo he…", // 4 · d2six · kai
    "You already said that.": "Eso ya lo has dicho.", // 4 · d2six · juno
    "So did you.": "Y tú también.", // 4 · d2six · kai
    "Two minutes past six. Three minutes… No. I refuse.": "Las seis y dos. Las seis y… No. No pienso.", // 4 · d2six · fourteen
    "On the galley table there is a mug with a chipped rim.": "En la mesa de la cocina hay una taza con el borde mellado.", // 4 · d2six · note
    "Wasn't that supposed to get wiped?": "¿Eso no se borraba?", // 4 · d2six · kai
    "The two of them look at each other. {K} starts looking for the sugar. {J} tells him where it is.": "Los dos se miran. {K} se pone a buscar el azúcar. {J} le dice dónde está.", // 4 · d2six · note
    "There is a shuttle at the door. Ivo is inside. He has his seat belt on.": "Hay una lanzadera en la puerta. Dentro está Ivo. Lleva el cinturón puesto.", // 4 · d2six · fourteen
    "Ivo doesn't wear a seat belt.": "Ivo no se pone el cinturón.", // 4 · d2six · kai
    "That is why I mention it.": "Por eso lo digo.", // 4 · d2six · fourteen
    "Something enormous brought me back. It buckled me in.": "Me ha traído una cosa enorme. Me ha abrochado.", // 4 · d2six · ivo
    "It patted me on the head.": "Me ha dado una palmadita.", // 4 · d2six · ivo
    "That ship's just like ours.": "Esa nave es como la nuestra.", // 4 · red · kai
    "It's older.": "Es más vieja.", // 4 · red · juno
    "It's got the scratch from the garage door.": "Tiene el arañazo de la puerta.", // 4 · red · kai
    "Don't look at it. Keep going.": "No la mires. Tira.", // 4 · red · juno
    "You're two minutes late. Today you went…": "Llegáis dos minutos tarde. Hoy habéis ido…", // 4 · d2lisa · lisa
    "Nice to meet you. What's nice about it? Meeting you. Open up, you left your mug.": "Encantado. ¿De qué? De conocerte. Abre, que te has dejado la taza.", // 4 · d2lisa · kai
    "But I've got it here.": "Pero si la tengo aquí.", // 4 · d2lisa · lisa
    "She puts hers down next to the other one. They have the same chip.": "Pone la suya al lado de la otra. Tienen la misma mella.", // 4 · d2lisa · note
    "There are two mugs. And one.": "Hay dos tazas. Y una.", // 4 · d2lisa · fourteen
    "It was in here when it struck twelve, and out there they needed eleven. So another one was put there.": "Se quedó aquí dentro cuando dieron las doce, y ahí fuera hicieron falta once. Así que han puesto otra.", // 4 · d2lisa · juno
    "Who put it there?": "¿Quién la ha puesto?", // 4 · d2lisa · kai
    "The one that tidies up. It comes by every night, and by morning everything's the way it was. It doesn't go into your ship. It must be the box.": "El que recoge. Pasa todas las noches y lo deja todo como estaba por la mañana. En vuestra nave no entra. Será por la caja.", // 4 · d2lisa · lisa
    "So, if at twelve you're in here…": "Entonces, si a las doce estás tú aquí dentro…", // 4 · d2lisa · kai
    "Tomorrow there'll be another me out there.": "Mañana habrá otra yo ahí fuera.", // 4 · d2lisa · lisa
    "So we can get you out. All of you.": "O sea, que se os puede sacar. A todos.", // 4 · d2lisa · kai
    "Get us out, yes. What you can't do is make us stop being there.": "Sacarnos, sí. Lo que no se puede es que dejemos de estar.", // 4 · d2lisa · lisa
    "That's why we put it on the beacon. If you rescue us twice, there are two of us.": "Por eso lo pusimos en la baliza. Si nos rescatan dos veces, somos dos.", // 4 · d2lisa · lisa
    "The captain says he'd rather have a bad Tuesday that he knows. The cook says one of him is plenty.": "El capitán dice que prefiere un martes malo que conoce. El cocinero dice que con uno como él ya hay de sobra.", // 4 · d2lisa · lisa
    "Me, I never say yes. Because if I say yes, I'm not here anymore to remember it. So maybe I say it a lot.": "Yo es que nunca digo que sí, porque si digo que sí ya no estoy aquí para acordarme. Así que a lo mejor lo digo mucho.", // 4 · d2lisa · lisa
    "A quiet while. {OTHER} is in the galley, with {me:her|his} back turned.": "Un rato tranquilo. {OTHER} está en la cocina, de espaldas.", // 4 · unsaid · note
    "What were you going to tell me last night?": "¿Qué ibas a decirme anoche?", // 4 · unsaid · answer
    "That I was hungry.": "Que tenía hambre.", // 4 · unsaid · kai
    "He isn't hungry.": "No tiene hambre.", // 4 · unsaid · note
    "You were going to tell me something last night.": "Anoche ibas a contarme algo.", // 4 · unsaid · answer
    "That a filter needs changing.": "Que habría que cambiar un filtro.", // 4 · unsaid · juno
    "No filter needs changing.": "No hay que cambiar ningún filtro.", // 4 · unsaid · note
    "Do you want some coffee?": "¿Quieres café?", // 4 · unsaid · answer
    "Yeah.": "Sí.", // 4 · unsaid · kai
    "Thanks.": "Gracias.", // 4 · unsaid · kai
    "He has never said thanks for a coffee in his life.": "No ha dado las gracias por un café en su vida.", // 4 · unsaid · note
    "Shall I make coffee?": "¿Hago café?", // 4 · unsaid · answer
    "Two sugars.": "Con dos de azúcar.", // 4 · unsaid · juno
    "She takes it without sugar.": "Lo toma sin azúcar.", // 4 · unsaid · note
    "They both stand there looking at the coffee maker, which makes a lot of noise.": "Se quedan los dos mirando la cafetera, que hace mucho ruido.", // 4 · unsaid · note
    "Look, look. Here it comes. And twenty-six…": "Mira, mira. Que viene ahora. Y veintiséis…", // 4 · d2noon · kai
    "14:27. The visor comes on by itself.": "14:27. El visor se enciende solo.", // 4 · d2noon · note
    "To whom? What did I say?": "¿A quién? ¿Qué he dicho?", // 4 · d2noon · answer
    "You remember yesterday too?": "¿Tú también te acuerdas de ayer?", // 4 · d2noon · answer
    "I know you two.": "Yo a vosotros sí.", // 4 · d2noon · devourer
    "Who was that?": "¿Quién era ese?", // 4 · d2noon · lisa
    "You don't know him?": "¿No lo conoces?", // 4 · d2noon · juno
    "No, and that means he wasn't here yesterday.": "No, y eso es que ayer no estaba.", // 4 · d2noon · lisa
    "By the time anybody remembers to look at the clock, it is 14:31. They have missed it.": "Cuando se acuerdan de mirar el reloj, son las 14:31. Se lo han perdido.", // 4 · d2noon · note
    "She says it along with {ME}, at the same time, word for word. Then she shrugs.": "Lo dice a la vez que {ME}, palabra por palabra. Luego se encoge de hombros.", // 4 · d2paid · note
    "Sorry. I know that one.": "Perdona. Es que me la sé.", // 4 · d2paid · lisa
    "You never gave me that one before.": "Esa no me la habíais dado nunca.", // 4 · d2paid · lisa
    "She stays there a moment with her mouth open.": "Se queda un momento con la boca abierta.", // 4 · d2paid · note
    "There is a page eleven.": "Hay página once.", // 4 · d2page · fourteen
    "But I already…": "Pero si ya la había…", // 4 · d2page · tikka
    "You already what?": "¿Ya la habías qué?", // 4 · d2page · juno
    "…Eleven. I mean, there are eleven kinds of rust.": "…Once. Digo que hay once clases de óxido.", // 4 · d2page · tikka
    "\"Log of the Prosperity, day 1. Page eleven. Half a freighter, adrift, heading for the big light. That cut was not made by a saw. No answer.\"": "«Diario del Prosperity, día 1. Página once. Media nave de carga, a la deriva, en dirección a la luz grande. El corte no es de sierra. No contestan.»", // 4 · d2page · fourteen
    "It says nothing else.": "No pone nada más.", // 4 · d2page · tikka
    "{J} looks at Tikka. Hask looks where the page points.": "{J} mira a Tikka. Hask mira hacia donde señala la página.", // 4 · d2page · note
    "It is close. I can smell the paint.": "Está cerca. Huelo la pintura.", // 4 · d2page · hask
    "That's three hours out, Hask. And that thing's behind us.": "Son tres horas de ida, Hask. Y viene eso detrás.", // 4 · d2page · juno
    "I know it is a hundred and three. I want to tell them myself.": "Ya sé que son ciento tres. Quiero decírselo yo.", // 4 · d2page · hask
    "They had to be home on Tuesday.": "El martes tenían que estar en casa.", // 4 · d2page · hask
    "Today is Tuesday.": "Hoy es martes.", // 4 · d2page · hask
    "I don't mind them being late. As long as they get there.": "Que lleguen tarde me da igual. Que lleguen.", // 4 · d2page · hask
    "How was yesterday?": "¿Qué tal ayer?", // 4 · d2page · kai
    "I flew in a straight line for two hours. Then I noticed I didn't know what I was going to say to her.": "Fui en línea recta dos horas. Luego me di cuenta de que no sabía qué le iba a decir.", // 4 · d2page · ivo
    "You took the shuttle.": "Te llevaste la lanzadera.", // 4 · d2page · juno
    "Since it didn't count…": "Como no contaba…", // 4 · d2page · ivo
    "It counted.": "Contaba.", // 4 · d2page · juno
    "Right.": "Ya.", // 4 · d2page · ivo
    "Will you take me?": "¿Me lleváis?", // 4 · d2page · ivo
    "She jumped right behind me. I told her it was… I told her it could be done.": "Saltó detrás de mí. Le dije que estaba… Le dije que se podía.", // 4 · d2page · ivo
    "Let's go. How could we not go? Look at his face.": "Vamos. ¿Cómo no vamos a ir? Mírale la cara.", // 4 · d2page · kai
    "If we go, it gets sooner to wherever the next ones are. And we haven't seen their faces, but they've got them.": "Si vamos, eso llega antes a donde estén los siguientes. Y a esos no les hemos visto la cara, pero la tienen.", // 4 · d2page · juno
    "Half a freighter, whole and clean. A table, seven chairs, and seven capsules that are not there: the bolts are in a little bag, tidily. On the table there is a piece of paper.": "Media nave de carga, entera y limpia. Una mesa, siete sillas y siete cápsulas que ya no están: los tornillos están en una bolsita, bien puestos. En la mesa hay un papel.", // 4 · went · note
    "A buoy, and a place where there was a ship. On the buoy there is a piece of paper.": "Una boya, y un sitio donde hubo una nave. En la boya hay un papel.", // 4 · went · note
    "I'M FOLLOWING YOU. I'M FOLLOWING YOU. LAST ONE THROUGH PAYS.": "TE SIGO. TE SIGO. EL ÚLTIMO EN CRUZAR, PAGA.", // 4 · went · buoy
    "\"Received: half a freighter, in fair condition. Seven guests, in very good condition. To be returned against this receipt. Kindly do not lose it. C.\"": "«He recibido: media nave de carga, en regular estado. Siete huéspedes, en muy bueno. Se devolverán contra este recibo. Se ruega no perderlo. C.»", // 4 · went · fourteen
    "\"Received: one racing ship, in fair condition. One guest, in very good condition. To be returned against this receipt. Kindly do not lose it. C.\"": "«He recibido: una nave de carreras, en regular estado. Un huésped, en muy bueno. Se devolverán contra este recibo. Se ruega no perderlo. C.»", // 4 · went · fourteen
    "He left a *receipt*?": "¿Ha dejado *recibo*?", // 4 · went · kai
    "He took seven people and he left a receipt.": "Se ha llevado a siete personas y ha dejado recibo.", // 4 · went · juno
    "Hask smells the paper.": "Hask huele el papel.", // 4 · went · note
    "They are alive.": "Están vivos.", // 4 · went · hask
    "You can smell that?": "¿Eso se huele?", // 4 · went · kai
    "You can read that. Nobody writes \"very good\" about a dead man.": "Eso se lee. Nadie escribe «en muy bueno» de un muerto.", // 4 · went · hask
    "He folds it in four and puts it away in the handkerchief. Tikka is looking at the cut. She does not touch it. She says nothing to anything.": "Lo dobla en cuatro y se lo guarda en el pañuelo. Tikka está mirando el corte. No lo toca. No le dice nada a nada.", // 4 · went · note
    "He took somebody and he left a receipt.": "Se ha llevado a alguien y ha dejado recibo.", // 4 · went · juno
    "Last one through pays.": "EL ÚLTIMO EN CRUZAR, PAGA.", // 4 · went · ivo
    "He reads the paper again.": "Lee el papel otra vez.", // 4 · went · note
    "Well, she paid.": "Pues pagó.", // 4 · went · ivo
    "He wipes his hands on the apron. They are clean.": "Se limpia las manos en el delantal. Están limpias.", // 4 · stayed · note
    "No, no, you're right. It was just for the ride.": "No, no, si tenéis razón. Era por dar una vuelta.", // 4 · stayed · ivo
    "The hold of the Prosperity. Lisa's box is bigger than theirs, and it beats slowly: short, long.": "La bodega del Prosperity. La caja de Lisa es más grande que la suya y late despacio: corto, largo.", // 4 · cousin · note
    "It thinks it's taking care of us.": "Cree que nos cuida.", // 4 · cousin · lisa
    "Who does?": "¿Quién?", // 4 · cousin · kai
    "That. It came on in the storm, with the ship breaking up. And it found a day when all eleven of us were alive and nothing was happening, and it said: this one.": "Eso. Se encendió en la tormenta, con la nave partiéndose. Y encontró un día en el que estábamos los once vivos y no pasaba nada, y dijo: este.", // 4 · cousin · lisa
    "It's a good Tuesday, if you look at it. Nothing breaks. Just the egg.": "Es un buen martes, si lo miras. No se rompe nada. Solo el huevo.", // 4 · cousin · lisa
    "You can hear yours coughing from outside. There's enough here for both. You plug it in and that's that, it takes two minutes.": "A la vuestra se le oye la tos desde fuera. Con esta tenéis para las dos. Se enchufa y ya está, son dos minutos.", // 4 · cousin · lisa
    "Eleven thirty-one. At thirty-three I start saying goodbye. You have time for one question. You always have time for one.": "Las once y treinta y uno. A y treinta y tres empiezo a despedirme. Os da tiempo a una pregunta. Siempre os da tiempo a una.", // 4 · cousin · lisa
    "How much power does it give?": "¿Cuánta fuerza da?", // 4 · cousin · answer
    "Will that get us there?": "¿Con eso llegamos?", // 4 · cousin · answer
    "What happens to you if we plug it in?": "¿Qué os pasa a vosotros si la enchufamos?", // 4 · cousin · answer
    "What about you? Are you left with nothing?": "¿Y vosotros? ¿Os quedáis sin nada?", // 4 · cousin · answer
    "Plenty. I don't know where you're going, but you always say it's far.": "De sobra. No sé adónde vais, pero siempre decís que está lejos.", // 4 · cousin · lisa
    "And they're giving it to us for free. How nice of them, huh?": "Y nos lo dan gratis. Qué majos, ¿no?", // 4 · cousin · kai
    "…I don't like it.": "…No me gusta.", // 4 · cousin · juno
    "You're not asking anything?": "¿No preguntáis nada?", // 4 · cousin · lisa
    "…Okay. Then I'll tell you.": "…Vale. Pues os lo digo.", // 4 · cousin · lisa
    "You don't ask that one much.": "Esa la preguntáis poco.", // 4 · cousin · lisa
    "Your box takes the time off you, right? Well, it has to go somewhere. It's carrying all of it inside, and that's why it coughs. If you plug it in, it lets go of it there.": "Vuestra caja os quita el tiempo de encima, ¿no? Pues a algún lado va. Lo lleva todo dentro, y por eso tose. Si la enchufáis, lo suelta ahí.", // 4 · cousin · lisa
    "How much is it carrying?": "¿Cuánto lleva?", // 4 · cousin · juno
    "One hundred and three years.": "Ciento tres años.", // 4 · cousin · fourteen
    "In Tuesdays.": "En martes.", // 4 · cousin · lisa
    "Thirty-seven thousand six hundred and twenty. Depending on the leap years.": "Treinta y siete mil seiscientos veinte. Según los bisiestos.", // 4 · cousin · fourteen
    "And would they notice?": "¿Y se darían cuenta?", // 4 · cousin · kai
    "At a quarter past seven. Every day.": "A las siete y cuarto. Todos los días.", // 4 · cousin · lisa
    "From outside you can't tell. Anybody who comes by next month will see a ship that's been lost for half a year.": "Desde fuera no se nota. Quien pase por aquí el mes que viene verá una nave que lleva medio año perdida.", // 4 · cousin · lisa
    "It's only on the inside.": "Es solo por dentro.", // 4 · cousin · lisa
    "There are nine of them, {J}. I've seen their mugs.": "Son nueve, {J}. Les he visto las tazas.", // 4 · cousin · kai
    "There are nine. And the ones asleep out there are thousands, and if the box goes out, none of them wakes up.": "Son nueve. Y los que duermen ahí fuera son miles, y si la caja se apaga no se despierta ninguno.", // 4 · cousin · juno
    "I'm not saying it because I like it.": "No lo digo porque me guste.", // 4 · cousin · juno
    "Okay.": "Vale.", // 4 · plugged · lisa
    "She goes to the galley.": "Va a la cocina.", // 4 · plugged · note
    "The water is running. She is washing the mugs.": "Se oye el agua. Está fregando las tazas.", // 4 · plugged · note
    "The lights were going short and long six times. Now they do not stop.": "Las luces hacían corto y largo seis veces. Ahora no paran.", // 4 · plugged · fourteen
    "No. They don't stop now.": "No. Ya no paran.", // 4 · plugged · lisa
    "What have we done?": "¿Qué hemos hecho?", // 4 · plugged · juno
    "Given them time. A hundred and three years, more or less.": "Darles tiempo. Ciento tres años, más o menos.", // 4 · plugged · lisa
    "Why didn't you tell us?": "¿Por qué no nos lo has dicho?", // 4 · plugged · kai
    "Other times I did.": "Otras veces os lo dije.", // 4 · plugged · lisa
    "And you did it just the same. Today I wanted to see if you'd ask.": "Y lo hicisteis igual. Hoy quería ver si preguntabais.", // 4 · plugged · lisa
    "No?": "¿No?", // 4 · unplugged · lisa
    "…So what do I do now with the two minutes?": "…¿Y qué hago yo ahora con los dos minutos?", // 4 · unplugged · lisa
    "Lisa has written something in her notebook, and she tears out the page.": "Lisa ha escrito algo en su cuaderno, y arranca la hoja.", // 4 · goodbye · note
    "I'm leaving it for the other one. She'll need it more. I know it by now.": "Se lo dejo a la otra. Le va a hacer más falta, que yo ya me lo sé.", // 4 · goodbye · lisa
    "And that page?": "¿Y esa página?", // 4 · goodbye · juno
    "It says that I left. I don't want her to find out like that.": "Pone que me he ido. No quiero que se entere así.", // 4 · goodbye · lisa
    "She won't remember?": "¿Ya no se repite?", // 4 · goodbye · kai
    "Not today. She'll get up, she'll see the notebook says a hundred and seventy-seven, and she'll write down a hundred and seventy-eight.": "De hoy, no. Se levantará, verá que en el cuaderno pone ciento setenta y siete, y apuntará ciento setenta y ocho.", // 4 · goodbye · lisa
    "Maybe that's why she never gets to a hundred and seventy-nine.": "A lo mejor por eso no llega nunca al ciento setenta y nueve.", // 4 · goodbye · lisa
    "Because somebody always leaves?": "¿Porque siempre se va alguien?", // 4 · goodbye · fourteen
    "Because it's always the one who knows that leaves.": "Porque siempre se va la que lo sabe.", // 4 · goodbye · lisa
    "Are you leaving her anything? The other one.": "¿Le dejas algo? A la otra.", // 4 · goodbye · kai
    "I left the mugs washed. All eleven.": "Le he dejado fregadas las tazas. Las once.", // 4 · goodbye · lisa
    "That's the one. It isn't bad. It's just missing one.": "Ese es. No es malo. Es que le falta una.", // 4 · before · lisa
    "Is that it? Did it break? Doesn't it repeat anymore?": "¿Ya está? ¿Se ha roto? ¿Ya no se repite?", // 4 · over · kai
    "No. Tomorrow it'll be there again. The first thing it tidies up is itself.": "No. Mañana estará ahí otra vez. Lo primero que recoge es a él.", // 4 · over · lisa
    "Then what was the point?": "Entonces, ¿de qué ha servido?", // 4 · over · juno
    "Today isn't going by.": "Hoy no pasa.", // 4 · over · lisa
    "00:00. Nobody breathes. 00:01.": "00:00. Nadie respira. 00:01.", // 4 · over · note
    "She looks at her hands. She looks at the table. The two mugs are still there.": "Se mira las manos. Mira la mesa. Las dos tazas siguen ahí.", // 4 · over · note
    "What time is it?": "¿Qué hora es?", // 4 · out · lisa
    "Okay. And after that?": "Vale. ¿Y luego?", // 4 · out · lisa
    "After that, too.": "Luego también.", // 4 · out · juno
    "What do you mean, too?": "¿Cómo que también?", // 4 · out · lisa
    "There is no day here. There is an hour. It is quite roomy.": "Aquí no hay día. Hay una hora. Es bastante amplia.", // 4 · out · fourteen
    "Lisa has taken out a new notebook. She has written \"Day\" and is still holding the pencil up.": "Lisa ha sacado un cuaderno nuevo. Ha escrito «Día» y se ha quedado con el lápiz en el aire.", // 4 · out · note
    "When does a hundred and seventy-nine start?": "¿Cuándo empieza el ciento setenta y nueve?", // 4 · out · lisa
    "I leave that one blank. It is very restful.": "Yo eso lo dejo en blanco. Se queda uno muy tranquilo.", // 4 · out · fourteen
    "Has anybody mentioned the years yet? Because other times I put my foot in it.": "¿Alguien ha dicho ya lo de los años? Es que otras veces meto la pata.", // 4 · out · lisa
    "They have.": "Lo han dicho.", // 4 · out · fourteen
    "Phew. Thank goodness.": "Uf. Menos mal.", // 4 · out · lisa
    "Hey, that thing about the hundred years, how are you all tak…": "Oye, lo de los cien años, ¿cómo lo lle…?", // 4 · out · lisa
    "{J} looks at her. {K} looks at her.": "{J} la mira. {K} la mira.", // 4 · out · note
    "…The hundred tears. In the seat covers. I was wondering how you were getting on with them.": "…Lo de los cien baños. Que cómo lleváis lo del agua caliente.", // 4 · out · lisa
    "Badly.": "Mal.", // 4 · out · kai
    "I thought so.": "Ya me parecía.", // 4 · out · lisa
    "It isn't the first time I've covered this up for you.": "No es la primera vez que os tapo esto.", // 4 · out · lisa
    "Sometimes it goes well.": "Hay veces que sale bien.", // 4 · out · lisa
    "She stops in front of the log, looks at the gap, looks at all of them, and closes it.": "Se para delante del diario, mira el hueco, los mira a todos y lo cierra.", // 4 · out · note
    "Okay. So you're the kind that keeps quiet.": "Vale. Que sois de los que callan.", // 4 · out · lisa
    "The galley is cold. The note is still there: \"There is bread.\"": "La cocina está fría. Sigue la nota: «Hay pan».", // 4 · table · note
    "What's for dinner?": "¿Qué hay de cenar?", // 4 · table · lisa
    "I don't know. It's been days since…": "No lo sé. Hace días que…", // 4 · table · kai
    "You don't know? *Nobody* knows?": "¿No lo sabéis? ¿No lo sabe *nadie*?", // 4 · table · lisa
    "It has not been decided.": "No está decidido.", // 4 · table · fourteen
    "It hasn't been decided!": "¡No está decidido!", // 4 · table · lisa
    "A door opens in the hall. Hask stays in the doorway.": "Se abre una puerta en el pasillo. Hask se queda en el marco.", // 4 · table · note
    "How long since you ate something different?": "¿Cuánto hace que no comes algo distinto?", // 4 · table · hask
    "A hundred and seventy-eight days.": "Ciento setenta y ocho días.", // 4 · table · lisa
    "He looks her up and down. He rolls up his sleeves.": "La mira de arriba abajo. Se remanga.", // 4 · table · note
    "Sit.": "Sentaos.", // 4 · table · hask
    "The door of a bunk opens.": "Se abre la puerta de una litera.", // 4 · table · note
    "Who's that happy? You can hear it from here. It's…": "¿Quién está así de contento? Se oye desde aquí. Es…", // 4 · table · caelis
    "It's all lukewarm.": "Está todo tibio.", // 4 · table · caelis
    "Sorry. It's just that I'd never seen this hallway before.": "Perdón. Es que nunca había visto este pasillo.", // 4 · table · lisa
    "Ivo is still in the shuttle, with the helmet on.": "Ivo sigue en la lanzadera, con el casco puesto.", // 4 · table · note
    "Ten credits if you know what I'm going to do now.": "Te doy diez créditos si sabes qué voy a hacer ahora.", // 4 · table · lisa
    "…What are you going to do?": "…¿Qué vas a hacer?", // 4 · table · ivo
    "How should I know! How should I know!": "¡Yo qué sé! ¡Yo qué sé!", // 4 · table · lisa
    "He takes the helmet off to see her better.": "Se quita el casco para verla mejor.", // 4 · table · note
    "There are two mugs on the table, both the same. {K} is telling a story with both hands. Without looking, Lisa moves one of them a hand to the right.": "En la mesa hay dos tazas iguales. {K} está contando algo con las dos manos. Lisa, sin mirar, corre una de las tazas un palmo a la derecha.", // 4 · table · note
    "And {J}, who has never broken a plate in her life, gets up for the salt and knocks over the other one.": "Y {J}, que no ha roto un plato en su vida, se levanta a por la sal y tira la otra.", // 4 · table · note
    "Sorry. I didn't… Sorry.": "Perdón. No la he… Perdón.", // 4 · table · juno
    "Lisa has crouched down. She is looking at the pieces from very close, without touching them.": "Lisa se ha agachado. Está mirando los trozos muy de cerca, sin tocarlos.", // 4 · table · note
    "I didn't have that one.": "Esa no la tenía.", // 4 · table · lisa
    "I'll pay for it.": "Te la pago.", // 4 · table · juno
    "Is it still going to be broken tomorrow?": "¿Mañana va a seguir rota?", // 4 · table · lisa
    "Well… yeah. Sure.": "Pues… sí. Claro.", // 4 · table · kai
    "And the day after?": "¿Y pasado?", // 4 · table · lisa
    "Broken mugs stay broken. I have not read anything against it.": "Las tazas rotas se quedan rotas. No he leído nada en contra.", // 4 · table · fourteen
    "It starts quietly, and she can't stop. She has to sit down on the floor. By the end nobody knows quite what it is.": "Empieza bajito y no puede parar. Se tiene que sentar en el suelo. Al final ya no se sabe muy bien qué es.", // 4 · table · note
    "Hask puts a plate in front of her, on the floor, and gives her a fork.": "Hask le pone un plato delante, en el suelo, y le da un tenedor.", // 4 · table · note
    "{times}.": "{times}.", // 4 · back1 · lisa
    "What's that?": "¿Qué es eso?", // 4 · back1 · kai
    "Nothing. Next time, go right.": "Nada. A la próxima, por la derecha.", // 4 · back1 · lisa
    "At least here you die on a Tuesday too.": "Al menos aquí también se muere en martes.", // 4 · back2 · juno
    "I died before breakfast. I do not know whether it counts as a shift.": "He muerto antes del desayuno. No sé si cuenta como jornada.", // 4 · back3 · fourteen
    "It buckled me in again!": "¡Me ha abrochado otra vez!", // 4 · backpilot · ivo
    "I already told you this one tomorrow.": "Esta ya os la conté mañana.", // 4 · backrift · thread
    "Twenty past seven. Here comes the one that hit you. From above.": "Las siete y veinte. Ahora viene el que os da. Por arriba.", // 4 · hit · lisa
    "That rock's got your paint on it.": "Esa piedra lleva pintura vuestra.", // 4 · rock · lisa
    "Not here. Turn around. Trust me, not this way.": "Por aquí no. Dad la vuelta. Hacedme caso, por aquí no.", // 4 · fell · lisa
    "There was a room there?": "¿Ahí había un cuarto?", // 4 · room · lisa
    "I've been here half a year, and there was a room?": "¿Llevo medio año aquí y había un cuarto?", // 4 · room · lisa
    "Well, I've got nothing to tell you today. It feels so strange.": "Pues hoy no tengo nada que deciros. Se me hace rarísimo.", // 4 · clean · lisa
    "He follows you at {min} minutes.": "Os sigue a {min} minutos.", // 5 · bulb · contact
    "Say it again.": "Repítelo.", // 5 · bulb · juno
    "He follows you at…": "Os sigue a…", // 5 · bulb · contact
    "Stop. When I clap, say \"now.\"": "Para. Cuando dé una palmada, di «ya».", // 5 · bulb · juno
    "{J} claps, once.": "{J} da una palmada.", // 5 · bulb · note
    "Now.": "Ya.", // 5 · bulb · contact
    "There's no delay on this line.": "No hay retraso en esta línea.", // 5 · bulb · juno
    "And is that bad? Maybe it's a good line today.": "¿Y eso es malo? Será que hoy hay buena línea.", // 5 · bulb · kai
    "In the storm there was thunder. Only once. It was here, and at that very moment you turned your head.": "En la tormenta sonó un trueno. Uno solo. Sonó aquí, y en ese mismo momento giró la cabeza.", // 5 · bulb · juno
    "Well, it was a very loud…": "Bueno, es que fue un trueno muy…", // 5 · bulb · kai
    "You're right next to us.": "Estás aquí al lado.", // 5 · bulb · juno
    "…That one was free as well.": "…Esa también era gratis.", // 5 · bulb · contact
    "How right next to us?": "¿Cómo de al lado?", // 5 · bulb · kai
    "You have a navigation light burned out. The one on the left.": "Lleváis fundida una luz de posición. La de la izquierda.", // 5 · bulb · contact
    "Since the dock.": "Desde el muelle.", // 5 · bulb · contact
    "And why didn't you say anything?": "¿Y por qué no has dicho nada?", // 5 · bulb · kai
    "Because you were going to ask how I knew.": "Porque ibais a preguntar cómo lo sé.", // 5 · bulb · contact
    "You have a ship. All this time, you've had a ship. You could have picked us up.": "Tienes una nave. Llevas todo este tiempo con una nave. Nos podías haber recogido.", // 5 · bulb · juno
    "So why didn't you?": "¿Y por qué no lo hiciste?", // 5 · bulb · juno
    "That one costs.": "Esa cuesta.", // 5 · bulb · contact
    "How much?": "¿A cuánto?", // 5 · bulb · kai
    "I do not know. I have never had it for sale.": "No lo sé. No la he tenido nunca a la venta.", // 5 · bulb · contact
    "And when we hang up? Do you hear us when we hang up?": "¿Y cuando colgamos? ¿Nos oyes también cuando colgamos?", // 5 · bulb · juno
    "I hear you.": "Te oigo.", // 5 · bulb · contact
    "You shout a lot.": "Gritáis mucho.", // 5 · bulb · contact
    "{K} gets up, goes off down the corridor and comes back with a bulb. Nobody says anything while he changes it.": "{K} se levanta, se va por el pasillo y vuelve con una bombilla. Nadie dice nada mientras la cambia.", // 5 · bulb · note
    "WELCOME. SILENCE, PLEASE.": "BIENVENIDOS. SE RUEGA SILENCIO.", // 5 · archive · archive
    "They're the ones shooting at us!": "¡Nos están disparando ellos!", // 5 · archive · kai
    "NOISE MADE BY STAFF DOES NOT COUNT.": "EL RUIDO DEL PERSONAL NO COMPUTA.", // 5 · archive · archive
    "Everything that was known at 14:27 is here. In alphabetical order.": "Está todo lo que se sabía a las 14:27. Por orden alfabético.", // 5 · archive · fourteen
    "*Everything* everything?": "¿*Todo* todo?", // 5 · archive · juno
    "There is an entire shelf about how to fold a sheet.": "Hay un estante entero sobre cómo se dobla una sábana.", // 5 · archive · fourteen
    "So how do you fold it?": "¿Y cómo se dobla?", // 5 · archive · kai
    "They do not agree.": "No se ponen de acuerdo.", // 5 · archive · fourteen
    "IDENTIFY YOURSELVES FOR YOUR CARD.": "IDENTIFÍQUENSE PARA SU FICHA.", // 5 · cards · archive
    "Marrow. {K} Marrow.": "Marrow. {K} Marrow.", // 5 · cards · kai
    "ALREADY EXISTS. LOAN OVERDUE.": "YA EXISTE. PRÉSTAMO PENDIENTE.", // 5 · cards · archive
    "Overdue on what?": "¿Pendiente de qué?", // 5 · cards · kai
    "\"HOW TO DRAW BOATS.\" ILLUSTRATED. AGES SIX TO NINE.": "«CÓMO DIBUJAR BARCOS». ILUSTRADO. DE SEIS A NUEVE AÑOS.", // 5 · cards · archive
    "You never gave it back?": "¿No lo devolviste?", // 5 · cards · juno
    "It was missing a page.": "Me faltaba una página.", // 5 · cards · kai
    "ONE CREDIT FOR EACH DAY LATE.": "UN CRÉDITO POR DÍA DE RETRASO.", // 5 · cards · archive
    "Twenty years, and then a hundred and three. Forty-four thousand nine hundred and twenty-five.": "Veinte años, y luego ciento tres. Cuarenta y cuatro mil novecientos veinticinco.", // 5 · cards · fourteen
    "UNTIL THEN YOU MAY NOT TAKE OUT ANOTHER.": "ENTRE TANTO NO PODRÁ SACAR OTRO.", // 5 · cards · archive
    "He took it out for me. They wouldn't lend him any more. He had three he hadn't given back.": "Me lo sacó él. A él ya no le dejaban más. Tenía tres sin devolver.", // 5 · cards · kai
    "{J} has stopped laughing.": "{J} ha dejado de reírse.", // 5 · cards · note
    "MARROW, {J}. ALREADY EXISTS. NO LOANS. THREE COMPLAINTS.": "MARROW, {J}. YA EXISTE. SIN PRÉSTAMOS. TRES RECLAMACIONES.", // 5 · cards · archive
    "Three?": "¿Tres?", // 5 · cards · kai
    "There were typos.": "Había erratas.", // 5 · cards · juno
    "And me?": "¿Y yo?", // 5 · cards · fourteen
    "RESCUE UNIT. SEE \"OFFICE SUPPLIES.\"": "UNIDAD DE RESCATE. VÉASE «MATERIAL DE OFICINA».", // 5 · cards · archive
    "Fourteen says nothing. He looks toward the shelf with the O.": "Fourteen no dice nada. Mira hacia el estante de la M.", // 5 · cards · note
    "Open a card for him.": "Ábrale una ficha.", // 5 · cards · kai
    "NAME?": "¿NOMBRE?", // 5 · cards · archive
    "THAT IS A NUMBER.": "ESO ES UN NÚMERO.", // 5 · cards · archive
    "OPEN.": "ABIERTA.", // 5 · cards · archive
    "A little card comes out. Fourteen takes it with both hands.": "Sale una tarjetita. Fourteen la coge con las dos manos.", // 5 · cards · note
    "There are two asleep, at the same table. One has her finger on a line, so as not to lose her place. The other one has taken her lamp apart.": "Hay dos dormidas, en la misma mesa. Una tiene el dedo puesto en un renglón, para no perderse. La otra le ha desmontado la lámpara.", // 5 · foundA · fourteen
    "…and therefore it cannot have been in the spring.": "…Y por lo tanto no pudo ser en primavera.", // 5 · awakeA · vashti
    "She looks up.": "Levanta la vista.", // 5 · awakeA · note
    "Who has turned off my lamp?": "¿Quién ha apagado mi lámpara?", // 5 · awakeA · vashti
    "Nobody touch it. I'm using it.": "Nadie la toque. La estoy usando.", // 5 · awakeA · setsu
    "I was using it.": "La estaba usando yo.", // 5 · awakeA · vashti
    "You'd been on the same page for four years.": "Llevaba cuatro años en la misma página.", // 5 · awakeA · setsu
    "It's a difficult page.": "Es una página difícil.", // 5 · awakeA · vashti
    "Four *years*?": "¿Cuatro *años*?", // 5 · awakeA · kai
    "I got here in a hundred and one. She was already here. She didn't ask questions. Good company.": "Llegué en el ciento uno. Ella ya estaba. No hacía preguntas. Buena compañera.", // 5 · awakeA · setsu
    "I wake up, and I already have a review.": "Me despierto, y ya me han hecho una crítica.", // 5 · awakeA · vashti
    "Pilot. The one who checks things. Unit. Who put those staples in you?": "Piloto. La que revisa. Unidad. ¿Quién te ha puesto esas grapas?", // 5 · awakeA · setsu
    "I do not know.": "No lo sé.", // 5 · awakeA · fourteen
    "It's badly done.": "Está mal hecho.", // 5 · awakeA · setsu
    "She looks at them again.": "Las mira otra vez.", // 5 · awakeA · note
    "Very carefully. But badly.": "Con mucho cuidado. Pero mal.", // 5 · awakeA · setsu
    "She stops in front of the box.": "Se para delante de la caja.", // 5 · awakeA · note
    "Nobody touch it.": "Que nadie lo toque.", // 5 · awakeA · setsu
    "Nobody's touching it.": "No la toca nadie.", // 5 · awakeA · kai
    "Good. Me neither.": "Bien. Yo tampoco.", // 5 · awakeA · setsu
    "…I touched it.": "…La he tocado.", // 5 · awakeA · setsu
    "Linden sees the badge on Setsu's coat. She picks up her lantern and goes somewhere else. Setsu goes on looking at the floor where she was.": "Linden ve la insignia del abrigo de Setsu. Coge su farol y se va a otra parte. Setsu se queda mirando el suelo donde estaba.", // 5 · awakeA · note
    "Bram what else?": "¿Bram qué más?", // 5 · awakeA · vashti
    "Bram.": "Bram.", // 5 · awakeA · bram
    "It's just that I have a feeling I've read it.": "Es que me suena de haberlo leído.", // 5 · awakeA · vashti
    "It's a very common name, ma'am.": "Es un nombre muy corriente, señora.", // 5 · awakeA · bram
    "And in your time, how do you call somebody?": "Y en tu época, ¿cómo se llama a alguien?", // 5 · seat · kai
    "You don't. You go to the temple. There are two hundred of them, in the whole galaxy. One line in each temple. You queue.": "No se llama. Se va al templo. Hay doscientos, en toda la galaxia. Una línea por templo. Se hace cola.", // 5 · seat · setsu
    "Long?": "¿Mucha?", // 5 · seat · kai
    "Three days. You pay by the word. A month's wages a word.": "Tres días. Se paga por palabra. Un mes de sueldo la palabra.", // 5 · seat · setsu
    "A *word*?": "¿La *palabra*?", // 5 · seat · juno
    "People take words out. First the small ones. Then the name, because they already know who it is.": "La gente quita palabras. Primero los artículos. Luego el nombre, porque ya saben quién es.", // 5 · seat · setsu
    "The most sent message of the century is \"fine.\" It's published. The second one is \"fine?\"": "El mensaje más enviado del siglo es «bien». Está publicado. El segundo es «¿bien?»", // 5 · seat · vashti
    "There's a bench in the hall. People used to sleep on it, so as not to lose their place, and it looked bad. They ordered a new one from me.": "En la sala hay un banco. La gente dormía en él, para no perder el sitio, y quedaba mal. Me encargaron uno nuevo.", // 5 · seat · setsu
    "You made it?": "¿Lo hiciste tú?", // 5 · seat · kai
    "Eleven degrees. Forward. You don't fall off. But you don't fall asleep.": "Once grados. Hacia delante. No te caes. Pero no te duermes.", // 5 · seat · setsu
    "Why eleven?": "¿Por qué once?", // 5 · seat · juno
    "Because at ten the old women fell asleep.": "Porque con diez se dormían las viejas.", // 5 · seat · setsu
    "And how do you know that?": "¿Y eso cómo lo sabes?", // 5 · seat · kai
    "At ten *I* fell asleep. I tried it for three nights.": "Con diez me dormí *yo*. Lo probé tres noches.", // 5 · seat · setsu
    "She looks at her hands. They are covered in cuts.": "Se mira las manos. Las tiene llenas de cortes.", // 5 · seat · note
    "It won a prize.": "Ganó un premio.", // 5 · seat · setsu
    "Everything that was written down about that minute is here. Some stations say that the network burned. Others, that it was turned off in order, the way one closes a shop. For thirty years I have been saying that it is cycles.": "Aquí está todo lo que quedó apuntado de aquel minuto. Unas estaciones dicen que la red ardió. Otras, que se apagó en orden, como quien cierra una tienda. Llevo treinta años diciendo que son ciclos.", // 5 · record · vashti
    "Cycles of what?": "¿Ciclos de qué?", // 5 · record · kai
    "Of everything. It happens every few thousand years, like the tides, and it is nobody's fault.": "De todo. Pasa cada tantos miles de años, como las mareas, y no tiene la culpa nadie.", // 5 · record · vashti
    "How convenient.": "Qué cómodo.", // 5 · record · setsu
    "It is rigorous.": "Es riguroso.", // 5 · record · vashti
    "It can be both.": "Puede ser las dos cosas.", // 5 · record · setsu
    "How is it written?": "¿Cómo está escrito?", // 5 · record · contact
    "Can't you see it? You're right next to us.": "¿No lo ves? Si estás aquí al lado.", // 5 · record · kai
    "I see that there is light. What light?": "Veo que hay luz. ¿Qué luz?", // 5 · record · contact
    "Amber.": "Ámbar.", // 5 · record · juno
    "Except the last line. The last one's red.": "Menos el último renglón. El último es rojo.", // 5 · record · juno
    "Amber is what the machines do by themselves. Red is what somebody signs by hand.": "El ámbar es lo que hacen las máquinas solas. El rojo es lo que firma alguien a mano.", // 5 · record · vashti
    "In my copy it is all the same.": "En mi copia es todo igual.", // 5 · record · contact
    "You have a copy?": "¿Tienes una copia?", // 5 · record · juno
    "I have had it for years. It is all the same.": "Desde hace años. Es todo igual.", // 5 · record · contact
    "Vashti has put on her glasses. She is following the line with her finger.": "Vashti se ha puesto las gafas y está siguiendo el renglón con el dedo.", // 5 · record · note
    "\"Fourteen twenty-six. Order for general shutdown. Authorized by…\"": "«Catorce veintiséis. Orden de apagado general. Autorizado por…»", // 5 · record · vashti
    "It doesn't match any post. It isn't anybody from the Network, or from Emergencies, or anybody with an office. It says \"the captain.\"": "No corresponde a ningún cargo. No es de la Red, ni de Emergencias, ni de nadie que tenga despacho. Pone «el capitán».", // 5 · record · vashti
    "What captain?": "¿Qué capitán?", // 5 · record · kai
    "There are forty thousand. Underneath there is a signature.": "Hay cuarenta mil. Debajo hay una firma.", // 5 · record · vashti
    "Whose?": "¿De quién?", // 5 · record · juno
    "Vashti moves closer. She looks at the line. She looks at the two of them. She closes the book.": "Vashti se acerca. Mira el renglón. Mira a los hermanos. Cierra el libro.", // 5 · record · note
    "Illegible.": "Ilegible.", // 5 · record · vashti
    "Illegible according to whom?": "¿Ilegible según quién?", // 5 · record · setsu
    "According to me. Source: myself.": "Según yo. Fuente: yo misma.", // 5 · record · vashti
    "The others have gone out. Fourteen is beside you, because he forgot to leave. In red, very small:": "Los demás han salido. Fourteen está al lado, porque se le ha olvidado irse. En rojo, muy pequeño:", // 5 · under · note
    "There is a boat drawn inside the box.": "Hay un barco dibujado dentro de la casilla.", // 5 · under · note
    "Marrow, with two Rs. The second one gone over again, so that it is quite clear that there are two.": "Marrow, con dos erres. La segunda, repasada, para que se vea bien que son dos.", // 5 · under · note
    "There is no signature. Only two words, in very square handwriting.": "No hay firma. Solo dos palabras, con una letra muy cuadrada.", // 5 · under · note
    "That handwriting is mine.": "Esa letra es mía.", // 5 · under · fourteen
    "SEE ALSO: THRESHOLD STATION. DOCK NINE. CARGO FORM. 14:02.": "VÉASE TAMBIÉN: ESTACIÓN THRESHOLD. MUELLE NUEVE. FORMULARIO DE CARGA. 14:02.", // 5 · under · archive
    "It slipped in with theirs.": "Se les ha colado.", // 5 · under · kai
    "Our piece of paper. It'd be on top of the desk. Everything went off at once, and when they tidied up it got mixed in with the rest.": "Nuestro papel. Estaría encima de la mesa. Se apagó todo de golpe, y al recoger se les juntó con lo otro.", // 5 · under · kai
    "It got misfiled.": "Se ha traspapelado.", // 5 · under · kai
    "…Of course. That happens.": "…Claro. Eso pasa.", // 5 · under · juno
    "I do not misfile.": "Yo no traspapelo.", // 5 · under · fourteen
    "Today you do, Fourteen.": "Hoy sí, Fourteen.", // 5 · under · kai
    "Somebody is going to ask whose signature it is. What do I say?": "Alguien va a preguntar de quién es esa firma. ¿Qué digo?", // 5 · under · fourteen
    "That it's {K}'s. I didn't put anything.": "Que es de {K}. Yo no puse nada.", // 5 · under · answer
    "That it's {J}'s. I didn't put anything.": "Que es de {J}. Yo no puse nada.", // 5 · under · answer
    "That I signed, because all my brother wanted was to blow the horn.": "Que firmé yo, porque mi hermano solo quería tocar la bocina.", // 5 · under · answer
    "That I signed, because my sister was going to take an hour to read it.": "Que firmé yo, porque mi hermana iba a tardar una hora en leerlo.", // 5 · under · answer
    "That my brother laughed, and that's why nobody put a name.": "Que mi hermano se rio, y por eso no puso su nombre nadie.", // 5 · under · answer
    "That my sister said that was nobody. Well, look.": "Que mi hermana dijo que ese no era nadie. Pues mira.", // 5 · under · answer
    "Say it's ours.": "Di que es nuestra.", // 5 · under · answer
    "Say it belongs to both of us.": "Di que es de los dos.", // 5 · under · answer
    "Both of you? It does not fit.": "¿Los dos? No cabe.", // 5 · under · fourteen
    "Then I will say that I am looking for it.": "Entonces diré que estoy buscándolo.", // 5 · under · fourteen
    "It is not a lie. I do not like it.": "No es mentira. No me gusta.", // 5 · under · fourteen
    "On shelf nine are the navigation charts. In the first year four thousand ships were lost looking for routes that are *there*. On shelf nine.": "En el estante nueve están las cartas de navegación. El primer año se perdieron cuatro mil naves buscando unas rutas que están *ahí*. En el estante nueve.", // 5 · index · vashti
    "Those charts will save thousands. I know it. I buried the ones who didn't have them. They took notes on everything.": "Esas cartas salvarán a miles. Lo sé. Enterré a los que no las tenían. Tomaban apuntes de todo.", // 5 · index · vashti
    "Burn it.": "Quemadlo.", // 5 · index · contact
    "That one I cannot sell you.": "Esa no puedo vendértela.", // 5 · index · contact
    "What else is in that index?": "¿Qué más hay en ese índice?", // 5 · index · setsu
    "Everything. Every place where somebody lives.": "Todo. Todos los sitios donde vive alguien.", // 5 · index · vashti
    "There are forty-one that asked not to be in it.": "Hay cuarenta y uno que pidieron no salir.", // 5 · index · vashti
    "Well, then they won't be.": "Bueno, pues no saldrán.", // 5 · index · kai
    "They're on a separate list. The one of those who don't want to be on the list.": "Están en una lista aparte. La de los que no quieren salir en la lista.", // 5 · index · vashti
    "…It gives the address.": "…Viene la dirección.", // 5 · index · vashti
    "Those people asked to be left in peace. It was the only thing they asked for.": "Esa gente pidió que la dejaran en paz. Era lo único que pedían.", // 5 · index · kai
    "Four thousand ships, {K}. At six people a ship. And that's just the *first* year.": "Cuatro mil naves, {K}. A seis personas por nave. Y eso solo el *primer* año.", // 5 · index · juno
    "SILENCE, PL… SILENCE, PL…": "SE RUEGA… SE RUEGA…", // 5 · burned · archive
    "I saved the A.": "He salvado la A.", // 5 · burned · vashti
    "All of it?": "¿Entera?", // 5 · burned · kai
    "Up to \"abacus.\"": "Hasta «abeja».", // 5 · burned · vashti
    "How much does that one cost?": "¿Esa cuánto cuesta?", // 5 · burned · kai
    "I do not know. I had never said it.": "No lo sé. No la había dicho nunca.", // 5 · burned · contact
    "Thank you. You won't regret it.": "Gracias. No se arrepentirán.", // 5 · whole · vashti
    "Understood.": "Entendido.", // 5 · whole · contact
    "Something large has turned on. It is what winds the clocks here.": "Se ha encendido algo grande. Es lo que da cuerda a los relojes de aquí.", // 5 · beforeA · fourteen
    "It has been running since before there were hours. Please don't touch it. It's heritage.": "Lleva en marcha desde antes de que hubiera horas. No lo toquen, por favor. Es patrimonio.", // 5 · beforeA · vashti
    "Nobody's going to…": "Nadie lo…", // 5 · beforeA · setsu
    "Touch it.": "Tóquenlo.", // 5 · beforeA · setsu
    "IT IS FOURTEEN TWENTY-SEVEN. THE LIBRARY IS ABOUT TO CLOSE.": "SON LAS CATORCE VEINTISIETE. EL CENTRO VA A CERRAR.", // 5 · afterA · archive
    "Close until when?": "¿Cerrar hasta cuándo?", // 5 · afterA · kai
    "SILENCE, PLEASE.": "SE RUEGA SILENCIO.", // 5 · afterA · archive
    "It says to close it.": "Pone que cerremos.", // 5 · gate · kai
    "Then close it.": "Pues cierra.", // 5 · gate · juno
    "There are some marks on the door.": "Hay unas marcas en la puerta.", // 5 · gate · fourteen
    "What of?": "¿De qué?", // 5 · gate · juno
    "Knuckles.": "De nudillos.", // 5 · gate · fourteen
    "On the outside.": "Por fuera.", // 5 · gate · fourteen
    "You come in late and you come in crooked. Close.": "Entráis tarde y entráis torcidos. Cerrad.", // 5 · gate · sorrel
    "It's closed already, ma'am.": "Ya está cerrada, señora.", // 5 · gate · kai
    "Close it properly. Noise gets in.": "Cerrad bien. Entra ruido.", // 5 · gate · sorrel
    "What noise?": "¿Qué ruido?", // 5 · gate · kai
    "There are two capsules. The first one has told me it is sorry. I have not opened it yet.": "Hay dos cápsulas. La primera me ha pedido perdón. Todavía no la he abierto.", // 5 · foundB · fourteen
    "For the foot.": "Por lo del pie.", // 5 · awakeB · eventide
    "Ow!": "¡Au!", // 5 · awakeB · kai
    "How did you know?": "¿Cómo lo sabías?", // 5 · awakeB · juno
    "I didn't. It was the most likely one.": "No lo sabía. Era lo más probable.", // 5 · awakeB · eventide
    "It's nearly always the foot.": "Casi siempre es el pie.", // 5 · awakeB · eventide
    "On what day?": "¿De qué día?", // 5 · awakeB · imani
    "What you're telling me is that I'm late.": "Lo que me estáis diciendo es que llego tarde.", // 5 · awakeB · imani
    "Where for?": "¿Adónde?", // 5 · awakeB · juno
    "A place that I can't mention, to deliver a piece of paper that says that they are protected.": "A un sitio que no puedo decir, a llevar un papel que dice que están protegidos.", // 5 · awakeB · imani
    "And does that work?": "¿Y eso funciona?", // 5 · awakeB · kai
    "It's a wonderful piece of paper. It's in triplicate: one copy for them, another for us, and another for whoever is going to hurt them.": "Es un papel estupendo. Va por triplicado: una copia para ellos, otra para nosotros y otra para quien vaya a hacerles daño.", // 5 · awakeB · imani
    "She looks at the folder.": "Mira la carpeta.", // 5 · awakeB · note
    "The third one has to be delivered by hand. You need an appointment for that.": "La tercera hay que entregarla en mano. Para eso hay que pedir cita.", // 5 · awakeB · imani
    "Eventide sits down in the galley, through the table. He tells the table he is sorry.": "Eventide se sienta en la cocina, atravesando la mesa. Le pide perdón a la mesa.", // 5 · awakeB · note
    "I haven't asked you anything yet.": "Todavía no te he preguntado nada.", // 5 · awakeB · kai
    "Whether I want coffee.": "Que si quiero café.", // 5 · awakeB · eventide
    "…Do you want coffee?": "…¿Quieres café?", // 5 · awakeB · kai
    "Delighted. Odile.": "Encantada. Odile.", // 5 · awakeB · odile
    "I know. You and I have a fight next month.": "Ya lo sé. Tú y yo nos peleamos el mes que viene.", // 5 · awakeB · eventide
    "House Joric, at your service.": "Casa Joric, a su servicio.", // 5 · awakeB · bram
    "We've already met, in a way. I write asking for help, and you people answer.": "Ya nos conocemos, en cierto modo. Yo escribo pidiendo ayuda, y vosotros contestáis.", // 5 · awakeB · imani
    "And how do we answer?": "¿Y qué tal contestamos?", // 5 · awakeB · bram
    "In very clear handwriting.": "Con una letra muy clara.", // 5 · awakeB · imani
    "He sees Imani, and stops. Imani has seen him. One second. Then she looks down at the floor.": "Ve a Imani, y se calla. Imani lo ha visto a él. Un segundo. Luego baja la vista al suelo.", // 5 · form · note
    "Do you two know each other?": "¿Os conocéis?", // 5 · form · kai
    "I can't answer that.": "A eso no puedo contestar.", // 5 · form · imani
    "Is that a yes?": "¿Eso es que sí?", // 5 · form · kai
    "That's an \"I can't answer that.\"": "Eso es que no puedo contestar.", // 5 · form · imani
    "Who's stopping you?": "¿Quién te lo impide?", // 5 · form · juno
    "Me. There's a form. You sign it before you know what it is that you won't be able to say.": "Yo. Hay un formulario. Se firma antes de saber qué es lo que no se va a poder decir.", // 5 · form · imani
    "I do not have that one.": "Ese no lo tengo.", // 5 · form · fourteen
    "Of course you don't. I can't tell you it exists.": "Claro que no. No puedo decirte que existe.", // 5 · form · imani
    "…He follows you at {min} minutes.": "…Os sigue a {min} minutos.", // 5 · form · contact
    "You sow five where one fits.": "Se siembran cinco donde cabe uno.", // 5 · five · sorrel
    "What about the other four?": "¿Y los otros cuatro?", // 5 · five · kai
    "You pull them up.": "Se arrancan.", // 5 · five · sorrel
    "Which ones?": "¿Cuáles?", // 5 · five · kai
    "Whichever four it takes for one to be left.": "Los cuatro que hagan falta para que quede uno.", // 5 · five · sorrel
    "That's not an answer.": "Eso no es una respuesta.", // 5 · five · kai
    "With all five, there is earth for three weeks. With one, there is a tree. A tree gives shade to a thousand. You always ask about the four. Nobody asks about the thousand.": "Con los cinco, hay tierra para tres semanas. Con uno, hay un árbol. Un árbol da sombra a mil. Siempre preguntáis por los cuatro. Por los mil no pregunta nadie.", // 5 · five · sorrel
    "And if more earth is brought?": "¿Y si se trae más tierra?", // 5 · five · fourteen
    "…It does not get there in time.": "…No llega a tiempo.", // 5 · five · sorrel
    "There's something following us. Do you know what it is?": "Algo nos sigue. ¿Sabe lo que es?", // 5 · five · juno
    "How many times a day do you people talk?": "¿Cuántas veces al día habláis, los vuestros?", // 5 · five · sorrel
    "On the network? Forty billion calls.": "¿En la red? Cuarenta mil millones de llamadas.", // 5 · five · juno
    "And what do you say?": "¿Y qué decís?", // 5 · five · sorrel
    "Well… to get bread. That you'll be late. How are you doing.": "Pues… que compres pan. Que llegas tarde. Que qué tal.", // 5 · five · kai
    "From near, it is a woman asking for bread. From far, it is a scream. The one who hears it does not tell them apart. It is hungry, and it comes.": "De cerca es una mujer que pide pan. De lejos es un grito. El que lo oye no distingue. Tiene hambre, y viene.", // 5 · five · sorrel
    "Before you there are others. They talk the same way. They sing, as well. It comes, and they close the door from the inside. They all go quiet at once. It goes by.": "Antes que vosotros hay otros. Hablan igual. Cantan, además. Él viene, y ellos cierran la puerta desde dentro. Se callan todos a la vez. Pasa de largo.", // 5 · five · sorrel
    "All of them? Was there time for everybody to get in?": "¿Todos? ¿Dio tiempo a que entraran todos?", // 5 · five · kai
    "The ones inside go on.": "Los de dentro siguen.", // 5 · five · sorrel
    "And the ones outside?": "¿Y los que están fuera?", // 5 · five · kai
    "They stay outside.": "Quedan fuera.", // 5 · five · sorrel
    "How long ago was that?": "¿Cuánto hace de eso?", // 5 · five · juno
    "They are still knocking.": "Todavía llaman.", // 5 · five · sorrel
    "The network. It didn't break. They closed it.": "La red. No se rompió. La cerraron.", // 5 · five · juno
    "Somebody closes. They do well.": "Alguien cierra. Hace bien.", // 5 · five · sorrel
    "Who?": "¿Quién?", // 5 · five · kai
    "The name does not matter to me. They have cold hands tonight. That I know.": "No me importa el nombre. Tiene las manos frías esta noche. Eso lo sé.", // 5 · five · sorrel
    "Good afternoon. Do you mind if I look? It's been a long time since I saw a garden of ours.": "Buenas tardes. ¿Le importa que mire? Hace mucho que no veo un huerto de los nuestros.", // 5 · five · linden
    "Those seeds are not from here.": "Esas semillas no son de aquí.", // 5 · five · sorrel
    "My teacher gave them to me. And hers gave them to her. The first one, they say, picked them off a fence. On the outside.": "Me las dio mi maestra. Y a ella, la suya. La primera, dicen, las recogió de una valla. Por el lado de fuera.", // 5 · five · linden
    "Sorrel says nothing. One of the two buds trembles. It does not open.": "Sorrel no dice nada. Uno de los dos capullos tiembla. No se abre.", // 5 · five · note
    "Are you all right?": "¿Se encuentra bien?", // 5 · five · linden
    "Close it on your way out.": "Cuando lleguéis, cerradla.", // 5 · five · sorrel
    "You reach a door. Not yet. When you do, close it. Promise me, and I open the way there.": "Llegáis a una puerta. Todavía no. Cuando lleguéis, cerradla. Prometedlo, y os abro el camino hasta allí.", // 5 · promise · sorrel
    "Close it with who inside?": "¿Cerrarla con quién dentro?", // 5 · promise · kai
    "With whoever is there.": "Con quien esté.", // 5 · promise · sorrel
    "Don't promise anything about a door we haven't seen.": "No prometas nada de una puerta que no hemos visto.", // 5 · promise · kai
    "She's the only one who's seen this happen. Maybe we should listen to her.": "Es la única que ha visto cómo pasa esto. A lo mejor habría que hacerle caso.", // 5 · promise · juno
    "I promise.": "Lo prometo.", // 5 · promise · answer
    "Okay. We'll close it.": "Vale. La cerramos.", // 5 · promise · answer
    "I'm not closing the door on anybody.": "No le voy a cerrar la puerta a nadie.", // 5 · promise · answer
    "Ma'am, me and doors, I open them.": "Señora, yo las puertas las abro.", // 5 · promise · answer
    "Then you stay outside.": "Entonces os quedáis fuera.", // 5 · promise · sorrel
    "The noise is learning.": "El ruido aprende.", // 5 · promise · sorrel
    "Look at that. She's given us a plant. On the left wing.": "Mira qué detalle. Nos ha regalado una planta.", // 5 · twig · kai
    "It is facing inward.": "Está mirando hacia dentro.", // 5 · twig · fourteen
    "The four.": "Los cuatro.", // 5 · beforeB · sorrel
    "What four?": "¿Qué cuatro?", // 5 · beforeB · kai
    "The ones you pull up.": "Los que se arrancan.", // 5 · beforeB · kai
    "They are thrown there. Not all of them die.": "Se tiran ahí. No se mueren todos.", // 5 · beforeB · sorrel
    "It comes up again.": "Vuelve a salir.", // 5 · afterB · sorrel
    "Well, of course it does. It only wanted a place.": "Pues claro que ha agarrado. Si solo quería un sitio.", // 5 · afterB · kai
    "What she said is that she's sorry.": "Lo que ha dicho es que lo siente.", // 5 · afterB · imani
    "She didn't say that.": "No ha dicho eso.", // 5 · afterB · kai
    "That's why she hung up.": "Por eso ha colgado.", // 5 · afterB · imani
    "So when do you sleep?": "¿Y tú cuándo duermes?", // 5 · waiting · juno
    "When you sleep. In pieces.": "Cuando dormís vosotros. A trozos.", // 5 · waiting · contact
    "And what do you have for dinner?": "¿Y qué cenas?", // 5 · waiting · kai
    "What the cook sends me. I send him the invoice. He does not understand it and he sends me more.": "Lo que me manda el cocinero. Le mando la factura. No la entiende y me manda más.", // 5 · waiting · contact
    "I eat alone.": "Ceno solo.", // 5 · waiting · contact
    "Is anybody waiting for you?": "¿Te espera alguien?", // 5 · waiting · juno
    "That one is expensive.": "Esa es cara.", // 5 · waiting · contact
    "His ears have dropped. Not back, the way they go when he is afraid. They have folded down, slowly, first one and then the other, without his doing anything.": "Se le han caído las orejas. No hacia atrás, como cuando tiene miedo. Se le han doblado hacia abajo, despacio, primero una y luego la otra, sin que él haga nada.", // 5 · waiting · note
    "{K} opens his mouth to say something funny. He stays with it open. He closes it.": "{K} abre la boca para decir algo gracioso. Se queda con la boca abierta. La cierra.", // 5 · waiting · note
    "Costumes don't do that.": "Los disfraces no hacen eso.", // 5 · waiting · juno
    "They don't.": "No lo hacen.", // 5 · waiting · kai
    "Do I write it down?": "¿Lo apunto?", // 5 · waiting · fourteen
    "He is still there, with his head down. He owes you a question, and he knows which one it is.": "Sigue ahí, con la cabeza baja. Os debe una pregunta, y sabe cuál es.", // 5 · waiting · note
    "What are you?": "¿Qué eres?", // 5 · waiting · answer
    "Who are you? Really.": "¿Quién eres? De verdad.", // 5 · waiting · answer
    "I have a question about you. I've decided not to ask it.": "Tengo una pregunta sobre ti. He decidido no hacerla.", // 5 · waiting · answer
    "Hey. That costume really suits you.": "Oye. Que el disfraz te queda muy bien.", // 5 · waiting · answer
    "Imani gets up from the table and leaves the galley before he answers.": "Imani se levanta de la mesa y sale de la cocina antes de que él conteste.", // 5 · waiting · note
    "My name is Kel. It is not a costume.": "Me llamo Kel. No es un disfraz.", // 5 · waiting · contact
    "…I know.": "…Ya lo sé.", // 5 · waiting · kai
    "We are not in your calendar. There are a hundred years to go before we are found.": "En vuestro calendario no salimos. Faltan cien años para que nos encuentren.", // 5 · waiting · contact
    "And if somebody finds you sooner?": "¿Y si alguien os encuentra antes?", // 5 · waiting · juno
    "They make a list.": "Hace una lista.", // 5 · waiting · contact
    "He straightens up. He fixes the clasp of his cloak. The ears go back to their place, and it shows what it costs.": "Se endereza. Se coloca el broche de la capa. Las orejas vuelven a su sitio, y se nota lo que cuesta.", // 5 · waiting · note
    "With this we are even. You owe me nothing, and I owe you nothing.": "Con esto estamos en paz. No me debéis nada, y yo a vosotros tampoco.", // 5 · waiting · contact
    "I do not know how that is written down.": "Eso no sé cómo se apunta.", // 5 · waiting · contact
    "Then don't write it down.": "Pues no lo apuntes.", // 5 · waiting · me
    "Then I owe you one.": "Entonces os debo una.", // 5 · waiting · contact
    "Keep it.": "Quédatelo.", // 5 · waiting · me
    "He had already said so.": "Ya lo había dicho.", // 5 · waiting · note
    "Step one, we turn off the engines. Step two, nobody talks.": "Paso uno, apagamos los motores. Paso dos, no habla nadie.", // 5 · plan · juno
    "Step three?": "¿Paso tres?", // 5 · plan · kai
    "You just ruined step two.": "Ya has estropeado el paso dos.", // 5 · plan · juno
    "I put the odds at one in nine.": "Yo pongo las posibilidades en una de nueve.", // 5 · plan · odile
    "First, eat. Then, odds.": "Primero, comer. Luego, posibilidades.", // 5 · plan · hask
    "Ten credits says the one who talks is {K}.": "Diez créditos a que el que habla es {K}.", // 5 · plan · ivo
    "It went very well. Congratulations, everyone.": "Ha salido muy bien. Enhorabuena a todos.", // 5 · plan · thread
    "Except for the kettle.": "Menos lo del hervidor.", // 5 · plan · thread
    "What kettle?": "¿Qué hervidor?", // 5 · plan · bram
    "I have a question about step one.": "Tengo una duda sobre el paso uno.", // 5 · plan · fourteen
    "What did you do?": "¿Qué has hecho?", // 5 · plan · juno
    "It is more about step zero.": "Es más bien sobre el paso cero.", // 5 · plan · fourteen
    "It was for afterward. I thought that you would like some.": "La puerta dice que no. Me gustaría volver a preguntárselo.", // 5 · kettle · fourteen
    "…Okay. That was a good one.": "…Vale. Esa ha estado bien.", // 5 · above · kai
    "*{K}!*": "*¡{K}!*", // 5 · above · juno
    "Good evening. I'll go up to fourteen thousand.": "Buenas noches. Subo a catorce mil.", // 5 · mixA · corvane
    "Everybody looks at the radio. The radio in Odile's bunk.": "Todos miran la radio. La radio de la litera de Odile.", // 5 · mixA · note
    "Fourteen thousand *what*?": "¿Catorce mil *qué*?", // 5 · mixA · juno
    "For the box. The ad said \"precursor, good condition, purrs.\" If it's still available, I'd like to see it up close.": "Por la caja. El anuncio decía «precursora, en buen uso, ronronea». Si sigue disponible, me gustaría verla de cerca.", // 5 · mixA · corvane
    "What ad?": "¿Qué anuncio?", // 5 · mixA · kai
    "I was going to tell you as soon as there was a serious offer.": "Os lo iba a decir en cuanto hubiera una oferta seria.", // 5 · mixA · odile
    "And is fourteen thousand serious?": "¿Y catorce mil es seria?", // 5 · mixA · kai
    "It's an insult.": "Es un insulto.", // 5 · mixA · odile
    "No. That isn't it.": "No. No es eso.", // 5 · mixA · odile
    "To leave my House there is a fee. They set it. I've been saving all my life, and every year they raise it.": "Para salir de mi Casa hay una tarifa. La ponen ellos. Llevo toda la vida ahorrando, y cada año la suben.", // 5 · mixA · odile
    "You told Corvane where we are.": "Le has dicho a Corvane dónde estamos.", // 5 · mixA · juno
    "I told him what we have.": "Le he dicho lo que tenemos.", // 5 · mixA · odile
    "It's the same thing.": "Es lo mismo.", // 5 · mixA · juno
    "Odile picks up the radio.": "Odile coge la radio.", // 5 · mixA · note
    "The item has been withdrawn.": "Se retira el artículo.", // 5 · mixA · odile
    "What a pity. Was there another offer?": "Qué lástima. ¿Ha habido otra oferta?", // 5 · mixA · corvane
    "It's that it wasn't mine.": "Es que no era mío.", // 5 · mixA · odile
    "Every door on the ship has closed at the same time.": "Se cierran todas las puertas de la nave a la vez.", // 5 · mixB · note
    "Nobody leaves until I know who turned it off.": "No va a salir nadie hasta que sepa quién la apagó.", // 5 · mixB · caelis
    "Caelis, now?": "Caelis, ¿ahora?", // 5 · mixB · kai
    "*Now*, with all of us quiet, one can hear very well.": "*Ahora*, que estamos todos callados, se oye muy bien.", // 5 · mixB · caelis
    "When you came out of that room, something stopped in you. In both of you. At the same time.": "Cuando salisteis de esa sala se os paró algo. A los dos. A la vez.", // 5 · mixB · caelis
    "When you came out of that garden, something stopped in you. In both of you. At the same time.": "Cuando salisteis de ese jardín se os paró algo. A los dos. A la vez.", // 5 · mixB · caelis
    "Was it you?": "¿Fuisteis vosotros?", // 5 · mixB · caelis
    "That's true.": "Es verdad.", // 5 · mixB · caelis
    "You think it wasn't.": "Creéis que no.", // 5 · mixB · caelis
    "Isn't that the same thing?": "¿No es lo mismo?", // 5 · mixB · juno
    "There are some very polite little knocks on the other side.": "Se oyen unos golpecitos educados al otro lado.", // 5 · mixB · note
    "Caelis laughs without meaning to, and opens them.": "Caelis se ríe sin querer, y las abre.", // 5 · mixB · note
    "Sorry. It's just that it had to be somebody. And if it was nobody, I don't know what to do with this.": "Perdón. Es que alguien tuvo que ser. Y si no fue nadie, no sé qué hago con esto.", // 5 · mixB · caelis
    "That one's mine.": "Esa frase es mía.", // 5 · line · juno
    "…No. Not anymore.": "…No. Ya no.", // 5 · line · juno
    "{K} is at the door, with a glass of water in his hand.": "{K} está en la puerta, con un vaso de agua en la mano.", // 5 · line · note
    "{J}. No. {J}. *No.*": "{J}. No. {J}. *No.*", // 5 · line · kai
    "Just no.": "Que no.", // 5 · line · kai
    "Me? Yeah. Right here, snoring.": "¿A mí? Sí. Aquí al lado, roncando.", // 5 · line · kai
    "…Right, right. I can imagine.": "…Ya, ya. Ya me lo imagino.", // 5 · line · kai
    "It looks until the very last second. It goes dark.": "Mira hasta el último segundo. Se apaga.", // 5 · line · note
    "Minutes of the previous session. \"Mr. Marrow maintains that a sheet is folded in four. Ms. Marrow maintains that it is in three. Mr. Fourteen contributes a shelf.\"": "Acta de la sesión anterior. «El señor Marrow sostiene que una sábana se dobla en cuatro. La señorita Marrow sostiene que en tres. El señor Fourteen aporta un estante.»", // 5 · tableA · vashti
    "Did you write it all down?": "¿Lo has apuntado todo?", // 5 · tableA · kai
    "Everything that has been said.": "Todo lo que se ha dicho.", // 5 · tableA · vashti
    "Setsu is taking the faucet apart. Nobody asked her to.": "Setsu está desmontando el grifo. Nadie se lo ha pedido.", // 5 · tableA · note
    "Somebody has spilled a little salt. {K}, while he talks about something else, draws a tiny boat in it with his finger. He does it without looking.": "Se ha derramado un poco de sal. {K}, mientras habla de otra cosa, dibuja en ella con el dedo un barco pequeñito. Lo hace sin mirar.", // 5 · tableA · note
    "{J}, while she talks about something else, goes over an R again on the shopping list, so that it is quite clear.": "{J}, mientras habla de otra cosa, repasa una erre en la lista de la compra, para que se vea bien.", // 5 · tableA · note
    "Fourteen has left his new card on the table, with his name in very square handwriting.": "Fourteen ha dejado encima de la mesa su ficha nueva, con su nombre en letra muy cuadrada.", // 5 · tableA · note
    "Vashti is looking at it. She closes the book very slowly.": "Vashti lo está mirando. Cierra el libro muy despacio.", // 5 · tableA · note
    "Is something wrong?": "¿Pasa algo?", // 5 · tableA · kai
    "I have to check a source.": "Tengo que comprobar una fuente.", // 5 · tableA · vashti
    "The hearing is open. Subject: the last dessert. Who wants to speak first?": "Se abre la vista. Asunto: el último postre. ¿Quién quiere hablar primero?", // 5 · tableB · imani
    "I do not eat dessert.": "Yo no como postre.", // 5 · tableB · fourteen
    "Then you're the perfect witness.": "Entonces eres el testigo perfecto.", // 5 · tableB · imani
    "You what?": "¿Tú qué?", // 5 · tableB · imani
    "I ate it.": "Me lo comí yo.", // 5 · tableB · hask
    "Eventide passes {J} the salt. {J} hasn't asked for it yet.": "Eventide le pasa la sal a {J}. {J} todavía no la ha pedido.", // 5 · tableB · note
    "Eventide. Do we get home?": "Eventide. ¿Llegamos a casa?", // 5 · tableB · kai
    "Is that a no?": "¿Eso es que no?", // 5 · tableB · kai
    "That's a \"your soup is getting cold.\"": "Eso es que se te enfría la sopa.", // 5 · tableB · eventide
    "Later there is light through the crack of the door. Imani is writing. At the top of the page it says \"{K} Marrow,\" and underneath there is a list.": "Más tarde, por la rendija de la puerta, se ve luz. Imani está escribiendo. Al principio de la hoja pone «{K} Marrow», y debajo hay una lista.", // 5 · tableB · note
    "ECLIPSE TEMPLE. TWO ASLEEP. ONE OF THEM IS HIS EXCELLENCY.": "TEMPLO DEL ECLIPSE. DOS DORMIDOS. UNO ES SU EXCELENCIA.", // 5 · ahead · beacon
    "There is a capsule. At the bottom of the reef.": "Hay una cápsula. En el fondo del arrecife.", // 5 · ahead · contact
    "There's no beacon.": "No se oye ninguna baliza.", // 5 · ahead · juno
    "It does not have one.": "No tiene.", // 5 · ahead · contact
    "So how do you know it's there?": "¿Y cómo sabes que está ahí?", // 5 · ahead · kai
    "I offer you a deal. You bring it, and you do not open it. I pay.": "Os propongo un trato. Vosotros la traéis y no la abrís. Yo pago.", // 5 · ahead · contact
    "Whatever you say.": "Como digáis.", // 5 · ahead · contact
    "I am asking you a favor. Bring it. And do not open it.": "Os pido un favor. Traedla. Y no la abráis.", // 5 · ahead · contact
    "What's inside?": "¿Qué hay dentro?", // 5 · ahead · juno
    "That is what I am asking you. Not to know.": "Eso es lo que os pido. Que no lo sepáis.", // 5 · ahead · contact
    "He's the one who asked. Come on, how many times has he asked us for anything?": "Lo ha pedido él. A ver, ¿cuántas veces nos ha pedido algo?", // 5 · ahead · kai
    "There are two people in the temple. In that capsule we don't know what there is.": "En el templo hay dos personas. En esa cápsula no sabemos lo que hay.", // 5 · ahead · juno
    "We died. Source: everyone present.": "Nos hemos muerto. Fuente: todos los presentes.", // 5 · backvashti · vashti
    "Cause: the pilot. Solution: the pilot. Again.": "Causa: el piloto. Solución: el piloto. Repetimos.", // 5 · backsetsu · setsu
    "Sorry. I saw that one. I didn't know which of the four it was.": "Perdón. Esa la vi. No sabía cuál de las cuatro era.", // 5 · backeventide · eventide
    "How did that make you feel?": "¿Cómo os habéis sentido?", // 5 · backimani · imani
    "Dead!": "¡Muertos!", // 5 · backimani · kai
    "Thank you for sharing that.": "Gracias por decirlo.", // 5 · backimani · imani
    "14:27. I still have a card.": "Las 14:27. Sigo teniendo ficha.", // 5 · backcard · fourteen
    "Next to the airlock there is a clean cup, upside down, with a folded piece of paper inside.": "Al lado de la esclusa hay una taza limpia, boca abajo, con un papel doblado dentro.", // 6 · coffee · note
    "What's this?": "¿Y esto?", // 6 · coffee · juno
    "I left him a coffee outside last night. Since he's right next to us…": "Anoche le dejé un café fuera. Como está aquí al lado…", // 6 · coffee · kai
    "You left him a coffee *in space*?": "¿Le has dejado un café *en el espacio*?", // 6 · coffee · juno
    "With a lid.": "Con tapa.", // 6 · coffee · kai
    "{J} unfolds the paper.": "{J} desdobla el papel.", // 6 · coffee · note
    "\"Not applicable.\"": "«No procede.»", // 6 · coffee · juno
    "The cup is not empty. It has come back full, cold and with the lid on.": "La taza no está vacía. Ha vuelto llena, fría y con la tapa puesta.", // 6 · coffee · note
    "He takes it out again, just as full. He leaves it a little closer.": "La saca otra vez, igual de llena. La deja un poco más cerca.", // 6 · coffee · note
    "\"One coffee. Received, 14:27. Returning cup. I owe you a coffee.\"": "«Un café. Recibido, 14:27. Devuelvo taza. Os debo un café.»", // 6 · coffee · juno
    "See? He liked it.": "¿Ves? Le ha gustado.", // 6 · coffee · kai
    "It's an invoice backwards.": "Es una factura al revés.", // 6 · coffee · juno
    "{K} picks up a pencil. Under \"one coffee\" he writes *and another*, fills the cup and takes it outside.": "{K} coge un lápiz. Debajo de «un café» escribe *y otro*, llena la taza y la saca fuera.", // 6 · coffee · note
    "WELCOME. WHOM DO I HAVE THE PLEASURE OF ANNOUNCING?": "SEAN BIENVENIDOS. ¿A QUIÉN TENGO EL GUSTO DE ANUNCIAR?", // 6 · cloak · chamberlain
    "{K}.": "{K}.", // 6 · cloak · kai
    "OF?": "¿DE?", // 6 · cloak · chamberlain
    "Of… nothing. {K}.": "De… nada. {K}.", // 6 · cloak · kai
    "{K} OF NOTHING. WOULD YOU BE SO KIND AS TO LEAVE YOUR COATS.": "{K} DE NADA. TENGAN LA BONDAD DE DEJAR LOS ABRIGOS.", // 6 · cloak · chamberlain
    "By the entrance there is a wall of bronze hooks. A lot of them, in very straight rows, each one with its number.": "A la entrada hay una pared con ganchos de bronce. Muchos, en filas muy rectas, cada uno con su número.", // 6 · cloak · note
    "Two hundred and fourteen.": "Doscientos catorce.", // 6 · cloak · juno
    "Why are they so low?": "¿Por qué están tan bajos?", // 6 · cloak · kai
    "He bends down to hang up his jacket. The hook is at the height of his waist.": "Se agacha para colgar la chaqueta. El gancho le queda a la altura de la cintura.", // 6 · cloak · note
    "They must have had very short guests.": "Vendría gente muy bajita.", // 6 · cloak · kai
    "They were all hung up on the same day. Nobody has collected.": "Todos se colgaron el mismo día. No ha recogido nadie.", // 6 · cloak · fourteen
    "There is a scarf left on seventy-one. It is very short. {K} touches it, and leaves it the way it was.": "En el setenta y uno queda una bufanda. Es muy corta. {K} la toca, y la deja como estaba.", // 6 · cloak · note
    "Well, his neck must have got cold.": "Pues se le ha tenido que quedar frío el cuello.", // 6 · cloak · kai
    "There are two, side by side. One is fine.": "Hay dos, una al lado de la otra. Una está bien.", // 6 · foundA · fourteen
    "And the other one?": "¿Y la otra?", // 6 · foundA · juno
    "The other one has been giving power to the one that is fine.": "La otra le ha estado dando corriente a la que está bien.", // 6 · foundA · fourteen
    "Who has the honor of waking me?": "¿Quién tiene el honor de despertarme?", // 6 · awakeA · leandro
    "OF NOTHING.": "DE NADA.", // 6 · awakeA · chamberlain
    "That jacket. Is it from *before*?": "Esa chaqueta. ¿Es de *antes*?", // 6 · awakeA · leandro
    "Before what?": "¿Antes de qué?", // 6 · awakeA · kai
    "Before! When people talked! I have read everything that was ever written about you. The dinners. The night trains. How you telephoned to say that you were not going to be late.": "¡Antes! ¡De cuando se hablaba! He leído todo lo que se escribió de ustedes. Las cenas. Los trenes de noche. Que llamaban por teléfono para decir que no iban a llegar tarde.", // 6 · awakeA · leandro
    "You are missing a button.": "Le falta un botón.", // 6 · awakeA · leandro
    "Yeah, it's just that…": "Sí, es que…", // 6 · awakeA · kai
    "Say no more. It was worn that way.": "No me diga más. Se llevaba así.", // 6 · awakeA · leandro
    "Fourteen is looking at the other capsule. The light is flickering.": "Fourteen está mirando la otra cápsula. La luz parpadea.", // 6 · awakeA · note
    "Who's that?": "¿Quién es ese?", // 6 · awakeA · juno
    "It says \"Guard. House Volkov.\" And underneath, \"Deposit. One hundred and twelve.\"": "Pone «Guardia. Casa Volkov». Y debajo, «Depósito. Ciento doce».", // 6 · awakeA · fourteen
    "Leandro stops smiling. He looks at the wall of hooks. He looks at the capsule.": "Leandro deja de sonreír. Mira la pared de los ganchos. Mira la cápsula.", // 6 · awakeA · note
    "The court is beautiful.": "La corte es hermosa.", // 6 · awakeA · leandro
    "Huh?": "¿Eh?", // 6 · awakeA · kai
    "The court is beautiful. The court is very beautiful.": "La corte es hermosa. La corte es muy hermosa.", // 6 · awakeA · leandro
    "He is going out. He needs a source that does not run dry. We have one.": "Se está apagando. Necesita una fuente que no se acabe. Tenemos una.", // 6 · deposit · fourteen
    "{BEST}. If I take it out, I cannot put it back. The capsule keeps it.": "{BEST}. Si la quito, no la puedo volver a poner. La cápsula se la queda.", // 6 · deposit · fourteen
    "And how long does he have?": "¿Y cuánto le queda?", // 6 · deposit · kai
    "As long as it takes you to decide. I did not want to say it like that. It is just that it is like that.": "Lo que tardéis en decidirlo. No quería decirlo así. Es que es así.", // 6 · deposit · fourteen
    "He's right there. I can see him breathing.": "Está ahí. Lo estoy viendo respirar.", // 6 · deposit · kai
    "That thing has saved five people, and it would save the next ones. Somebody has to say it. I don't like it always being me.": "Con eso hemos salvado a cinco, y con eso salvaríamos a los siguientes. Alguien lo tiene que decir. No me gusta ser siempre yo.", // 6 · deposit · juno
    "Leandro says nothing. He opens his mouth twice.": "Leandro no dice nada. Abre la boca dos veces.", // 6 · deposit · note
    "The piece leaves your ship, and the second capsule opens. A black wolf, with a scar from one side to the other and an armor that has seen things.": "La pieza sale de vuestra nave, y se abre la segunda cápsula. Un lobo negro, con una cicatriz de lado a lado y una armadura que ha visto cosas.", // 6 · paid · note
    "Permission to get up.": "Permiso para levantarme.", // 6 · paid · varga
    "Permission from who?": "¿Permiso de quién?", // 6 · paid · juno
    "From whoever is in command.": "De quien mande.", // 6 · paid · varga
    "Varga looks at one. Looks at the other. Stays sitting.": "Varga mira a uno. Mira al otro. Se queda sentado.", // 6 · paid · note
    "We have been like this from the beginning. You can get up while they discuss it.": "Llevamos así desde el principio. Puedes levantarte mientras lo discuten.", // 6 · paid · fourteen
    "The light goes out. It makes no noise.": "La luz se apaga. No hace ruido.", // 6 · kept · note
    "…I should have asked you to.": "…Debí pedírselo.", // 6 · kept · leandro
    "Asked us to what?": "¿Pedirnos qué?", // 6 · kept · kai
    "To do it. I said nothing. I have been standing here, very well dressed.": "Que lo hicieran. No he dicho nada. He estado aquí de pie, muy bien vestido.", // 6 · kept · leandro
    "What does that say?": "¿Eso qué dice?", // 6 · lamp · kai
    "IT ANNOUNCES THAT SOMEBODY IS HOME. ONCE AN HOUR.": "ANUNCIA QUE HAY ALGUIEN EN CASA. UNA VEZ POR HORA.", // 6 · lamp · chamberlain
    "SINCE 14:27. NINE HUNDRED AND TWO THOUSAND EIGHT HUNDRED TIMES.": "DESDE LAS 14:27. NOVECIENTAS DOS MIL OCHOCIENTAS VECES.", // 6 · lamp · chamberlain
    "And has anybody come?": "¿Y ha venido alguien?", // 6 · lamp · kai
    "THREE. ONE HAD THE WRONG ADDRESS.": "TRES. UNO SE HABÍA EQUIVOCADO.", // 6 · lamp · chamberlain
    "And every hour it tells that thing that follows us where there are people.": "Y cada hora le dice a eso que nos sigue dónde hay gente.", // 6 · lamp · juno
    "I MAKE NO DISTINCTION BETWEEN VISITORS, MISS. IT WOULD NOT BE PROPER.": "NO DISTINGO ENTRE VISITAS, SEÑORITA. NO SERÍA CORRECTO.", // 6 · lamp · chamberlain
    "Three. {J}, *three* came. And one of them wasn't even coming here.": "Tres. {J}, vinieron *tres*. Y uno ni siquiera era aquí.", // 6 · lamp · kai
    "Nine hundred thousand times, shouting into the dark that somebody's home. Would you do it? With that out there?": "Novecientas mil veces gritando en la oscuridad que hay alguien en casa. ¿Tú lo harías? ¿Con eso ahí fuera?", // 6 · lamp · juno
    "DO I SAY THEN THAT THERE IS NOBODY?": "¿DIGO ENTONCES QUE NO HAY NADIE?", // 6 · beamoff · chamberlain
    "Don't say anything.": "No digas nada.", // 6 · beamoff · juno
    "…I DO NOT KNOW THAT I WILL KNOW HOW.": "NO SÉ SI SABRÉ.", // 6 · beamoff · chamberlain
    "SOMEBODY IS HOME.": "HAY ALGUIEN EN CASA.", // 6 · beamon · chamberlain
    "That's right, sir. Go get 'em.": "Diga usted que sí. A por ellos.", // 6 · beamon · kai
    "HIS EXCELLENCY WILL RECEIVE YOU NOW.": "SU EXCELENCIA LOS RECIBIRÁ AHORA.", // 6 · beforeA · chamberlain
    "What excellency?": "¿Qué excelencia?", // 6 · beforeA · kai
    "It is from the *good period*! I did not remember it having hands.": "¡Es de la época *buena*! No recordaba que tuviera manos.", // 6 · beforeA · leandro
    "WHOM DO I ANNOUNCE AS LEAVING?": "¿A QUIÉN ANUNCIO QUE SE MARCHA?", // 6 · afterA · chamberlain
    "Nobody.": "A nadie.", // 6 · afterA · kai
    "NOBODY IS LEAVING.": "NO SE MARCHA NADIE.", // 6 · afterA · chamberlain
    "IT HAS BEEN A PLEASURE HAVING YOU.": "HA SIDO UN PLACER TENERLO.", // 6 · afterA · chamberlain
    "Leandro has dressed for dinner, and one of his epaulettes has come loose. He is sewing it on himself, with his head very low.": "Leandro se ha vestido de gala, y se le ha soltado una charretera. La está cosiendo él mismo, con la cabeza muy baja.", // 6 · deposited · note
    "Varga is standing behind the chair.": "Varga está de pie detrás de su silla.", // 6 · deposited · note
    "Permission to eat.": "Permiso para comer.", // 6 · deposited · varga
    "Nobody gives permission here. Sit down.": "Aquí no se da permiso. Siéntate.", // 6 · deposited · hask
    "It has my name on it.": "Pone mi nombre.", // 6 · deposited · varga
    "It's got fur on it too. That's how you know it's yours.": "También tiene pelo. Es como se sabe que es tuyo.", // 6 · deposited · kai
    "I have set a plate for you. I have written your name on it. I did not know if it was with a V or with a W.": "Te he puesto un plato. He escrito tu nombre. No sabía si va con una erre o con dos.", // 6 · deposited · fourteen
    "I had never seen it written.": "No lo había visto escrito.", // 6 · deposited · varga
    "No sitting down yet. Varga is looking at the crest that Leandro wears on his chest.": "No se sienta todavía. Varga está mirando el escudo que lleva Leandro en el pecho.", // 6 · deposited · note
    "House Solari.": "Casa Solari.", // 6 · deposited · varga
    "At your service.": "Para servirle.", // 6 · deposited · leandro
    "I'm looking for a name. There was a war, and a treaty. Eleven years of war. The treaty was signed in one afternoon.": "Busco un nombre. Hubo una guerra, y un tratado. Once años de guerra. El tratado se firmó en una tarde.", // 6 · deposited · varga
    "Leandro cuts the thread with his teeth. He puts down the jacket. He stands up and holds himself very straight, which is how he does everything.": "Leandro corta el hilo con los dientes. Deja la chaqueta. Se levanta y se pone muy recto, que es como lo hace todo.", // 6 · deposited · note
    "Forty thousand were dying a month. In eleven years that is five million and something. Of both sides; they were counted together, so that it would come out a round number.": "Morían cuarenta mil al mes. En once años son cinco millones y pico. Los de los dos bandos; se contaban juntos, para que saliera una cifra redonda.", // 6 · deposited · leandro
    "And one afternoon they brought us a paper that stopped it *that very night*. It had ninety articles. All ninety were beautiful.": "Y una tarde nos trajeron un papel que lo paraba *esa misma noche*. Tenía noventa artículos. Los noventa eran hermosos.", // 6 · deposited · leandro
    "The name.": "El nombre.", // 6 · deposited · varga
    "Article forty had some small print. \"Each pack shall hand over one cub, on deposit.\"": "El artículo cuarenta tenía letra pequeña. «Cada manada entregará un cachorro, en depósito.»", // 6 · deposited · leandro
    "Nobody chews.": "Nadie mastica.", // 6 · deposited · note
    "On deposit? Like a coat?": "¿En depósito? ¿Como un abrigo?", // 6 · deposited · kai
    "That is what I asked. I asked until when. They told me that would go in the regulations.": "Eso pregunté yo. Pregunté hasta cuándo. Me dijeron que eso iría en el reglamento.", // 6 · deposited · leandro
    "And the regulations?": "¿Y el reglamento?", // 6 · deposited · juno
    "They were never written.": "No se escribió nunca.", // 6 · deposited · leandro
    "There were two hundred and fourteen packs. Two hundred and fourteen, against five million. Do the sum. It comes out. I have done it every night, and it always comes out.": "Eran doscientas catorce manadas. Doscientos catorce, contra cinco millones. Hagan ustedes la cuenta. Sale. La he hecho todas las noches, y sale siempre.", // 6 · deposited · leandro
    "I read it. That is what I want on the record. Nobody hid it from me. I read it twice.": "La leí. Eso es lo que quiero que conste. No me la escondió nadie. La leí dos veces.", // 6 · deposited · leandro
    "And then I asked where I had to sign.": "Y luego pregunté dónde había que firmar.", // 6 · deposited · leandro
    "Varga looks at him. Reaches in through the neck of the armor, takes out a little bronze tag with a number on it, and leaves it on the table.": "Varga lo mira. Mete la mano por el cuello de la armadura y saca una chapita de bronce con un número. La deja encima de la mesa.", // 6 · deposited · note
    "I thought it was the number of my unit.": "Creía que era el número de mi unidad.", // 6 · deposited · varga
    "Permission to…": "Permiso para…", // 6 · deposited · varga
    "It doesn't get finished. Varga looks at the chair, and sits down without asking. Beside Leandro, because it is the one that was free.": "No la termina. Varga mira la silla, y se sienta sin pedirlo. Al lado de Leandro, porque es la que estaba libre.", // 6 · deposited · note
    "Pass me the salt.": "Pásame la sal.", // 6 · deposited · varga
    "…Yes. Yes, of course.": "…Sí. Sí, claro.", // 6 · deposited · leandro
    "Before you jump, he asks for the line to the temple to be opened.": "Antes de saltar, pide que le abran la línea con el templo.", // 6 · deposited · note
    "Is anybody there?": "¿Hay alguien?", // 6 · deposited · leandro
    "ONE HUNDRED AND TWELVE, EXCELLENCY. NOT IN A CONDITION TO RECEIVE.": "EL CIENTO DOCE, EXCELENCIA. NO ESTÁ EN CONDICIONES DE RECIBIR.", // 6 · deposited · chamberlain
    "Read this out. \"Article forty. Each pack shall hand over one cub, on deposit.\" It was signed by Leandro Solari. Read it slowly.": "Léale esto. «Artículo cuarenta. Cada manada entregará un cachorro, en depósito.» Lo firmó Leandro Solari. Léaselo despacio.", // 6 · deposited · leandro
    "DO YOU EXPECT AN ANSWER?": "¿ESPERA RESPUESTA?", // 6 · deposited · chamberlain
    "No, it is late for that now.": "No, ya es tarde para eso.", // 6 · deposited · leandro
    "He goes back to the table. He leaves room on the bench, and nobody sits there.": "Vuelve a la mesa. Deja sitio en el banco, y nadie se sienta.", // 6 · deposited · note
    "Follow the light.": "Seguid la luz.", // 6 · follow · contact
    "Follow the light. Please.": "Seguid la luz. Por favor.", // 6 · follow · contact
    "Which way?": "¿Por dónde?", // 6 · follow · juno
    "What light?": "¿Qué luz?", // 6 · follow · kai
    "Ahead, far away, a navigation light comes on. Only one, the left one. It waits.": "Delante, a lo lejos, se enciende una luz de posición. Solo una, la izquierda. Espera.", // 6 · follow · note
    "Hey! You're tiny!": "¡Eh! ¡Si eres pequeñito!", // 6 · follow · kai
    "It seats one.": "Es de una plaza.", // 6 · follow · contact
    "Your right one's burned out.": "Tienes fundida la derecha.", // 6 · follow · juno
    "It is not burned out. It is off. With both of them on, I can be seen.": "No está fundida. Está apagada. Con las dos se me ve.", // 6 · follow · contact
    "There! Tied to that rock.": "¡Ahí! Atada a esa roca.", // 6 · foundB · kai
    "With old rope. Somebody has hung a label on it.": "Hay dos maneras de arreglarlo. Una es abrirla.", // 6 · foundB · fourteen
    "\"It is not for you.\"": "«No es para ti.»", // 6 · foundB · fourteen
    "For *me*?": "¿Para *mí*?", // 6 · foundB · kai
    "For whoever reads it.": "Para quien la lea.", // 6 · foundB · fourteen
    "They haul it up. Contact has not turned off the light.": "La suben. Contact no ha apagado la luz.", // 6 · hold · note
    "Leave it in the hold. Please, do not open it.": "Dejadla en la bodega. Por favor, no la abráis.", // 6 · hold · contact
    "Leave it in the hold. Do not open it.": "Dejadla en la bodega. No la abráis.", // 6 · hold · contact
    "He had never said \"please\" before. Fourteen writes it down, and then rubs it out.": "No había dicho «por favor» nunca. Fourteen lo apunta y luego lo borra.", // 6 · hold · note
    "The hold. The two of them, sitting on the floor in front of the capsule. The button that opens it is lit. It is green, and quite big.": "La bodega. Los dos hermanos, sentados en el suelo, delante de la cápsula. El botón de abrir está encendido. Es verde y bastante grande.", // 6 · kilos · note
    "It could be furniture.": "Puede ser un mueble.", // 6 · kilos · kai
    "It weighs forty-one kilos, not counting the machine.": "Pesa cuarenta y un kilos, sin el aparato.", // 6 · kilos · juno
    "Small furniture.": "Un mueble pequeño.", // 6 · kilos · kai
    "It's four foot eleven. It's at a hundred and one point three. It uses air sixteen times a minute.": "Mide uno cincuenta. Está a treinta y ocho grados y medio. Gasta aire dieciséis veces por minuto.", // 6 · kilos · juno
    "It isn't furniture.": "No es un mueble.", // 6 · kilos · kai
    "So he already knows that we know there's somebody.": "Entonces él ya sabe que sabemos que hay alguien.", // 6 · kilos · kai
    "He didn't ask us not to know. He asked us not to *look*.": "No nos ha pedido que no lo sepamos. Nos ha pedido que no *miremos*.", // 6 · kilos · juno
    "And what's the difference?": "¿Desde cuándo das los segundos?", // 6 · kilos · kai
    "That they're asleep. They can't say no.": "Que está dormido. No puede decir que no.", // 6 · kilos · juno
    "{K} looks at the button. He sits on his hands.": "{K} mira el botón. Se sienta encima de sus manos.", // 6 · kilos · note
    "The capsule is losing strength. There are two ways of fixing it. One is to open it. It does not cost anything.": "La cápsula pierde fuerza. Hay dos maneras de arreglarlo. Una es abrirla. No cuesta nada.", // 6 · kilos · fourteen
    "Giving it {BEST}. It keeps it forever.": "Darle {BEST}. Se la queda para siempre.", // 6 · kilos · fourteen
    "So it costs us the best thing we've got, and it's for *not* doing something.": "O sea, que nos cuesta lo mejor que tenemos, y es por *no* hacer algo.", // 6 · kilos · kai
    "Yes. I checked, because I also thought it was strange.": "Sí. Lo he comprobado, porque también me pareció raro.", // 6 · kilos · fourteen
    "He's asked us for *one* thing.": "Nos ha pedido *una* cosa.", // 6 · kilos · kai
    "He's asked us to carry somebody without knowing who. If they die in there because we were too embarrassed to look, what do we say to them?": "Nos ha pedido que carguemos con alguien sin saber quién. Si se muere ahí dentro porque nos dio vergüenza mirar, ¿qué le decimos?", // 6 · kilos · juno
    "He follows you at seven minutes.": "Siete minutos y cuatro segundos.", // 6 · call1 · contact
    "He follows you at seven minutes and eleven seconds.": "En mi casa hay una silla en la que no se sienta nadie.", // 6 · call2 · contact
    "Since when do you do seconds?": "¿Desde cuándo das los segundos?", // 6 · call2 · kai
    "Seven minutes and four seconds.": "Os sigue a siete minutos y once segundos.", // 6 · call3 · contact
    "Three.": "Tres.", // 6 · call3 · contact
    "Do you want to ask us something?": "¿Quieres preguntarnos algo?", // 6 · call3 · juno
    "No. Two.": "No. Dos.", // 6 · call3 · contact
    "It opens slowly. White hair with black flecks, green eyes, a gold ring and a scarf the color of rust. And two very long ears that end in a point.": "Se abre despacio. Pelo blanco con motas negras, ojos verdes, un aro de oro y un pañuelo del color del óxido. Y dos orejas muy largas, acabadas en punta.", // 6 · opened · note
    "A yawn, with a lot of teeth in it. And a look at {K}, who has his mouth open.": "Un bostezo, con muchos dientes. Y una mirada a {K}, que tiene la boca abierta.", // 6 · opened · note
    "The…": "Las…", // 6 · opened · kai
    "He points at his own head.": "Se señala la cabeza.", // 6 · opened · note
    "And are yours real?": "¿Y las tuyas son de verdad?", // 6 · opened · nyx
    "Poor thing. Can you hear anything with those?": "Pobre. ¿Y oyes algo con eso?", // 6 · opened · nyx
    "Nyx, of the Closed Hand. Deliveries. I don't look, I don't ask and I don't run late. What time is it?": "Nyx, la de la Mano Cerrada. Mensajería. Yo no miro, no pregunto y no llego tarde. ¿Qué hora es?", // 6 · opened · nyx
    "Then I'm right on time.": "Entonces llego justa.", // 6 · opened · nyx
    "The visor turns on by itself.": "El visor se enciende solo.", // 6 · opened · note
    "His ears are so flat that they hardly show. Nyx looks at him, first with curiosity, and then in a different way.": "Tiene las orejas tan pegadas que casi no se le ven. Nyx lo mira, primero con curiosidad y luego de otra manera.", // 6 · opened · note
    "And who's that one, so stiff? He's got his clasp on backwards.": "¿Y ese, tan tieso? Lleva el broche al revés.", // 6 · opened · nyx
    "Honey, that clasp goes on *the other side*.": "Cariño, ese broche va *al otro lado*.", // 6 · opened · nyx
    "Contact's hand goes up to his cloak. It stays there.": "La mano de Contact sube hasta la capa. Se queda ahí.", // 6 · opened · note
    "In my house it is worn like this.": "En mi casa se pone así.", // 6 · opened · contact
    "Since always.": "Desde siempre.", // 6 · opened · contact
    "Since always, it's been worn the way I wear it.": "Desde siempre se pone como lo llevo yo.", // 6 · opened · nyx
    "I asked you for one thing.": "Os pedí una cosa.", // 6 · opened · contact
    "They were dying.": "Se estaba muriendo.", // 6 · opened · kai
    "There was another way. It was expensive.": "Había otra manera. Era cara.", // 6 · opened · contact
    "The piece leaves your ship, and the green light on the panel goes out. Inside, somebody turns over and goes on sleeping.": "La pieza sale de vuestra nave, y la luz verde del panel se apaga. Dentro, alguien se da la vuelta y sigue durmiendo.", // 6 · shut · note
    "It is done. Nothing has changed. I say so because it has cost us a lot, and it does not show.": "Ya está. No ha cambiado nada. Se lo digo porque nos ha costado mucho, y no se nota.", // 6 · shut · fourteen
    "The visor turns on.": "El visor se enciende.", // 6 · shut · note
    "You did not look.": "No habéis mirado.", // 6 · shut · contact
    "Not even a little.": "Ni un poco.", // 6 · shut · contact
    "I looked at the button. For a good while.": "Yo miré el botón. Un buen rato.", // 6 · shut · kai
    "He lowers his head. His ears too, but in a different way.": "Baja la cabeza. Las orejas también, pero de otra manera.", // 6 · shut · note
    "In my house there is a chair that nobody sits in. My grandmother varnished it every year. I asked her whose it was. She said, \"It belongs to the one who went out to deliver a box.\"": "En mi casa hay una silla en la que no se sienta nadie. Mi abuela la barnizaba todos los años. Le pregunté de quién era. Me dijo: «De la que salió a llevar una caja».", // 6 · shut · contact
    "And never came back?": "¿Y no volvió?", // 6 · shut · kai
    "It is a very well varnished chair.": "Es una silla muy bien barnizada.", // 6 · shut · contact
    "Nobody has paid him to tell it. He doesn't seem to have noticed.": "Nadie le ha pagado por contarlo. No parece haberse dado cuenta.", // 6 · shut · note
    "Are you taking them with you?": "¿Te la llevas tú?", // 6 · shut · juno
    "I have no room. Mine seats one.": "No tengo dónde. La mía es de una plaza.", // 6 · shut · contact
    "Can they stay?": "¿Puede quedarse?", // 6 · shut · contact
    "Of course they can stay.": "Claro que puede quedarse.", // 6 · shut · kai
    "Then I owe you…": "Entonces os debo…", // 6 · shut · contact
    "Never mind. I cannot count that high.": "Da igual. No sé contar hasta tanto.", // 6 · shut · contact
    "The next morning, if there is such a thing, there is a clean cup in the airlock. Inside it there is a button. It is another color, and a little bigger than the ones on {K}'s jacket.": "A la mañana siguiente, si eso existe, hay una taza limpia en la esclusa. Dentro hay un botón. Es de otro color, y un poco más grande que los de la chaqueta de {K}.", // 6 · cup · note
    "It isn't mine.": "No es el mío.", // 6 · cup · kai
    "No. He's looked for one like it.": "No. Lo ha buscado parecido.", // 6 · cup · juno
    "He sews it on that same night. It looks awful. He doesn't take it off again.": "Lo cose esa misma noche. Queda fatal. No se lo vuelve a quitar.", // 6 · cup · note
    "There is a very pretty light down there.": "Hay una luz muy bonita ahí abajo.", // 6 · beforeB · fourteen
    "Is that Contact?": "¿Es Contact?", // 6 · beforeB · kai
    "{K}, *back*.": "{K}, *atrás*.", // 6 · beforeB · juno
    "It had spent nine years fishing with that light. Almost always small ships. They seat one.": "Llevaba nueve años pescando con esa luz. Casi siempre naves pequeñas. De una plaza.", // 6 · afterB · contact
    "Is that why you keep one of yours off?": "¿Por eso llevas una apagada?", // 6 · afterB · juno
    "At first I had both of them on.": "Al principio llevaba las dos.", // 6 · afterB · contact
    "Dinner. Nyx is sitting on top of the table. Nobody saw it happen.": "La cena. Nyx está sentada encima de la mesa. Nadie ha visto cómo.", // 6 · warm · note
    "The door was closed.": "La puerta estaba cerrada.", // 6 · warm · juno
    "It was open.": "Estaba abierta.", // 6 · warm · nyx
    "I closed it.": "La cerré yo.", // 6 · warm · fourteen
    "Then you left it very nicely closed.": "Pues la dejaste muy bien cerrada.", // 6 · warm · nyx
    "{K} gets his watch back.": "{K} recupera su reloj.", // 6 · warm · note
    "This was on the floor.": "Esto estaba en el suelo.", // 6 · warm · nyx
    "Then, through the door, at the back of the hold, the box can be seen. Nyx's feet stop swinging.": "Entonces, por la puerta, al fondo de la bodega, se ve la caja. Los pies de Nyx dejan de moverse.", // 6 · warm · note
    "Oh. You still have it.": "Ah. Aún la tenéis.", // 6 · warm · nyx
    "You know it?": "¿La conoces?", // 6 · warm · juno
    "I delivered it. From… I didn't ask. To dock nine. I signed here, I left, and that was that. Nice weather, isn't it?": "La llevé yo. Desde… No lo pregunté. Hasta el muelle nueve. Firmé aquí, me fui, y ya está. Buen tiempo, ¿no?", // 6 · warm · nyx
    "Do you know what's inside?": "¿Sabes lo que hay dentro?", // 6 · warm · kai
    "I don't look. It's what I'm known for. Three years delivering boxes and I haven't opened a single one.": "Yo no miro. Es mi fama. Tres años llevando cajas y no he abierto ni una.", // 6 · warm · nyx
    "But.": "Pero.", // 6 · warm · juno
    "But I don't need to open them. I see heat. It's not my fault, it just shows.": "Pero no necesito abrirlas. Yo veo el calor. No es culpa mía, es que se ve.", // 6 · warm · nyx
    "Almost every box is cold. There are people who send the saddest things.": "Casi todas las cajas son frías. Hay gente que manda cosas de lo más tristes.", // 6 · warm · nyx
    "And this one?": "¿Y esta?", // 6 · warm · juno
    "Nyx puts both hands together, the way you do to hold water.": "Nyx junta las dos manos, como cuando se coge agua.", // 6 · warm · note
    "Like this. More or less. And it turned over.": "Así. Más o menos. Y se dio la vuelta.", // 6 · warm · nyx
    "What do you mean, it *turned over*?": "¿Cómo que se dio la *vuelta*?", // 6 · warm · kai
    "Like when you're woken up and it's still early.": "Como cuando te despiertan y todavía es pronto.", // 6 · warm · nyx
    "I signed the delivery. I didn't say anything. It wasn't my box.": "Firmé la entrega. No dije nada. No era mi caja.", // 6 · warm · nyx
    "Everybody looks at the box. The box purrs.": "Todos miran la caja. La caja ronronea.", // 6 · warm · note
    "What's for dessert?": "¿Qué hay de postre?", // 6 · warm · nyx
    "Is that you?": "¿Eres tú?", // 6 · hum · kai
    "I don't hum.": "Yo no tarareo.", // 6 · hum · juno
    "There is a launch adrift. With curtains. Inside there is somebody who sleeps and sings.": "Hay una lanzadera a la deriva. Con cortinas. Dentro hay alguien que duerme y canta.", // 6 · hum · fourteen
    "At the same time?": "¿A la vez?", // 6 · hum · kai
    "Quite in tune.": "Afina bastante.", // 6 · hum · fourteen
    "That note.": "Esa nota.", // 6 · hum · caelis
    "What about it?": "¿Qué le pasa?", // 6 · hum · kai
    "…Nothing. It can't be.": "…Nada. No puede ser.", // 6 · hum · caelis
    "Fourteen wakes her without anybody having to get off. Silver hair up in a braid, skin crossed with veins of gold, and a purple cape without a single crease. She is sitting very straight, with a cardboard box on her lap.": "Fourteen la despierta sin que os bajéis. Pelo de plata recogido en una trenza, la piel cruzada de vetas de oro y una capa morada que no tiene una arruga. Está sentada muy derecha, con una caja de cartón en las rodillas.", // 6 · curtains · note
    "…and everything else.": "…Y todo lo demás.", // 6 · curtains · celestia
    "Forgive me. Did I finish the sentence?": "Perdonad. ¿He terminado la frase?", // 6 · curtains · celestia
    "We didn't hear it start.": "No la hemos oído empezar.", // 6 · curtains · kai
    "So much the better. It was a long one.": "Mejor. Era larga.", // 6 · curtains · celestia
    "What have you got in the box?": "¿Qué lleva en la caja?", // 6 · curtains · juno
    "Mail. What I haven't sent.": "Correo. Lo que no he mandado.", // 6 · curtains · celestia
    "Is it a lot?": "¿Mucho?", // 6 · curtains · kai
    "One letter a year. The first one has fourteen pages. The second, nine. The one for year twenty already fits on one sheet. The one for year forty says, \"It has rained.\"": "Una carta al año. La primera tiene catorce páginas. La segunda, nueve. La de los veinte años ya cabe en una hoja. La del cuarenta dice: «Ha llovido».", // 6 · curtains · celestia
    "She looks for it. She has them in order.": "La busca. Las tiene ordenadas.", // 6 · curtains · note
    "Year sixty: \"It has rained again.\"": "La del sesenta, «Ha llovido otra vez».", // 6 · curtains · celestia
    "And the last one?": "¿Y la última?", // 6 · curtains · juno
    "\"Still here.\"": "«Sigo.»", // 6 · curtains · celestia
    "She folds the box shut, carefully.": "Dobla la caja con cuidado.", // 6 · curtains · note
    "Who are they for?": "¿Para quién son?", // 6 · curtains · kai
    "For my brother. One morning he closed, and I never heard him again. I have thought for a hundred and three years that it was because he died, and that the last thing I said to him was something rude.": "Para mi hermano. Se cerró una mañana, y ya no volví a oírlo. Hace ciento tres años que pienso que fue porque se murió, y que lo último que le dije fue una grosería.", // 6 · curtains · celestia
    "What did you say?": "¿Qué le dijo?", // 6 · curtains · kai
    "To turn the music down.": "Que bajara la música.", // 6 · curtains · celestia
    "Are you at a party?": "¿Estás en una fiesta?", // 6 · party · devourer
    "That's mine. I said that.": "Eso es mío. Eso lo dije yo.", // 6 · party · kai
    "It isn't mocking you.": "No se burla.", // 6 · party · celestia
    "It liked it. Of everything it has heard, that is what it liked best, and it has kept it to one side. It is…": "Le ha gustado. De todo lo que ha oído, eso es lo que más le ha gustado, y lo ha guardado aparte. Está…", // 6 · party · celestia
    "Waiting. The way you wait for somebody to laugh.": "Esperando. Como se espera a que alguien se ría.", // 6 · party · celestia
    "A trap waits too.": "Un cepo también espera.", // 6 · party · juno
    "From outside it feels just the same. I'm sorry. That is what there is.": "Desde fuera se nota igual. Lo siento. Es lo que hay.", // 6 · party · celestia
    "Somebody has answered it. It remembers. That had never happened to it before.": "Alguien le ha contestado. Se acuerda. No le había pasado nunca.", // 6 · party · celestia
    "That metal on your head. What's the cable made of?": "Ese metal de la cabeza. ¿De qué es el cable?", // 6 · row · linden
    "Fiber.": "Fibra.", // 6 · row · setsu
    "Fiber of what, sprout?": "¿Fibra de qué, brote?", // 6 · row · linden
    "Live. Grade one. One meter does the work of six of copper. It doesn't break. If it breaks, it grows.": "Viva. Grado uno. Un metro hace el trabajo de seis de cobre. No se rompe. Si se rompe, crece.", // 6 · row · setsu
    "It grows if you water it.": "Crece si la riegas.", // 6 · row · linden
    "And who were you people watering?": "¿Y a quién regabais?", // 6 · row · linden
    "The order said \"live fiber.\" I asked what grade.": "En el pedido ponía «fibra viva». Pregunté el grado.", // 6 · row · setsu
    "And *nothing else*?": "¿Y *nada más*?", // 6 · row · linden
    "I asked what grade, cook.": "Pregunté el grado, cocina.", // 6 · row · setsu
    "I didn't ask anything else, because they were going to tell me.": "No pregunté nada más, porque me lo iban a decir.", // 6 · row · setsu
    "Now I know where I read it. Year eighty-eight. \"The vessel *Good Hour* did not answer the order to stop. Fire was opened at 06:10. Four hundred and twelve people.\"": "Ya sé dónde lo he leído. Año ochenta y ocho. «La nave *Buena Hora* no respondió al alto. Se abrió fuego a las 06:10. Cuatrocientas doce personas.»", // 6 · row · vashti
    "Four hundred and eleven.": "Cuatrocientas once.", // 6 · row · bram
    "The archive says…": "El archivo dice…", // 6 · row · vashti
    "One girl never got on. She had a fever. I checked.": "Una niña no llegó a subir. Tenía fiebre. Lo comprobé.", // 6 · row · bram
    "\"Order confirmed by sentinel B.\"": "«Orden confirmada por el centinela B.»", // 6 · row · vashti
    "B.": "B.", // 6 · row · vashti
    "I asked for it twice. I said, \"Repeat the order.\" They repeated it. In good handwriting.": "La pedí dos veces. Dije: «Repita la orden». La repitieron. Con buena letra.", // 6 · row · bram
    "And you fired!": "¡Y disparó!", // 6 · row · vashti
    "Yes, ma'am. They had already repeated it.": "Sí, señora. Ya la habían repetido.", // 6 · row · bram
    "Is it next month already?": "¿Ya es el mes que viene?", // 6 · row · odile
    "A little early. Sorry.": "Un poco pronto. Perdón.", // 6 · row · eventide
    "Then let's begin. A ship asked me for a pearl. I said nine thousand. They said four. I said eight. Eleven minutes like that. It's a good time; it's almost a record. They accepted at seven. I said \"done,\" and by then nobody was answering.": "Pues empecemos. Una nave me pidió una perla. Dije nueve mil. Dijeron cuatro. Dije ocho. Once minutos así. Es un buen tiempo; es casi un récord. Aceptaron en siete. Dije «hecho», y ya no contestaba nadie.", // 6 · row · odile
    "Eleven minutes.": "Once minutos.", // 6 · row · odile
    "It wasn't the eleven minutes.": "No fueron los once minutos.", // 6 · row · eventide
    "Of course it was the eleven minutes.": "Claro que fueron los once minutos.", // 6 · row · odile
    "They called me. While you were wondering about eight. They asked me whether they were going to make it home.": "Me llamaron a mí. Mientras tú pensabas si ocho. Me preguntaron si iban a volver a casa.", // 6 · row · eventide
    "And what did you tell them?": "¿Y qué les dijiste?", // 6 · row · odile
    "It's just that I always answer.": "Es que siempre contesto.", // 6 · row · eventide
    "I would have *given* it to them! At minute twelve, I would have…!": "¡Yo se la habría *regalado*! ¡En el minuto doce, se la habría…!", // 6 · row · odile
    "I asked House Joric for help on a Monday. There were sixty people, in a place that I can't say. You answered: \"Received. We leave on Tuesday.\"": "Pedí ayuda a la Casa Joric un lunes. Eran sesenta personas, en un sitio que no puedo decir. Contestasteis: «Recibido. Salimos el martes».", // 6 · row · imani
    "I remember the report.": "Me acuerdo del parte.", // 6 · row · bram
    "On Wednesday you answered: \"We leave on Tuesday.\"": "El miércoles contestasteis: «Salimos el martes».", // 6 · row · imani
    "The supplies had to be counted. There's a form. You can't leave without the form.": "Había que contar los víveres. Hay un impreso. No se puede salir sin el impreso.", // 6 · row · bram
    "How many supplies were there?": "¿Cuántos víveres había?", // 6 · row · imani
    "…The same as on Monday.": "…Los mismos que el lunes.", // 6 · row · bram
    "You got there on Thursday. With food for sixty. You had me sign for it. I have the receipt. It says \"delivered.\"": "Llegasteis el jueves. Con comida para sesenta. Me la firmasteis. Tengo el recibo. Dice «entregado».", // 6 · row · imani
    "You are flying, and they can all hear you.": "Vais pilotando, y os oyen todos.", // 6 · answer · note
    "I signed a paper once. I knew what it didn't say. I signed it anyway.": "Yo firmé un papel una vez. Sabía lo que no ponía. Lo firmé igual.", // 6 · answer · answer
    "An alarm went off on me once, and I switched it off. I always say I didn't hear it. I heard it.": "A mí me sonó una alarma una vez, y la apagué. Siempre digo que no la oí. La oí.", // 6 · answer · answer
    "Not here. Not now. Everybody to their stations.": "Aquí no. Ahora no. Todos a su sitio.", // 6 · answer · answer
    "Hey, hey. Who wants dinner?": "Eh, eh. ¿Quién quiere cenar?", // 6 · answer · answer
    "Does it hurt when it's cold?": "¿Te duele cuando hace frío?", // 6 · truth · linden
    "What was the girl's name?": "¿Cómo se llamaba la niña?", // 6 · truth · vashti
    "Did they say anything else?": "¿Dijeron algo más?", // 6 · truth · odile
    "Did you eat anything yourself, that Thursday?": "¿Usted comió algo ese jueves?", // 6 · truth · imani
    "Two doors have closed. In two different corridors.": "Se han cerrado dos puertas. En dos pasillos distintos.", // 6 · cover · fourteen
    "It has worked.": "Ha funcionado.", // 6 · cover · fourteen
    "They have run out of things to say. It is not the same as finishing.": "Se han quedado sin cosas que decir. No es lo mismo que acabar.", // 6 · goon · fourteen
    "{K} has gone to bed. {J} stays in the seat, in the dark, with the line open.": "{K} se ha ido a dormir. {J} se queda en el asiento, a oscuras, con la línea abierta.", // 6 · alone · note
    "Are you still there?": "¿Sigues ahí?", // 6 · alone · juno
    "Forty meters away. On the left.": "A cuarenta metros. A la izquierda.", // 6 · alone · contact
    "{K} snores.": "{K} ronca.", // 6 · alone · juno
    "I know. The first night I thought it was the engine. I was going to warn you.": "Lo sé. La primera noche creí que era el motor. Os iba a avisar.", // 6 · alone · contact
    "She laughs. She covers her mouth, so as not to wake him.": "Se ríe. Se tapa la boca, para no despertarlo.", // 6 · alone · note
    "If we get out of here, where are you going?": "Si salimos de aquí, ¿tú adónde vas?", // 6 · alone · juno
    "I have been behind you for so long that I had not thought about it.": "Llevo tanto tiempo detrás de vosotros que no lo había pensado.", // 6 · alone · contact
    "You're beside us.": "Vas al lado.", // 6 · alone · juno
    "…Yes. Now I go beside you.": "…Sí. Ahora voy al lado.", // 6 · alone · contact
    "{J} has gone to bed. {K} stays in the seat, in the dark, with the line open.": "{J} se ha ido a dormir. {K} se queda en el asiento, a oscuras, con la línea abierta.", // 6 · alone · note
    "Do you have any brothers or sisters?": "¿Tú tienes hermanos?", // 6 · alone · kai
    "I had a house with sixty people. In the morning there was a line for the bathroom.": "Tenía una casa con sesenta personas. Por la mañana había cola para el baño.", // 6 · alone · contact
    "And what number were you?": "¿Y qué número eras?", // 6 · alone · kai
    "Fifty-eight.": "El cincuenta y ocho.", // 6 · alone · contact
    "Cold water, always!": "¡Agua fría siempre!", // 6 · alone · kai
    "Always.": "Siempre.", // 6 · alone · contact
    "Today I would give it to anybody. The hot water.": "Se la daría hoy a cualquiera. La caliente.", // 6 · alone · contact
    "{K} looks at the shower, at the end of the corridor. He says nothing. The next day there is a towel in the airlock, beside the cup.": "{K} mira la ducha, al fondo del pasillo. No dice nada. Al día siguiente hay una toalla en la esclusa, al lado de la taza.", // 6 · alone · note
    "Night. Setsu is kneeling in front of the box, with a screwdriver. The lid has moved by the width of a finger. There is light coming out of the crack.": "De noche. Setsu está de rodillas delante de la caja, con un destornillador. La tapa se ha movido un dedo. Sale luz por la rendija.", // 6 · mess · note
    "My House is building a machine. It eats. I know what it eats. I thought this was the same thing, and that it was better if I was the one who opened it.": "Mi Casa está construyendo una máquina. Come. Sé lo que come. Pensé que esto era lo mismo, y que era mejor que la abriera yo.", // 6 · mess · setsu
    "And is it the same?": "¿Y es lo mismo?", // 6 · mess · juno
    "She puts one eye to the crack. She stays like that for a very, very long time.": "Pone un ojo en la rendija. Se queda así muchísimo tiempo.", // 6 · mess · note
    "No. There's a door.": "No. Hay una puerta.", // 6 · mess · setsu
    "Inside the box there's a *door*?": "¿Dentro de la caja hay una *puerta*?", // 6 · mess · kai
    "A small one. Closed.": "Pequeña. Cerrada.", // 6 · mess · setsu
    "It's closed from the inside.": "Está cerrada por dentro.", // 6 · mess · setsu
    "She puts the lid back. She tightens the screws one by one, and the last one gets half a turn less.": "Vuelve a poner la tapa. Aprieta los tornillos uno por uno, y al último le da media vuelta menos.", // 6 · mess · note
    "That one's loose.": "Ese está flojo.", // 6 · mess · kai
    "In case somebody wants to come out.": "Por si alguien quiere salir.", // 6 · mess · setsu
    "{K} is looking for a napkin. He finds a folder.": "{K} está buscando una servilleta. Encuentra una carpeta.", // 6 · mess · note
    "\"Bram. Has slept with his back to the door since day eight.\" \"Lisa Park. Asks twice about what she already knows, to see if they give her the same answer.\" \"{J} Marrow. Corrects out of fear.\"": "«Bram. Duerme de espaldas a la puerta desde el día ocho.» «Lisa Park. Pregunta dos veces lo que ya sabe, para ver si le contestan igual.» «{J} Marrow. Corrige por miedo.»", // 6 · mess · kai
    "\"{K} Marrow. Always answers. Leaves the corridor light on and says that he forgot.\"": "«{K} Marrow. Contesta siempre. Deja encendida la luz del pasillo y dice que se le ha olvidado.»", // 6 · mess · kai
    "Imani is in the doorway.": "Imani está en la puerta.", // 6 · mess · note
    "Who do you send this to?": "¿Esto a quién se lo mandas?", // 6 · mess · kai
    "To my office. It's what we do. You write down what people are like, so that you can look after them.": "A mi oficina. Es lo que se hace. Se apunta cómo es la gente, para poder cuidarla.", // 6 · mess · imani
    "And who else reads it?": "¿Y quién más lo lee?", // 6 · mess · juno
    "She takes the folder. She closes it. She opens it. She closes it again.": "Coge la carpeta. La cierra. La abre. La vuelve a cerrar.", // 6 · mess · note
    "I wrote one like this once. About some very private neighbors. How they lined up for the bathroom. What day they took the rugs out.": "Una vez escribí uno así. De unos vecinos muy reservados. Cómo hacían cola para el baño. Qué día sacaban las alfombras.", // 6 · mess · imani
    "It's the best one I've ever written. You could see them. You could see them *perfectly*.": "Es el mejor que he escrito. Se los veía. Se los veía *perfectamente*.", // 6 · mess · imani
    "The line was open. On the visor, Contact doesn't move.": "La línea estaba abierta. En el visor, Contact no se mueve.", // 6 · mess · note
    "Imani tears out the pages, one by one, and drops them in the soup.": "Imani arranca las hojas, una por una, y las echa a la sopa.", // 6 · mess · note
    "It's rice paper. They taught me to do it like this.": "Es papel de arroz. Me lo enseñaron a hacer así.", // 6 · mess · imani
    "I don't know why I didn't find that strange.": "No sé por qué no me extrañó.", // 6 · mess · imani
    "In the morning Vashti leaves a napkin in front of the two of them, and goes away without a word. There is something drawn on it.": "Por la mañana, Vashti les deja una servilleta delante a los dos, y se va sin decir nada. Tiene algo dibujado.", // 6 · morning · note
    "She knows.": "Ella lo sabe.", // 6 · morning · juno
    "I do not quote until I have two sources.": "Yo no cito hasta tener dos fuentes.", // 6 · morning · vashti
    "She leaves a napkin on the table.": "Deja una servilleta en la mesa.", // 6 · morning · note
    "Somebody has drawn a boat on it with a finger, in salt.": "Alguien ha dibujado un barco con el dedo, en sal.", // 6 · morning · note
    "Somebody has corrected an R on it.": "Alguien ha corregido una erre.", // 6 · morning · note
    "Somebody has written something on it in very square handwriting.": "Alguien ha escrito algo encima, con letra muy cuadrada.", // 6 · morning · note
    "Now I have two.": "Ya tengo dos.", // 6 · morning · vashti
    "Have you told anybody?": "¿Se lo ha dicho a alguien?", // 6 · morning · juno
    "Once I waited until I was sure, and twenty-six students left without some letters that I had in a drawer. I promised myself that I would never wait again.": "Una vez esperé a estar segura, y se me fueron veintiséis alumnos sin unas cartas que yo tenía en un cajón. Me prometí que no volvería a esperar.", // 6 · morning · vashti
    "I am sure. And I am waiting. I do not know what is wrong with me.": "Estoy segura. Y estoy esperando. No sé qué me pasa.", // 6 · morning · vashti
    "It got misfiled on us.": "Se nos ha traspapelado.", // 6 · morning · kai
    "You must be the ones to say it, children. If a book says it, it does not count.": "Díganlo ustedes, hijos. Si lo dice un libro, no vale.", // 6 · morning · vashti
    "We're two degrees off.": "Vamos dos grados torcidos.", // 6 · morning · juno
    "Did you change the heading? *You*?": "¿Has cambiado el rumbo? ¿*Tú*?", // 6 · morning · juno
    "The other way went well for you. In almost all of them.": "Por el otro lado os iba bien. En casi todas.", // 6 · morning · eventide
    "But you didn't go by the launch with the curtains, and she went on singing.": "Pero no pasabais por la lanzadera de las cortinas, y ella seguía cantando.", // 6 · morning · eventide
    "Dinner. They are all there, for once. Celestia, who has been given a seat, folds her napkin in four. The visor in the galley turns on.": "La cena. Están todos, por una vez. Celestia, a la que han hecho sitio, dobla la servilleta en cuatro. El visor de la cocina se enciende.", // 6 · dinner · note
    "It had never called at dinner time before.": "Nunca había llamado a la hora de cenar.", // 6 · dinner · note
    "We've known for five minutes, and we're already deciding who else gets to.": "Hace cinco minutos que lo sabemos, y ya estamos decidiendo quién más puede saberlo.", // 6 · dinner · devourer
    "It'll still be a hundred and three tomorrow.": "Mañana seguirán siendo ciento tres.", // 6 · dinner · devourer
    "Nobody moves. One by one, they look at the two of them.": "Nadie se mueve. Uno por uno, miran a los dos.", // 6 · dinner · note
    "You knew?": "¿Lo sabíais?", // 6 · dinner · odile
    "Since before dinner.": "Desde antes de cenar.", // 6 · dinner · kai
    "A spoon is put down beside a plate, very straight. It makes no noise.": "Alguien deja la cuchara al lado del plato, muy recta. No hace ruido.", // 6 · dinner · note
    "I left the gap blank. You have all seen it. Nobody asked.": "Dejé el hueco en blanco. Lo habéis visto todos. Nadie preguntó.", // 6 · dinner · fourteen
    "They are right, and so are the others, and it shows.": "Tienen razón, y los otros también, y se nota.", // 6 · dinner · note
    "I don't want them reading it alone.": "Que no lo lean solos.", // 6 · dinner · devourer
    "Every digit.": "Con todas las cifras.", // 6 · dinner · devourer
    "Right. We've already been told that.": "Ya. Eso ya nos lo dijeron.", // 6 · dinner · odile
    "Yes. We've already been told that.": "Sí. Eso ya nos lo dijeron.", // 6 · dinner · bram
    "And dinner goes on. On the visor it seems a little lost for words. Or it looks that way.": "Y la cena sigue. En el visor, se queda un poco cortado. O lo parece.", // 6 · dinner · note
    "It doesn't hang up. In front of everybody, it says its own one, the one it likes best.": "No cuelga. Con todos delante, dice la suya, la que más le gusta.", // 6 · dinner · note
    "…Sort of. There's soup.": "…Más o menos. Hay sopa.", // 6 · dinner · kai
    "Nobody knows what to say. Whoever cooked looks at the pot. Looks at how much is left.": "Nadie sabe qué decir. Quien ha cocinado mira la olla. Mira cuánta queda.", // 6 · dinner · note
    "It's really asking.": "Lo está preguntando de verdad.", // 6 · dinner · celestia
    "Hang up, {K}.": "Cuelga, {K}.", // 6 · dinner · juno
    "It isn't a party. It's dinner.": "No es una fiesta. Es una cena.", // 6 · dinner · juno
    "They're *all* here. Don't ask me that with everybody here.": "Están *todos* aquí. No me preguntes eso con todos aquí.", // 6 · dinner · juno
    "{K} stops chewing. He looks at the visor. He looks at his sister.": "{K} deja de masticar. Mira el visor. Mira a su hermana.", // 6 · dinner · note
    "What do you mean, \"don't ask me that\"? How many *times* has it asked you?": "¿Cómo que «no me preguntes eso»? ¿Cuántas *veces* te lo ha preguntado?", // 6 · dinner · kai
    "The whole table listens to the soup boil. After a while, it goes dark.": "La mesa entera oye hervir la sopa. Al rato, se apaga.", // 6 · dinner · note
    "They meet in the corridor. Both of them stand very straight.": "Se encuentran en el pasillo. Los dos van muy derechos.", // 6 · brother · note
    "Brother.": "Hermano.", // 6 · brother · celestia
    "Sister. You look well.": "Hermana. Tienes buen aspecto.", // 6 · brother · caelis
    "Thank you. You look the same.": "Gracias. Tú estás igual.", // 6 · brother · celestia
    "For me it's been a month.": "Para mí ha sido un mes.", // 6 · brother · caelis
    "For me, somewhat longer.": "Para mí, algo más.", // 6 · brother · celestia
    "They shake hands. They shake *hands*.": "Se dan la mano. Se dan la *mano*.", // 6 · brother · note
    "I think that's a hug.": "Creo que eso es un abrazo.", // 6 · brother · kai
    "That's the signing of a contract.": "Eso es la firma de un contrato.", // 6 · brother · juno
    "Would you pass me the bread, if you'd be so kind?": "¿Me pasas el pan, si eres tan amable?", // 6 · brother · celestia
    "With great pleasure.": "Con mucho gusto.", // 6 · brother · caelis
    "Thank you so very much.": "Muchísimas gracias.", // 6 · brother · celestia
    "Not at all.": "No hay de qué.", // 6 · brother · caelis
    "Always so…": "Siempre tan…", // 6 · brother · celestia
    "She drops the bread. The gold on her face has lit up.": "Se le cae el pan. Se le ha encendido el oro de la cara.", // 6 · brother · note
    "YOU CLOSED!": "¡TE CERRASTE!", // 6 · brother · celestia
    "I asked you to turn the music down and you *closed*! In my face! A hundred and three YEARS! I have buried forty-one ambassadors thinking that I had killed you with something RUDE!": "¡Te pedí que bajaras la música y te *cerraste*! ¡Con la puerta en las narices! ¡Ciento tres AÑOS! ¡He enterrado a cuarenta y un embajadores pensando que te había matado una GROSERÍA MÍA!", // 6 · brother · celestia
    "IT WAS MY SONG!": "¡ERA MI CANCIÓN!", // 6 · brother · caelis
    "IT WAS AWFUL!": "¡ERA HORRIBLE!", // 6 · brother · celestia
    "I KNOW!": "¡YA LO SÉ!", // 6 · brother · caelis
    "They are both on their feet, crying, and breathing at the same time.": "Están los dos de pie, llorando y respirando a la vez.", // 6 · brother · note
    "…How did it go?": "…¿Cómo era?", // 6 · brother · celestia
    "Caelis hums it. It is the note from the launch. She had been falling asleep with it for a century.": "Caelis la tararea. Es la nota de la lanzadera. Llevaba un siglo durmiéndose con ella.", // 6 · brother · note
    "Has nobody here heard a note like this one?": "¿Nadie ha oído aquí una nota como esta?", // 6 · others · celestia
    "Nobody has. She goes to bed, and she can be heard singing all over the ship.": "Nadie. Se va a dormir, y se la oye cantar por toda la nave.", // 6 · others · note
    "Do I tell her that we can hear her?": "¿Le digo que se la oye?", // 6 · others · fourteen
    "In year thirty there was no winter. It is documented.": "En el año treinta no hubo invierno. Está documentado.", // 6 · others · vashti
    "We burned the chairs.": "Quemamos las sillas.", // 6 · others · celestia
    "The archive says that it was mild.": "El archivo dice que fue templado.", // 6 · others · vashti
    "That would be somebody who had chairs.": "Lo escribiría alguien que tenía sillas.", // 6 · others · celestia
    "Where's my key?": "¿Dónde está mi llave?", // 6 · others · odile
    "It's round your neck.": "La tienes en el cuello.", // 6 · others · nyx
    "*Now.*": "*Ahora.*", // 6 · others · odile
    "Is it true that in your day people used to embrace on station platforms?": "¿Es verdad que en su época la gente se abrazaba en los andenes?", // 6 · others · leandro
    "Yeah. And then you'd miss the train.": "Sí. Y luego se perdía el tren.", // 6 · others · lisa
    "That was not in there.": "Eso no venía.", // 6 · others · leandro
    "THIS IS THE THRESHOLD EMERGENCY ROOM. I AM STILL ON DUTY. REQUESTING RELIEF.": "AQUÍ LA SALA DE EMERGENCIAS DE THRESHOLD. SIGO DE GUARDIA. SOLICITO RELEVO.", // 6 · threshold · emergency
    "Threshold? That's *home*!": "¿Threshold? ¡Eso está en *casa*!", // 6 · threshold · kai
    "It was. The signal comes from inside what is following us.": "Estaba. La señal viene de dentro de lo que nos sigue.", // 6 · threshold · fourteen
    "It swallowed it a long time ago. The whole room, with the light on.": "Se la tragó hace mucho. La sala entera, con la luz dada.", // 6 · threshold · contact
    "Is she alive?": "¿Está viva?", // 6 · threshold · juno
    "She is standing. She has not sat down in all this time.": "Está de pie. No se ha sentado en todo este tiempo.", // 6 · threshold · contact
    "Fourteen raises a hand to the staples.": "Fourteen se lleva una mano a las grapas.", // 6 · threshold · note
    "I know that voice. I do not know what from. I do not like not knowing what from.": "Conozco esa voz. No sé de qué. No me gusta no saber de qué.", // 6 · threshold · fourteen
    "A dignified ending. Does it happen often?": "Un final digno. ¿Se repite mucho?", // 6 · backleandro · leandro
    "One down. Own ship. Permission to repeat.": "Baja. Nave propia. Permiso para repetir.", // 6 · backvarga · varga
    "Well, it wasn't that way. I'm not saying anything.": "Pues no era por ahí. Yo no digo nada.", // 6 · backnyx · nyx
    "Easy. Breathe. Next time, a little to the left.": "Tranquilos. Respirad. La próxima vez, un poco a la izquierda.", // 6 · backcelestia · celestia
    "14:27. There are the same number of us. I counted again, for fun.": "Las 14:27. Somos los mismos. Lo he vuelto a contar, por gusto.", // 6 · backfourteen · fourteen
    "Flesh, ribs, a red light that beats. And in the middle of it all, wedged in sideways, a room. With its door, its doormat and a sign.": "Carne, costillas, luz roja que late. Y en mitad de todo eso, encajada de lado, una habitación. Con su puerta, su felpudo y un cartel.", // 7 · room · note
    "\"In case of emergency, please notify the emergency room.\"": "«En caso de emergencia, avise a la sala de emergencias.»", // 7 · room · kai
    "It *is* the emergency room.": "*Es* la sala de emergencias.", // 7 · room · juno
    "And if the emergency is the room's?": "¿Y si la emergencia es de la sala?", // 7 · room · kai
    "There is a telephone.": "Hay un teléfono.", // 7 · room · fourteen
    "He picks it up.": "Lo descuelga.", // 7 · room · note
    "Busy.": "Comunica.", // 7 · room · fourteen
    "The light is on. Inside there are six desks with six cups, a wall clock stopped at 14:27, and a large leather chair with a cushion on it. Nobody has ever sat in it.": "La luz está encendida. Dentro hay seis mesas con seis tazas, un reloj de pared parado a las 14:27 y una silla grande de cuero, con un cojín y sin estrenar.", // 7 · room · note
    "Standing at the panel, with her hands behind her back, there is a woman. Very short gray hair, a small scar on her chin, a blue coat with gold braid. Her eyes are closed.": "De pie, delante del panel, con las manos a la espalda, hay una mujer. Pelo gris muy corto, una cicatriz pequeña en la barbilla, abrigo azul con galones de oro. Tiene los ojos cerrados.", // 7 · room · note
    "She isn't in any capsule. The Veil caught her working.": "No está en ninguna cápsula. El Velo la ha pillado trabajando.", // 7 · room · note
    "She is asleep. Standing up.": "Está dormida. De pie.", // 7 · room · fourteen
    "How long has she been like that?": "¿Cuánto lleva así?", // 7 · room · kai
    "One shift.": "Un turno.", // 7 · room · fourteen
    "She opens her eyes before anybody touches her.": "Abre los ojos antes de que nadie la toque.", // 7 · room · note
    "Report.": "Informe.", // 7 · room · okoro
    "Uh… Hi. We've come to…": "Eh… Hola. Venimos a…", // 7 · room · kai
    "Are you my relief?": "¿Es usted el relevo?", // 7 · room · okoro
    "Then good afternoon. I have six hundred ships on the line.": "Entonces, buenas tardes. Tengo seiscientas naves en línea.", // 7 · room · okoro
    "She looks at the panel. She touches it.": "Mira el panel. Lo toca.", // 7 · room · note
    "Had. How many are left?": "Tenía. ¿Cuántas quedan?", // 7 · room · okoro
    "One.": "Uno.", // 7 · room · juno
    "In people?": "¿En personas?", // 7 · room · okoro
    "{J} counts them.": "{J} los cuenta.", // 7 · room · note
    "…As many as we had time for.": "…Los que nos ha dado tiempo.", // 7 · room · juno
    "Okoro nods, as if it were a normal answer. She straightens the collar of her coat.": "Okoro asiente, como si fuera una respuesta normal. Se arregla el cuello del abrigo.", // 7 · room · note
    "Ma'am, sit down for a minute.": "Jefa, siéntese un momento.", // 7 · room · kai
    "I'm on duty.": "Estoy de guardia.", // 7 · room · okoro
    "There's a chair.": "Hay una silla.", // 7 · room · kai
    "That's the captain's.": "Es la del capitán.", // 7 · room · okoro
    "And who's the captain?": "¿Y el capitán quién es?", // 7 · room · juno
    "I am.": "Yo.", // 7 · room · okoro
    "She picks up her cup and comes aboard.": "Coge su taza y sube.", // 7 · room · note
    "In all this time I haven't let anybody have it. Me neither.": "No se la he dejado a nadie en todo este tiempo. A mí tampoco.", // 7 · room · okoro
    "I know that voice.": "Conozco esa voz.", // 7 · room · okoro
    "She is looking at {ME}.": "Está mirando a {ME}.", // 7 · room · note
    "Somebody held a repeater, at 14:19. Thanks to that repeater, six hundred of them heard me. Was that you?": "Alguien aguantó un repetidor, a las 14:19. Por ese repetidor me oyeron seiscientas. ¿Fue usted?", // 7 · room · okoro
    "At 14:21 I lost six hundred ships in one go. A repeater went down.": "A las 14:21 se me fueron seiscientas naves de golpe. Se cayó un repetidor.", // 7 · room · okoro
    "And a shuttle got away. Forty-one people. I wrote it down in the column for good news. It was the only thing in it.": "Y se salvó una lanzadera. Cuarenta y una personas. Lo apunté en la columna de lo bueno. Solo había eso.", // 7 · room · okoro
    "Fourteen has stayed in the doorway. He hasn't come in to count. It is the first time.": "Fourteen se ha quedado en la puerta. No ha entrado a contar.", // 7 · tenths · note
    "Rescue unit. Your complement?": "Unidad de rescate. ¿Dotación?", // 7 · tenths · okoro
    "Who sewed up your head?": "¿Quién te ha cosido la cabeza?", // 7 · tenths · okoro
    "They are staples.": "Son grapas.", // 7 · tenths · fourteen
    "They're very badly put in.": "Están muy mal puestas.", // 7 · tenths · okoro
    "Yes. With great care.": "Sí. Con mucho cuidado.", // 7 · tenths · fourteen
    "Setsu raises her head. That is exactly what she said.": "Setsu levanta la cabeza. Dijo exactamente eso.", // 7 · tenths · note
    "I fell on a ramp. There was a woman with an office stapler. She said, \"Don't move, honey.\" I was not moving. She put in nine. Her hand was shaking, and all nine of them hold.": "Me caí en una rampa. Había una mujer con una grapadora de oficina. Dijo: «No te muevas, cariño». Yo no me movía. Puso nueve. Le temblaba la mano, y las nueve cierran.", // 7 · tenths · fourteen
    "Then there was an evacuation. I was at the door of the boat. One, two, three. At fourteen, the door closes. The protocol says so.": "Luego hubo que evacuar. Yo iba en la puerta del bote. Uno, dos, tres. A los catorce, la puerta se cierra. Lo dice el protocolo.", // 7 · tenths · fourteen
    "I know what the protocol says.": "Sé lo que dice el protocolo.", // 7 · tenths · okoro
    "She was next.": "Era la siguiente.", // 7 · tenths · fourteen
    "Nobody moves. Okoro puts her cup down on a desk, very slowly, on top of a sheet of paper, so as not to leave a ring.": "Nadie se mueve. Okoro ha dejado la taza en una mesa, muy despacio, encima de un papel, para no manchar.", // 7 · tenths · note
    "A class nine boat carries air for fourteen people and three tenths. Three tenths of a person don't exist. So you take them off.": "Un bote de clase nueve lleva aire para catorce personas y tres décimas. Tres décimas de persona no existen. Así que se quitan.", // 7 · tenths · okoro
    "She is talking to the wall.": "Habla mirando la pared.", // 7 · tenths · note
    "I worked it out in an office. It was a Tuesday. I had a heater at my feet. It took me one morning, and it came out very clean.": "Lo calculé en un despacho. Era martes. Tenía una estufa en los pies. Me llevó una mañana, y me quedó muy limpio.", // 7 · tenths · okoro
    "There are four thousand class nine boats in service. Four thousand times three tenths is twelve hundred people. Whole ones.": "Hay cuatro mil botes de clase nueve en servicio. Cuatro mil veces tres décimas son mil doscientas personas. Enteras.", // 7 · tenths · okoro
    "I did that sum later. It isn't hard either. It took me another morning.": "Esa cuenta la hice después. Tampoco es difícil. Me llevó otra mañana.", // 7 · tenths · okoro
    "Somebody could have told you.": "Se lo podría haber dicho alguien.", // 7 · tenths · juno
    "They gave me a medal. That was how they told me.": "Me dieron una medalla. Era la forma de decírmelo.", // 7 · tenths · okoro
    "How many were left outside your boat?": "¿Cuántas se quedaron fuera de tu bote?", // 7 · tenths · okoro
    "Okoro looks at the staples. She raises a hand, as if she were going to touch them, and doesn't finish raising it.": "Okoro mira las grapas. Levanta una mano, como si fuera a tocarlas, y no la termina de levantar.", // 7 · tenths · note
    "What was her name?": "¿Cómo se llamaba?", // 7 · tenths · okoro
    "No. I took it out. It was quicker.": "No. La quité yo. Se tardaba menos.", // 7 · tenths · okoro
    "It is quieter here. Okoro takes a small roll of paper out of her inside pocket. It has been folded a great many times.": "Aquí hay menos ruido. Okoro saca del bolsillo interior un rollo de papel pequeño, doblado muchas veces.", // 7 · strip · note
    "The last thing that came out of my printer. At 14:26 and fifty-eight seconds. Ever since then I've been looking for whoever signed it.": "La última cosa que salió de mi impresora. A las 14:26 con cincuenta y ocho. Llevo desde entonces buscando a quien la firmó.", // 7 · strip · okoro
    "She smooths it out on the table.": "Lo alisa encima de la mesa.", // 7 · strip · note
    "SHUTDOWN ORDER. ENTIRE NETWORK. ORIGIN: SMALL SHIP, RED. ON BOARD, ONE PRECURSOR BOX. AUTHORIZED BY: THE CAPTAIN.": "ORDEN DE APAGADO. TODA LA RED. ORIGEN: NAVE PEQUEÑA, ROJA. A BORDO, UNA CAJA PRECURSORA. AUTORIZADO POR: EL CAPITÁN.", // 7 · strip · note
    "Underneath there is a signature.": "Debajo hay una firma.", // 7 · strip · note
    "With a little boat inside it.": "Con un barquito dentro.", // 7 · strip · note
    "A very clear name, with both its Rs.": "Un nombre muy claro, con sus dos erres.", // 7 · strip · note
    "Two words, in square handwriting. \"The captain.\"": "Dos palabras, en letra cuadrada. «El capitán.»", // 7 · strip · note
    "Nobody says anything. {K} has put his hands in his pockets. {J} is reading the time. She reads it again.": "Nadie dice nada. {K} se ha metido las manos en los bolsillos. {J} está leyendo la hora. La lee otra vez.", // 7 · strip · note
    "You have a small red ship.": "Tienen ustedes una nave pequeña y roja.", // 7 · strip · okoro
    "There are lots of them.": "Hay muchas.", // 7 · strip · kai
    "And a box.": "Y una caja.", // 7 · strip · okoro
    "The box purrs in the hold. It could not have picked a worse moment.": "La caja ronronea en la bodega. Es el peor momento posible.", // 7 · strip · note
    "Which one of you is the captain?": "¿Quién de los dos es el capitán?", // 7 · strip · okoro
    "She is.": "Ella.", // 7 · strip · kai
    "He is.": "Él.", // 7 · strip · juno
    "They have said it at the same time. They look at each other. They have been fighting over it this whole time, and it is the first time that neither of them wants it.": "Lo han dicho a la vez. Se miran. Llevan toda la historia peleándose por eso, y es la primera vez que ninguno lo quiere.", // 7 · strip · note
    "We didn't do it.": "No lo hemos hecho.", // 7 · yet · juno
    "It's signed.": "Está firmado.", // 7 · yet · okoro
    "I know what I've signed and what I haven't. It says 14:26 here. At 14:26 we were on a dock that was blowing up.": "Yo sé lo que he firmado y lo que no. Aquí pone las 14:26. Nosotros a las 14:26 estábamos en un muelle que explotaba.", // 7 · yet · juno
    "Both things are on record.": "Constan las dos cosas.", // 7 · yet · fourteen
    "Then it wasn't us.": "Entonces no hemos sido.", // 7 · yet · kai
    "Or it has not been us *yet*.": "O no hemos sido *todavía*.", // 7 · yet · fourteen
    "He looks at his clock.": "Mira el reloj de la pared.", // 7 · yet · note
    "The last door comes out one minute before. It is 14:27.": "La última puerta sale a un minuto antes. Son las 14:27.", // 7 · yet · fourteen
    "You can hear the wall beat.": "Se oye latir la pared.", // 7 · yet · note
    "What do you mean, \"yet\"?": "¿Cómo que «todavía»?", // 7 · yet · kai
    "What nobody has explained to me is the reason. One minute before, the stations out on the edge started to go quiet. One, then the one next to it. In a straight line. Inward.": "Lo que nadie me ha explicado es la razón. Un minuto antes empezaron a callarse las estaciones del borde. Una, luego la de al lado. En línea recta. Hacia dentro.", // 7 · yet · okoro
    "She puts a finger on the table, and moves it.": "Pone el dedo en la mesa y lo mueve.", // 7 · yet · note
    "At 14:26 there were two billion people talking at once. And something was heading for wherever it was loudest.": "A las 14:26 había dos mil millones de personas hablando a la vez. Y algo iba hacia donde más se oía.", // 7 · yet · okoro
    "A cycle. It's a *cycle*. It had happened before, to others.": "Un ciclo. Es un *ciclo*. Ya había pasado antes, con otros.", // 7 · yet · vashti
    "And somebody told them to be quiet.": "Y alguien los mandó callar.", // 7 · yet · juno
    "\"Somebody closes it. They do well.\" She said that. The one with the thorns.": "«Alguien cierra. Hace bien.» Lo dijo ella. La de las espinas.", // 7 · yet · kai
    "\"Your hands are cold tonight.\"": "«Tiene las manos frías esta noche.»", // 7 · yet · juno
    "{K} takes his sister's hand, without asking permission. It is freezing.": "{K} le coge una mano a su hermana, sin pedir permiso. Está helada.", // 7 · yet · note
    "I'll repeat the question. Who signs for this ship?": "Repito la pregunta. ¿Quién firma por esta nave?", // 7 · whose · okoro
    "I let her have the pen for a minute.": "Le dejé la pluma un momento.", // 7 · whose · answer
    "I let him have the pen for a minute.": "Le dejé la pluma un momento.", // 7 · whose · answer
    "It wasn't me. There's her name.": "Yo no fui. Está ahí su nombre.", // 7 · whose · answer
    "It wasn't me. There's his boat.": "Yo no fui. Está ahí su barco.", // 7 · whose · answer
    "The robot put that.": "Eso lo puso el robot.", // 7 · whose · answer
    "Both of us. Even if it doesn't fit.": "Los dos. Aunque no quepa.", // 7 · whose · answer
    "Both of us. I let her have it.": "Los dos. Se lo cedí yo.", // 7 · whose · answer
    "Both of us. I let him have it.": "Los dos. Se lo cedí yo.", // 7 · whose · answer
    "Both of us. Neither of us said anything.": "Los dos. Ninguno dijo nada.", // 7 · whose · answer
    "Okoro reads it out loud, in front of everybody. All of it.": "Okoro la lee en voz alta, delante de todos. Entera.", // 7 · whose · note
    "Who signs for this ship?": "¿Quién firma por esta nave?", // 7 · whose · okoro
    "Ask {ME}. {me:He's|She's} very sure about it.": "Pregúntele a {ME}. Lo tiene clarísimo.", // 7 · whose · other
    "Both of us. Write small.": "Los dos. Escriba pequeño.", // 7 · whose · other
    "Nobody answers. Vashti reads it, in the voice of somebody who would rather not read it.": "Nadie contesta. La lee Vashti, con voz de no querer leerla.", // 7 · whose · note
    "Nobody answers. Okoro reads it out loud, in front of everybody. All of it.": "Nadie contesta. Okoro la lee en voz alta, delante de todos. Entera.", // 7 · whose · note
    "I came to arrest somebody.": "Venía a detener a alguien.", // 7 · whose · okoro
    "She rolls up the strip.": "Enrolla la tira.", // 7 · whose · note
    "You can't arrest anybody for what they're going to do. I looked it up in the regulations once. It was about something else.": "No se puede detener a nadie por lo que va a hacer. Lo miré una vez en el reglamento, por otra cosa.", // 7 · whose · okoro
    "The bridge. Four walls, two chairs, and the box, that they have brought up to have a look at it. The others are behind the door. All of them.": "El puente. Cuatro paredes, dos sillas y la caja, que han subido para mirarla. Los demás están detrás de la puerta. Todos.", // 7 · fight · note
    "It starts with a plate.": "Empieza por un plato.", // 7 · fight · note
    "Did you do the dishes?": "¿Has fregado tú?", // 7 · fight · kai
    "It was your turn.": "Te tocaba a ti.", // 7 · fight · juno
    "I've been saving people.": "He estado salvando gente.", // 7 · fight · kai
    "So have I, and I did the dishes. Never mind. Leave it.": "Yo también, y he fregado. Da igual. Déjalo.", // 7 · fight · juno
    "That box opens the last door. On the other side it's 14:26, and then it's 14:28, and we're *home*. We're going home, {J}.": "Esa caja abre la última puerta. Al otro lado son las 14:26, y luego las 14:28, y estamos en *casa*. Nos vamos a casa, {J}.", // 7 · fight · kai
    "It's right behind us.": "Está detrás de nosotros.", // 7 · fight · juno
    "So we close it fast.": "Pues cerramos rápido.", // 7 · fight · kai
    "It goes toward whatever makes a noise. On the other side there are two billion people talking about dinner. We're going to open the kitchen door for it.": "Viene hacia lo que suena. Al otro lado hay dos mil millones de personas hablando de la cena. Le vamos a abrir la puerta de la cocina.", // 7 · fight · juno
    "Well, then let them be quiet!": "¡Pues que se callen!", // 7 · fight · kai
    "He hears himself. He looks at the strip of paper, still there on the table.": "Se oye a sí mismo. Mira la tira de papel, que sigue encima de la mesa.", // 7 · fight · note
    "No. No, no, no. Don't say it.": "No. No, no, no. No lo digas.", // 7 · fight · kai
    "You said it.": "Lo has dicho tú.", // 7 · fight · juno
    "How many people stay in the Veil if you shut it down?": "¿Cuánta gente se queda en el Velo si lo apagas?", // 7 · fight · kai
    "You do know. You always know. You're rounding it.": "Sí lo sabes. Tú siempre lo sabes. Lo estás redondeando.", // 7 · fight · kai
    "Millions.": "Millones.", // 7 · fight · juno
    "And then one of the two says the sentence that cannot be said.": "Y entonces uno de los dos dice la frase que no se puede decir.", // 7 · fight · note
    "And of course, it was *somebody else*. It's always somebody else.": "Y claro, ha sido *otro*. Siempre es otro.", // 7 · fight · other
    "That was in your voice, and very well done.": "Eso ha sido con vuestra voz, y muy bien imitada.", // 7 · fight · note
    "Well, write it down, then! You're terrific at it! \"Minor.\" Go on. \"Minor fault in the entire network.\" It's your word.": "¡Pues escríbelo! ¡Se te da de miedo! «Leve.» Venga. «Avería leve en toda la red.» Es tu palabra.", // 7 · fight · kai
    "I read it, {J}. I read it six years ago. It says \"minor,\" and underneath it says…": "Lo leí, {J}. Lo leí hace seis años. Pone «leve», y debajo pone…", // 7 · fight · kai
    "He stops. You can hear him swallow the rest. It does almost the same damage.": "Para. Se le oye tragarse el resto. Hace casi el mismo daño.", // 7 · fight · note
    "I read it, {J}. I read it six years ago. It says \"minor,\" and underneath it says your name, with both its Rs. It's written *beautifully*.": "Lo leí, {J}. Lo leí hace seis años. Pone «leve», y debajo pone tu nombre, con sus dos erres. Está escrito *precioso*.", // 7 · fight · kai
    "You don't hear things until it's too late.": "Sonó cuarenta segundos y la apagaste con la mano.", // 7 · fight · juno
    "She doesn't shout. It is worse.": "No grita. Es peor.", // 7 · fight · note
    "It went off, {K}. It went off at ten past four. It went off for…": "Sonó, {K}. Sonó a las cuatro y diez. Sonó…", // 7 · fight · juno
    "She stops. You can hear her swallow the rest. It does almost the same damage.": "Para. Se le oye tragarse el resto. Hace casi el mismo daño.", // 7 · fight · note
    "It went off, {K}. It went off at ten past four. It went off for forty seconds, and you switched it off with your own hand. It's in the log. I looked six years ago. I looked twice.": "Sonó, {K}. Sonó a las cuatro y diez. Sonó cuarenta segundos y la apagaste con la mano. Está en el registro. Lo miré hace seis años. Lo miré dos veces.", // 7 · fight · juno
    "On the other side of the door, somebody has stopped breathing.": "Al otro lado de la puerta, alguien ha dejado de respirar.", // 7 · fight · note
    "And you switched it off. It called you for forty seconds.": "Y tú la apagaste. Te llamó cuarenta segundos.", // 7 · fight · answer
    "You signed that it could fly. All I did was fall asleep.": "Tú firmaste que volaba. Yo solo me quedé dormido.", // 7 · fight · answer
    "You take the ship.": "Llévala tú.", // 7 · fight · answer
    "It is true. Both things are true.": "Es verdad. Las dos cosas son verdad.", // 7 · fight · note
    "{OTHER} doesn't answer. Takes a cup from the shelf. Looks for somewhere to put it, and carries it off.": "{OTHER} no contesta. Coge una taza de la repisa. Mira dónde ponerla, y se la lleva.", // 7 · fight · note
    "You get up from the chair.": "Te levantas de la silla.", // 7 · fight · note
    "The chair goes on turning, slowly. Neither of the two stops it.": "La silla se queda girando, despacio. Ninguno de los dos la para.", // 7 · fight · note
    "Say something.": "Di algo.", // 7 · fight · other
    "Say *something*.": "Que digas *algo*.", // 7 · fight · other
    "You don't want to go home. You never have. What you wanted was a ship with a chair!": "Tú no quieres volver a casa. Nunca has querido. ¡Tú lo que querías era una nave con una silla!", // 7 · fight · juno
    "{K} opens his mouth. He closes it. He looks at the floor of the bridge, where there are four new bolts next to four old ones.": "{K} abre la boca. La cierra. Mira el suelo del puente, donde hay cuatro tornillos nuevos al lado de cuatro viejos.", // 7 · fight · note
    "There are two chairs.": "Hay dos sillas.", // 7 · fight · kai
    "I know there are…": "Ya sé que hay…", // 7 · fight · juno
    "She came with one. I put in the second one.": "Venía con una. La segunda la puse yo.", // 7 · fight · kai
    "Before you asked me to come.": "Antes de que me pidieras venir.", // 7 · fight · kai
    "{J} looks at the bolts. She has swept them a thousand times. She had never asked why they were different.": "{J} mira los tornillos. Los ha barrido mil veces. Nunca había preguntado por qué eran distintos.", // 7 · fight · note
    "She doesn't say anything. There is nothing written for this.": "No dice nada. No hay nada escrito para esto.", // 7 · fight · note
    "Behind the door.": "Detrás de la puerta.", // 7 · behind · note
    "Nobody listen.": "No escuchéis.", // 7 · behind · hask
    "You're listening.": "Estás escuchando tú.", // 7 · behind · tikka
    "I am *cooking*.": "Estoy *cocinando*.", // 7 · behind · hask
    "There is nothing on the stove.": "No hay nada en el fuego.", // 7 · behind · note
    "You are listening.": "Eso es nuestro buzón.", // 7 · behind · fourteen
    "Linden has a hand on the lantern, closed very tight.": "Linden tiene la mano encima del farol, muy apretada.", // 7 · behind · note
    "If I let a little of this out, they'll both calm down.": "Si suelto un poco de esto, se calman los dos.", // 7 · behind · linden
    "And why do you not let it out?": "¿Y por qué no lo sueltas?", // 7 · behind · fourteen
    "Because this one was needed, sprout.": "Porque esta hacía falta, brote.", // 7 · behind · linden
    "Vashti is holding her pen. She looks at it. She puts it away.": "Vashti lleva la pluma en la mano. La mira. La guarda.", // 7 · behind · note
    "This isn't on record.": "Esto no consta.", // 7 · behind · vashti
    "…I believe that this one is not mine to hear.": "…Creo que esta no me toca oírla.", // 7 · behind · contact
    "He had never hung up out of politeness before.": "No había colgado nunca por educación.", // 7 · behind · note
    "The ship lurches. Something enormous has just wedged itself into her side.": "La nave se ladea. Algo enorme acaba de encajarse en el costado.", // 7 · board · note
    "Good afternoon. Am I interrupting?": "Buenas tardes. ¿Interrumpo?", // 7 · board · corvane
    "YES!": "¡SÍ!", // 7 · board · kai
    "I am so very sorry. May I board you?": "Cuánto lo siento. ¿Me permiten que los aborde?", // 7 · board · corvane
    "No!": "¡No!", // 7 · board · juno
    "It's just that I've already begun.": "Es que ya he empezado.", // 7 · board · corvane
    "A man in a red coat, with a careful mustache and a gold anchor. Behind him, through the window, his ship. It has grown. It has pieces stuck to it from every place that you have been through.": "Un hombre con abrigo rojo, bigote cuidado y un ancla de oro. Detrás, por el ventanal, su nave. Ha crecido. Lleva pegadas piezas de todos los sitios por los que habéis pasado.", // 7 · board · note
    "That is a girder from the belt.": "Eso es una viga del cinturón.", // 7 · board · fourteen
    "That is a shelf from the archive.": "Eso es un estante del archivo.", // 7 · board · fourteen
    "That is the gate of the garden.": "Eso es la puerta del jardín.", // 7 · board · fourteen
    "That is our mailbox.": "Eso es nuestro buzón.", // 7 · board · fourteen
    "He stole our *mailbox*!": "¡Que nos ha robado el *buzón*!", // 7 · board · kai
    "I picked it up. It was loose.": "Lo he recogido. Estaba suelto.", // 7 · board · corvane
    "I've come for the box. You told me the truth, and you have no idea how much that obliges a man. With that box, and a sufficiently large ship, a door can be held. *Open*. So that everybody gets through.": "Vengo a por la caja. Me dijeron ustedes la verdad, y no se imagina uno lo que eso obliga. Con ella y una nave bastante grande, se sujeta una puerta. *Abierta.* Para que pase todo el mundo.", // 7 · board · corvane
    "I built your engine. I followed the drawing. I tried it on a hull that I believed was empty, and I crossed.": "Hice su motor. Seguí el dibujo. Lo probé en un casco que tenía por vacío, y crucé.", // 7 · board · corvane
    "He adjusts a glove.": "Se ajusta un guante.", // 7 · board · note
    "It wasn't empty. His name was Perrin. He was a stoker. I don't know what time it is for him now. I wanted you to know. It seemed good manners to tell you in person.": "No estaba vacío. Se llamaba Perrin, era fogonero. Ya no sé qué hora será para él. Quería que lo supieran ustedes. Me ha parecido de buena educación decírselo en persona.", // 7 · board · corvane
    "Ivo has been told once that a passage was clear. He looks at the two of you, one after the other.": "A Ivo le dijeron una vez que un paso estaba libre. Os mira a los dos, primero a uno y luego al otro.", // 7 · board · note
    "They have all heard it.": "Lo han oído todos.", // 7 · board · note
    "You told me nothing, and I have thought about you a great deal. The people who don't answer me, I remember every one of them.": "Ustedes no me dijeron nada, y he pensado mucho en ustedes. A la gente que no me contesta la recuerdo toda.", // 7 · board · corvane
    "An airlock gives way, and a chair goes out through it. Not yours. The other one. It catches on the girder, outside, and stays there, spinning.": "Cede una esclusa, y por ella sale una silla. La vuestra no. La otra. Se queda enganchada en la viga, por fuera, dando vueltas.", // 7 · board · note
    "The chair.": "La silla.", // 7 · board · kai
    "Hold on!": "¡Agarraos!", // 7 · board · juno
    "You get it back. It is the first thing that they do together after the fight, and neither of them mentions it.": "La recuperáis. Es la primera cosa que hacen juntos después de la pelea, y ninguno lo comenta.", // 7 · board · note
    "Forgive me. I shall go out the way I came in.": "Disculpen. Salgo por donde he entrado.", // 7 · board · corvane
    "{OTHER} has gone aft. Ivo has sat down in the second seat before anybody could offer it.": "{OTHER} se ha ido a popa. Ivo se ha sentado en el segundo asiento antes de que se lo ofreciera nadie.", // 7 · seatA · note
    "Finally! Where's the turbo?": "¡Por fin! ¿Dónde está el turbo?", // 7 · seatA · ivo
    "There is no turbo.": "No hay turbo.", // 7 · seatA · fourteen
    "Then what do you *go fast* with?": "¿Y con qué *corréis*?", // 7 · seatA · ivo
    "Yes!": "¡Sí!", // 7 · seatA · me
    "…I was going to say \"to keep quiet.\" I have the flank.": "…Iba a decir «para callarme». Tengo el flanco.", // 7 · seatA · varga
    "The second seat is empty. I am only reporting it.": "El segundo asiento está vacío. Solo informo.", // 7 · seatA · fourteen
    "PASSAGE CLEAR! LAST ONE THROUGH PAYS!": "¡PASO LIBRE! ¡EL ÚLTIMO EN LLEGAR, PAGA!", // 7 · passage · lighthouse
    "It is a young voice, and very sure of itself. Ivo has gone white. His mouth moves at the same time as the voice.": "Es una voz joven y muy segura. Ivo se ha quedado blanco. La boca se le mueve a la vez que la voz.", // 7 · passage · note
    "That's me.": "Ese soy yo.", // 7 · passage · ivo
    "Is it clear?": "¿Está libre?", // 7 · passage · me
    "I said it to win. I said it, and there was somebody behind me.": "Lo dije para ganar. Lo dije, y detrás venía alguien.", // 7 · passage · ivo
    "It wasn't… It wasn't…": "No estaba… No estaba…", // 7 · passage · ivo
    "The passage is getting closer. There are marks on the walls, left by others. Ivo takes the ship's microphone. He opens the line to everybody.": "El paso se acerca. Hay marcas en las paredes, de otros. Ivo coge el micrófono de la nave. Abre la línea para todo el mundo.", // 7 · clear · note
    "This is Ivo. Passage *not* clear. I repeat. It's not clear. It wasn't clear then. DON'T FOLLOW MY VOICE!": "Aquí Ivo. Paso *no* libre. Repito. No está libre. No lo estaba entonces. ¡NO SIGÁIS MI VOZ!", // 7 · clear · ivo
    "His own voice gave out on the \"not.\" His hands are shaking, and he hasn't noticed.": "Se le ha ido la voz en el «no». Le tiemblan las manos y no se ha dado cuenta.", // 7 · clear · note
    "…Ah. It was you.": "…Ah. Eras tú.", // 7 · clear · corvane
    "He doesn't light any more beacons. And for a good while he doesn't fire.": "No enciende más faros. Y durante un buen rato no dispara.", // 7 · clear · note
    "Left.": "Izquierda.", // 7 · aft · other
    "Now up.": "Ahora arriba.", // 7 · aft · other
    "More.": "Más.", // 7 · aft · other
    "Only directions. Nothing else is said. The intercom stays open the whole time.": "Solo direcciones. No dice nada más. No se va del intercomunicador ni un segundo.", // 7 · aft · note
    "Corvane's hold opens. They don't fall: he lets them go one by one, with a light on in every capsule, so that they can be seen.": "La bodega de Corvane se abre. No caen: las suelta una a una, con una luz encendida en cada cápsula, para que se vean.", // 7 · receipt · note
    "Hask unfolds the paper. He reads it on the open line, very slowly, because he doesn't want to skip anything.": "Hask desdobla el papel. Lo lee por el canal abierto, muy despacio, porque no quiere saltarse nada.", // 7 · receipt · note
    "\"Received: half a freighter, in fair condition. Seven guests, in very good condition.\"": "«He recibido: media nave de carga, en regular estado. Siete huéspedes, en muy bueno.»", // 7 · receipt · hask
    "You kept it?": "¿Lo ha guardado?", // 7 · receipt · corvane
    "It said \"kindly do not lose it.\"": "Ponía «se ruega no perderlo».", // 7 · receipt · hask
    "Ivo unfolds the paper. He reads it on the open line, very slowly, which is not how he does things.": "Ivo desdobla el papel. Lo lee por el canal abierto, muy despacio, que no es como él hace las cosas.", // 7 · receipt · note
    "\"Received: one racing ship, in fair condition. One guest, in very good condition.\"": "«He recibido: una nave de carreras, en regular estado. Un huésped, en muy bueno.»", // 7 · receipt · ivo
    "The enormous ship stops firing.": "La nave enorme deja de disparar.", // 7 · receipt · note
    "A receipt is a receipt.": "Un recibo es un recibo.", // 7 · receipt · corvane
    "Seven capsules come out of the hold, slowly, in a line. Somebody has put a blanket on each one.": "Siete cápsulas salen por la bodega, despacio y en fila. Alguien les ha puesto una manta a cada una.", // 7 · receipt · note
    "One, two…": "Uno, dos…", // 7 · receipt · hask
    "He doesn't go on counting. He is smelling them.": "No sigue contando. Está oliendo.", // 7 · receipt · note
    "They are all here.": "Están todos.", // 7 · receipt · hask
    "There have been seven plates on the table since the day he came aboard. Tonight they get used.": "Hay siete platos puestos en la mesa desde el día que subió. Esta noche se usan.", // 7 · receipt · note
    "One capsule comes out of the hold, slowly. Somebody has put a blanket on it.": "Una cápsula sale por la bodega, despacio. Alguien le ha puesto una manta.", // 7 · receipt · note
    "Ivo presses his face against the glass.": "Ivo pega la cara al cristal.", // 7 · receipt · note
    "Hey. Hey, you came in last.": "Eh. Eh, que has llegado el último.", // 7 · receipt · ivo
    "He laughs. It isn't laughter.": "Se ríe. No es risa.", // 7 · receipt · note
    "I'm paying.": "Pago yo.", // 7 · receipt · ivo
    "Then he lets the others go. The ones that nobody has asked for.": "Entonces suelta las otras. Las que no ha pedido nadie.", // 7 · release · note
    "I'm carrying rather too much. I beg you to excuse me.": "Voy algo cargado. Les ruego que me disculpen.", // 7 · release · corvane
    "They go one way. He goes the other.": "Unas van hacia un lado. Él se va hacia el otro.", // 7 · release · note
    "They've got the light on! He left them with the light *on*!": "¡Llevan la luz puesta! ¡Las ha dejado con la luz *puesta*!", // 7 · release · kai
    "If he gets away, tomorrow he cuts another one. And the day after, another. We don't see those either, {K}. We never see those.": "Si se va, mañana corta otra. Y pasado, otra. A esos tampoco los vemos, {K}. Nunca los vemos.", // 7 · release · juno
    "Thank you. They weighed a great deal.": "Gracias. Pesaban muchísimo.", // 7 · picked · corvane
    "Perhaps he was talking about something else. He is gone.": "Quizá hablaba de otra cosa. Ya no está.", // 7 · picked · note
    "One of the capsules opens from the inside. Lilac crystal, and more eyes than you would expect. They look at every light on the panel, one at a time.": "Una de las cápsulas se abre desde dentro. Cristal lila, y más ojos de los que uno se espera. Miran todas las luces del panel, una por una.", // 7 · picked · note
    "Thank you for coming back for us.": "Gracias por volver a por nosotros.", // 7 · picked · thread
    "We haven't gone anywhere yet.": "Si todavía no nos hemos ido.", // 7 · picked · kai
    "Ah. You will have.": "Ah. Pues os iréis.", // 7 · picked · thread
    "One of the capsules opens from the inside. Two long antennae, and a lens over one eye. She goes past everybody without saying hello.": "Una de las cápsulas se abre desde dentro. Dos antenas largas, y una lente en un ojo. Pasa por delante de todos sin saludar.", // 7 · picked · note
    "Ooh, look at you. Who did this to you, eh?": "Uy, cómo estás tú. ¿Quién te ha hecho esto, eh?", // 7 · picked · tikka
    "She was asking the engine.": "Se lo preguntaba al motor.", // 7 · picked · note
    "Eleven.": "Once.", // 7 · picked · fourteen
    "Then eleven more plates.": "Pues once platos más.", // 7 · picked · hask
    "The capsules stay behind. They go out, very far away, one by one.": "Las cápsulas se quedan atrás. Se apagan, muy lejos, una a una.", // 7 · chased · note
    "Nobody had asked.": "No lo había preguntado nadie.", // 7 · chased · note
    "Hask takes off his apron. He folds it, and he puts it away.": "Hask se quita el delantal. Lo dobla, y lo guarda.", // 7 · chased · note
    "May I defend myself?": "¿Y qué les digo?", // 7 · defend · corvane
    "Corvane's bridge. Wood, bronze, and a table laid for thirty-two, with its napkins. Nobody has used it. On the wall, thirty-two names of ships, by date.": "El puente de Corvane. Madera, bronce y una mesa puesta para treinta y dos, con sus servilletas. No la ha usado nadie. En la pared, treinta y dos nombres de naves, por fecha.", // 7 · tea · note
    "I would offer you something. I have nothing but tea.": "Les ofrecería algo. No tengo más que té.", // 7 · tea · corvane
    "Who were they?": "¿Quiénes eran?", // 7 · tea · juno
    "My fleet. They followed a voice.": "Mi flota. Siguieron una voz.", // 7 · tea · corvane
    "He sets out the cups.": "Pone las tazas.", // 7 · tea · note
    "I arrived the next day. I looked through a porthole. They were all very still. I made out the report. I wrote \"no survivors,\" I signed it, and I started picking up, because somebody has to pick up.": "Llegué al día siguiente. Miré por una ventanilla. Estaban todos muy quietos. Hice el parte. Puse «sin supervivientes», firmé y empecé a recoger, porque alguien tiene que recoger.", // 7 · tea · corvane
    "The tea runs over the edge of the cup. He goes on pouring.": "El té se sale de la taza. Sigue echando.", // 7 · tea · note
    "I was on the ninth hull when one of them moved.": "Iba por el noveno casco cuando uno se movió.", // 7 · tea · corvane
    "Nobody says anything. He puts the lid back on the teapot.": "Nadie dice nada. Le pone la tapa a la tetera.", // 7 · tea · note
    "And why don't you wake them up?": "¿Y por qué no los despierta?", // 7 · tea · kai
    "And what do I tell them?": "¿Y qué les digo?", // 7 · tea · corvane
    "{J} doesn't look up from the table.": "{J} no levanta la vista de la mesa.", // 7 · tea · note
    "He can't stay here on his own, with the table laid.": "No se puede quedar aquí solo, con la mesa puesta.", // 7 · tea · kai
    "There are people on board who lost their own because of this. Who explains it to them? You?": "Hay gente a bordo que ha perdido a los suyos por esto. ¿Quién se lo explica? ¿Tú?", // 7 · tea · juno
    "Get your coat. You're going to have to talk to them.": "Coja el abrigo. Va a tener que hablar con ellos.", // 7 · tea · answer
    "Come with us. And bring the cups.": "Venga con nosotros. Y se trae las tazas.", // 7 · tea · answer
    "Stay with them. Wake them up.": "Quédese con ellos. Despiértelos.", // 7 · tea · answer
    "They're yours. You wake them up.": "Son los suyos. Despiértelos usted.", // 7 · tea · answer
    "He is carrying the report, folded. At the table, {OTHER} reads it out loud. Name by name. Thirty-two.": "Lleva encima el parte, doblado. En la mesa, {OTHER} lo lee en voz alta. Nombre a nombre. Treinta y dos.", // 7 · tea · note
    "Present.": "Presente.", // 7 · tea · corvane
    "He says it himself, for each of them. By the twentieth nobody can hear him.": "Lo dice él, por cada uno. En el veinte ya no se le oye.", // 7 · tea · note
    "\"*Constancy*.\"": "«*Constancia*.»", // 7 · tea · juno
    "Afterwards he does the dishes. The plates, the glasses and everybody's cups. He counts them twice.": "Después friega. Los platos, los vasos y las tazas de todo el mundo. Los cuenta dos veces.", // 7 · tea · note
    "How many do you make it?": "¿Cuántos le salen?", // 7 · tea · fourteen
    "Thirty-two.": "Treinta y dos.", // 7 · tea · corvane
    "There are not thirty-two of us.": "No somos treinta y dos.", // 7 · tea · fourteen
    "In the morning, perhaps. When I've cleared up.": "Por la mañana, quizá. Cuando haya recogido.", // 7 · tea · corvane
    "You can see him through the window as you leave. He is standing in front of the first capsule, with his hand on the catch. He doesn't move it. He doesn't take it away either.": "Se le ve por el ventanal mientras os alejáis. Está delante de la primera cápsula, con la mano en el cierre. No la mueve. Tampoco la quita.", // 7 · tea · note
    "The way out is all the way down. Somebody has got here before us.": "Se sale por abajo del todo. Alguien ha llegado antes que nosotros.", // 7 · thorns · fourteen
    "Thorns, from wall to wall. They draw aside before you reach them. They brush the left wing, where one of them already is, like somebody checking something.": "Espinos, de pared a pared. Se apartan antes de que lleguéis. Rozan el ala izquierda, donde ya está el suyo, como quien comprueba algo.", // 7 · thorns · note
    "Thorns, from wall to wall.": "Espinos, de pared a pared.", // 7 · thorns · note
    "The noise goes to the door.": "El ruido va a la puerta.", // 7 · thorns · sorrel
    "Are you helping us or getting in our way?": "¿Nos ayuda o nos estorba?", // 7 · thorns · kai
    "I close it. It's what I do.": "Lo cierro. Es lo que hago.", // 7 · thorns · sorrel
    "Thorns, from wall to wall, with a gap in the middle. It looks as if somebody had stopped halfway.": "Espinos, de pared a pared, con un hueco en medio. Parece que alguien se paró a la mitad.", // 7 · thorns · note
    "It is closed from this side. Whoever closed it is *in here*.": "Está cerrado por este lado. Quien lo cerró está *aquí dentro*.", // 7 · thorns · fourteen
    "What is that noise?": "¿Qué es ese ruido?", // 7 · near · okoro
    "A heart. Seventy-two beats a minute.": "Un corazón. Setenta y dos por minuto.", // 7 · near · fourteen
    "The one we are in.": "De donde estamos.", // 7 · near · fourteen
    "Listen. It swallowed us. It hasn't *done* anything to us.": "Oye. Nos ha tragado. No nos ha *hecho* nada.", // 7 · heart · kai
    "It swallowed a station.": "Se ha tragado una estación.", // 7 · heart · juno
    "Yeah. With the light on.": "Ya. Con la luz encendida.", // 7 · heart · kai
    "It lets you go. On your way out, it coughs. Three more capsules come out. They have no name on them.": "Os deja ir. Al salir, tose. Salen tres cápsulas más. No llevan nombre.", // 7 · spared · note
    "Three. In very good condition.": "Hace nueve minutos. En la bodega.", // 7 · spared · fourteen
    "It stops. The red light stops with it. The silence is much larger than the room was.": "Se para. La luz roja se para con él. El silencio es mucho más grande que la habitación.", // 7 · killed · note
    "It has stopped, behind us.": "Se ha parado detrás de nosotros.", // 7 · killed · celestia
    "Who has?": "¿Quién?", // 7 · killed · me
    "The other one. It is with her. I don't know if it's eating.": "El otro. Está con ella. No sé si está comiendo.", // 7 · killed · celestia
    "She closes her eyes.": "Cierra los ojos.", // 7 · killed · note
    "Nobody has laid the table for a meal, and yet the galley is empty and there are sixteen plates on it, because somebody has put them out anyway. Everybody has had dinner wherever they were.": "Nadie ha puesto la mesa para cenar, y aun así la cocina está vacía y hay dieciséis platos, porque alguien los ha puesto de todos modos. Cada uno ha cenado donde estaba.", // 7 · plates · note
    "Dinner was ready at 14:27. I wish to report that it is still ready.": "La cena estaba lista a las 14:27. Informo de que sigue lista.", // 7 · plates · fourteen
    "Okoro goes through the ship with the strip in her hand. She doesn't ask anything. She stops at the door of the bridge.": "Okoro recorre la nave con la tira en la mano. No pregunta nada. Se para en la puerta del puente.", // 7 · letters · note
    "There is a boat drawn in the mist on a window.": "Hay un barco dibujado en el vaho de una ventana.", // 7 · letters · note
    "There is the shower schedule, with \"Marrow\" written twice and corrected once.": "Está la lista de turnos de la ducha, con «Marrow» escrito dos veces y corregido una.", // 7 · letters · note
    "There is Fourteen, writing the log in square letters.": "Está Fourteen, escribiendo el diario con letra cuadrada.", // 7 · letters · note
    "She compares them. It doesn't take her any time at all.": "Compara. No tarda nada.", // 7 · letters · note
    "I've been looking for this for a shift a hundred years long.": "Llevo un turno de cien años buscando esto.", // 7 · letters · okoro
    "So now what?": "¿Y ahora qué?", // 7 · letters · kai
    "And now what?": "¿Y ahora qué?", // 7 · letters · fourteen
    "Now I'd like to know whether they did the right thing.": "Ahora me gustaría saber si hizo bien.", // 7 · letters · okoro
    "She stays on her feet, next to the empty chair.": "Se queda de pie, al lado de la silla libre.", // 7 · letters · note
    "I closed a door once, and I was told I'd done the right thing. It was no use to me. I was told by people who weren't there.": "Yo cerré una puerta una vez, y me dijeron que había hecho bien. No me sirvió de nada. Me lo dijo gente que no había estado allí.", // 7 · letters · okoro
    "What would you do?": "¿Usted qué haría?", // 7 · letters · kai
    "Count them.": "Contarlos.", // 7 · letters · okoro
    "She hands over the strip.": "Le da la tira.", // 7 · letters · note
    "Before. Not after.": "Antes, no después.", // 7 · letters · okoro
    "The ship, with the lights off. You are on the bridge. {OTHER} is in the hold, with the box.": "La nave, a oscuras. Estás en el puente. {OTHER} está en la bodega, con la caja.", // 7 · line · note
    "Yeah. I know. I know.": "Ya. Ya lo sé. Ya lo sé.", // 7 · line · kai
    "He runs a hand over his face.": "Se pasa la mano por la cara.", // 7 · line · note
    "Tell her.": "Díselo a ella.", // 7 · line · kai
    "It changes faces. Now it is wearing {J}'s. She is embarrassed.": "Cambia de cara. Ahora lleva la de {J}. Tiene vergüenza.", // 7 · line · note
    "{K}, about before. No.": "{K}, lo de antes. No.", // 7 · line · devourer
    "{K}. About before. No.": "{K}. Lo de antes. No.", // 7 · line · devourer
    "{K} looks at the visor. He looks at the door.": "{K} mira el visor. Mira la puerta.", // 7 · line · note
    "Fourteen. When did she say that?": "Fourteen. ¿Cuándo ha dicho eso?", // 7 · line · kai
    "Nine minutes ago. In the hold. To the wall. She is on her fourth version.": "Hace nueve minutos. En la bodega. A la pared. Lleva cuatro versiones.", // 7 · line · fourteen
    "One of them is his.": "Una es suya.", // 7 · line · juno
    "It changes faces. Now it is wearing {K}'s, and he isn't smiling.": "El Devorador cambia de cara. Es la de {K}, y no está sonriendo.", // 7 · line · note
    "Old girl, you tell her. It comes out wrong when I do it.": "Vieja, díselo tú. Que a mí me sale mal.", // 7 · line · devourer
    "And then its own, that isn't anybody's. It takes a little longer than usual to go dark.": "Y se apaga. Celestia está en el pasillo, sentada en el suelo al lado del intercomunicador.", // 7 · line · note
    "{J} goes on looking at the visor until it goes dark.": "{J} se queda mirando el visor hasta que se apaga.", // 7 · line · note
    "Fourteen. Who did he say that to?": "Fourteen. ¿A quién le ha dicho eso?", // 7 · line · juno
    "To the engine. Nine minutes ago. The engine has not said anything.": "Al motor. Hace nueve minutos. El motor no ha dicho nada.", // 7 · line · fourteen
    "I was going to tell you myself.": "Se lo iba a decir yo.", // 7 · line · fourteen
    "It stays there for the whole twenty seconds. It goes dark.": "Se queda ahí los veinte segundos. Se apaga.", // 7 · line · note
    "Celestia is in the corridor, sitting on the floor next to the intercom. Nobody has seen her.": "Celestia está en el pasillo, sentada en el suelo al lado del intercomunicador. No la ha visto nadie.", // 7 · goodnight · note
    "Good night.": "Buenas noches.", // 7 · goodnight · celestia
    "The intercom makes a very small noise.": "El intercomunicador hace un ruido muy pequeño.", // 7 · goodnight · note
    "Fourteen was at the corner.": "Fourteen estaba en la esquina.", // 7 · goodnight · note
    "It is answering you.": "Le está contestando.", // 7 · goodnight · fourteen
    "When it hangs up, it doesn't hang up right away. It stays for a moment, waiting, just in case.": "Cuando cuelga, no cuelga enseguida. Se queda esperando un momento, por si acaso.", // 7 · goodnight · celestia
    "She gets up, and smooths her cape.": "Se levanta, y se alisa la capa.", // 7 · goodnight · note
    "I have written one letter a year, and I haven't sent any. I know what that moment is.": "Yo he escrito una carta al año, y no he mandado ninguna. Sé lo que es ese momento.", // 7 · goodnight · celestia
    "Does it make a noise?": "¿Hace ruido?", // 7 · goodnight · fourteen
    "Very little.": "Muy poco.", // 7 · goodnight · celestia
    "Are you going to write it down?": "¿Va a apuntarlo?", // 7 · goodnight · celestia
    "Fourteen looks at the notebook. He closes it.": "No mira a nadie: mira la silla.", // 7 · goodnight · note
    "There is no next call. The red ship reaches the bottom. Ahead is the last door. It has no lock and no sign, and it doesn't ask for anything. It is ajar, and light is coming through the crack.": "No hay siguiente llamada. La nave roja llega al fondo. Delante está la última puerta. No tiene cerradura ni letrero, y no pide nada. Está entornada, y por la rendija sale luz.", // 7 · door · note
    "Something can be heard.": "Se oye algo.", // 7 · door · note
    "At first it sounds like rain. It isn't rain. It is voices. Thousands, millions. Somebody laughs. Somebody asks where the keys are. Somebody says to buy bread.": "Al principio parece lluvia. No es lluvia. Son voces. Miles, millones. Alguien se ríe. Alguien pregunta por unas llaves. Alguien dice que compren pan.", // 7 · door · note
    "They haven't heard so many people talking at once since all this began.": "No han oído hablar a tanta gente junta desde que empezó la historia.", // 7 · door · note
    "They don't know anything.": "No saben nada.", // 7 · door · juno
    "It is 14:26.": "Son las 14:26.", // 7 · door · fourteen
    "14:27. How many?": "Las 14:27. ¿Cuántos?", // 7 · backokoro · okoro
    "Good. All of them. Again.": "Bien. Todos. Otra vez.", // 7 · backokoro · okoro
    "That was a very dignified ending. I speak as a professional.": "Ha sido un final muy digno. Lo digo como profesional.", // 7 · backcorvane · corvane
    "That one doesn't count. We were winning.": "Ese no cuenta. Íbamos ganando.", // 7 · backivo · ivo
    "It is 14:27. You are still angry. That has not gone back.": "Son las 14:27. Seguís enfadados. Eso no ha vuelto atrás.", // 7 · backfourteen · fourteen
    "It is 14:27. We are in a place that is called a place, period.": "Son las 14:27. Estamos en un sitio que se llama lugar y punto.", // 7 · backany · fourteen
    "The inside of a mouth. This is where all the roads fold up: above there is a sea, below, a piece of the belt, and to one side, very far away, a dock with its lights on.": "La boca del Devorador por dentro. Aquí se pliegan todos los caminos: arriba hay un mar, abajo un trozo del cinturón, y a un lado, muy lejos, un muelle encendido.", // 8 · minute · note
    "And voices. The entire network, out loud.": "Y voces. La red entera, sonando.", // 8 · minute · note
    "It's 14:26.": "Son las 14:26.", // 8 · minute · juno
    "And how long have we got?": "¿Y cuánto nos queda?", // 8 · minute · kai
    "One minute.": "Un minuto.", // 8 · minute · fourteen
    "One *minute*?!": "¡¿Un *minuto*?!", // 8 · minute · kai
    "It has been like that since we came in. It is very long in here.": "Lleva así desde que hemos entrado. Aquí dentro es muy largo.", // 8 · minute · fourteen
    "Fine?": "¿Bien?", // 8 · minute · network
    "Fine. You?": "Bien. ¿Y tú?", // 8 · minute · network
    "Fine.": "Bien.", // 8 · minute · network
    "No, the key's under the flowerpot. The *other* flowerpot.": "Que no, que la llave está debajo de la maceta. La *otra* maceta.", // 8 · minute · network
    "And buy bread.": "Y compra pan.", // 8 · minute · network
    "I told them that the most sent message in the galaxy was \"fine.\"": "Les dije que el mensaje más enviado de la galaxia era «bien».", // 8 · minute · vashti
    "She doesn't look for the book.": "No busca el libro.", // 8 · minute · note
    "I had never heard anybody say it.": "No había oído a nadie decirlo.", // 8 · minute · vashti
    "Was it always like this?": "¿Siempre era así?", // 8 · minute · linden
    "Was what?": "¿El qué?", // 8 · minute · kai
    "The noise.": "El ruido.", // 8 · minute · linden
    "{K} doesn't know what to answer. He had never noticed that there was any noise.": "{K} no sabe qué contestar. No se había dado cuenta de que hubiera ruido.", // 8 · minute · note
    "One of the voices is familiar.": "Una de las voces es conocida.", // 8 · dated · note
    "The two of them go very still.": "Los dos hermanos se quedan quietos.", // 8 · dated · note
    "That's us.": "Somos nosotros.", // 8 · dated · kai
    "We're on the dock. We're about to go in.": "Estamos en el muelle. Vamos a entrar.", // 8 · dated · juno
    "Don't go in!": "¡No entréis!", // 8 · dated · kai
    "He grabs the microphone. He grabs it upside down.": "Coge el micrófono. Lo coge al revés.", // 8 · dated · note
    "Hey! You two! Don't go into the gate! Into *any* gate!": "¡Eh! ¡Vosotros! ¡No entréis en la puerta! ¡En *ninguna* puerta!", // 8 · dated · kai
    "For a general warning, a report has to be filled in.": "Para dar un aviso general hay que rellenar un parte.", // 8 · dated · fourteen
    "Then fill it in!": "¡Pues rellénalo!", // 8 · dated · kai
    "\"Fault in the gates. The entire network.\"": "«Avería en las puertas. Toda la red.»", // 8 · dated · fourteen
    "He writes fast. He sends it.": "Escribe deprisa. Lo manda.", // 8 · dated · note
    "It has arrived.": "Ha llegado.", // 8 · dated · fourteen
    "It is on file as rejected.": "Consta como rechazado.", // 8 · dated · fourteen
    "Because of the date.": "Por la fecha.", // 8 · dated · juno
    "A fault cannot be reported before it happens.": "No se puede dar parte de una avería antes de que ocurra.", // 8 · dated · fourteen
    "Okoro has come out of the galley. She has the cup in her hand.": "Okoro ha salido de la cocina. Lleva la taza en la mano.", // 8 · dated · note
    "I received that report.": "Ese parte lo recibí yo.", // 8 · dated · okoro
    "At 14:19. It had no sender. The gates were logging faults that hadn't happened yet.": "A las 14:19. No traía remite. Las puertas estaban registrando averías que todavía no habían ocurrido.", // 8 · dated · okoro
    "Her voice is the one she had that day.": "Se le ha quedado la voz de aquel día.", // 8 · dated · note
    "I read it out loud to the whole sector.": "Lo leí en voz alta para todo el sector.", // 8 · dated · okoro
    "And did it do any good?": "¿Y sirvió de algo?", // 8 · dated · juno
    "Six hundred ships didn't go in.": "Seiscientas naves no entraron.", // 8 · dated · okoro
    "Six hundred ships heard half of it.": "Seiscientas naves lo oyeron a medias.", // 8 · dated · okoro
    "{ME} looks at the floor.": "{ME} mira al suelo.", // 8 · dated · note
    "And us?": "¿Y nosotros?", // 8 · dated · kai
    "You two were on an exploding dock.": "Ustedes estaban en un muelle que explotaba.", // 8 · dated · okoro
    "In the corner of the visor there is a notice that has been there since the first day. Nobody has taken it down.": "En la esquina del visor hay un aviso que lleva ahí desde el primer día. Nadie lo ha quitado.", // 8 · callback · note
    "HASK. \"CALL ME AFTER THE GATE.\"": "HASK. «LLAMADME AL PASAR LA PUERTA.»", // 8 · callback · note
    "1 MISSED CALL. HASK.": "1 LLAMADA PERDIDA. HASK.", // 8 · callback · note
    "{K} lowers his voice.": "{K} baja la voz.", // 8 · callback · note
    "{J}. There's a network.": "{J}. Hay red.", // 8 · callback · kai
    "It rings. Once. Twice.": "Suena. Una vez. Dos.", // 8 · callback · note
    "Hask is in the doorway, with his apron on. Nobody has ever moved so slowly on this ship.": "Hask está en la puerta, con el delantal puesto. No se había movido nadie tan despacio en esta nave.", // 8 · callback · note
    "He's next to the radio.": "Está al lado de la radio.", // 8 · callback · hask
    "How do you…? Right.": "¿Cómo lo…? Claro.", // 8 · callback · kai
    "He's just put out two plates. He's wiped his hands. He's going to say you're late.": "Acaba de poner dos platos. Se ha limpiado las manos. Va a decir que llegáis tarde.", // 8 · callback · hask
    "Does he pick up?": "¿Lo coge?", // 8 · callback · juno
    "Hask looks at his right hand. He opens it, and he closes it.": "Hask se mira la mano derecha. La abre y la cierra.", // 8 · callback · note
    "I woke up with my hand on the receiver. I thought it was from waiting.": "Me desperté con la mano en el auricular. Pensaba que era de esperar.", // 8 · callback · hask
    "I was picking it up.": "Lo estaba cogiendo.", // 8 · callback · hask
    "He always picks up.": "Siempre lo coge.", // 8 · callback · kai
    "It goes on ringing, very low, under everything else.": "Sigue sonando, muy bajito, por debajo de todo lo demás.", // 8 · callback · note
    "The notice stays in the corner.": "El aviso se queda en la esquina.", // 8 · callback · note
    "Leave it. What were we going to say to him?": "Déjalo. ¿Qué le íbamos a decir?", // 8 · callback · me
    "The bridge. The two chairs. They both sit down, because somebody has to fly.": "El puente. Las dos sillas. Se sientan los dos, porque hay que pilotar.", // 8 · together · note
    "How long had you known?": "¿Desde cuándo lo sabías?", // 8 · together · kai
    "Since the first day.": "Desde el primer día.", // 8 · together · juno
    "Me too.": "Yo también.", // 8 · together · kai
    "You can hear the network. Somebody, somewhere, is laughing at a very bad joke.": "Se oye la red. Alguien, en alguna parte, se ríe de un chiste muy malo.", // 8 · together · note
    "And why didn't you tell me?": "¿Y por qué no me lo dijiste?", // 8 · together · kai
    "Because you were going to tell me it was nothing. Why didn't you?": "Porque me ibas a decir que no pasaba nada. ¿Y tú?", // 8 · together · juno
    "Because you were going to ask me how much.": "Porque me ibas a preguntar cuánto.", // 8 · together · kai
    "{K} opens his jacket. Between the lining and the cloth, behind the button that is a different color, there is a piece of paper folded in eight. The folds have nearly worn through.": "{K} se abre la chaqueta. Entre el forro y la tela, detrás del botón de otro color, hay un papel doblado en ocho. Está muy gastado por los dobleces.", // 8 · together · note
    "{K} opens his jacket. Between the lining and the cloth, where the button is missing, there is a piece of paper folded in eight. The folds have nearly worn through.": "{K} se abre la chaqueta. Entre el forro y la tela, donde le falta el botón, hay un papel doblado en ocho. Está muy gastado por los dobleces.", // 8 · together · note
    "I tore it out of the file. Before anybody else could read it.": "Lo arranqué del expediente. Antes de que lo leyera nadie más.", // 8 · together · kai
    "INSPECTION. FAULT: MINOR. — {J} Marrow.": "REVISIÓN. AVERÍA: LEVE. — {J} Marrow.", // 8 · together · note
    "{J} looks at it. She looks at her brother. She gets up, opens the chart drawer, takes the bottom out of the drawer and, from underneath it, a strip of paper.": "{J} lo mira. Mira a su hermano. Se levanta, abre el cajón de los mapas, saca el fondo del cajón y, de debajo, una tira de papel.", // 8 · together · note
    "04:10. ALARM. 40 SECONDS. SILENCED BY HAND.": "04:10. ALARMA. 40 SEGUNDOS. SILENCIADA A MANO.", // 8 · together · note
    "I wiped it from the log. I kept the copy.": "Lo borré del registro. Me quedé la copia.", // 8 · together · juno
    "I don't know why I kept the copy.": "No sé por qué me quedé la copia.", // 8 · together · juno
    "You put down that it never went off.": "Pusiste que no había sonado.", // 8 · together · kai
    "I put down that it wasn't on file.": "Puse que no constaba.", // 8 · together · juno
    "The two pieces of paper, side by side, on top of the panel.": "Los dos papeles, juntos, encima del panel.", // 8 · together · note
    "That's been in my jacket for six years.": "Seis años lleva esto en mi chaqueta.", // 8 · together · kai
    "I've washed it for you. Twelve times.": "Te la he lavado yo. Doce veces.", // 8 · together · juno
    "…And what did you think it was?": "…¿Y qué pensabas que era?", // 8 · together · kai
    "I knew what it was.": "Sabía lo que era.", // 8 · together · juno
    "She dries her face with her sleeve.": "Se seca la cara con la manga.", // 8 · together · note
    "I washed it carefully.": "La lavaba con cuidado.", // 8 · together · juno
    "Fourteen has been in the doorway for a while. He has something in his hand.": "Fourteen lleva un rato en la puerta. Tiene una cosa en la mano.", // 8 · together · note
    "May I?": "¿Me dejáis?", // 8 · together · fourteen
    "He puts the two sheets together, lines up the edges with great care, and staples them.": "Junta las dos hojas, iguala los bordes con mucho cuidado y las grapa.", // 8 · together · note
    "There. It is a form with two signatures.": "Ya está. Es un formulario con dos firmas.", // 8 · together · fourteen
    "He looks at it.": "Lo mira.", // 8 · together · note
    "Number twelve. It was withdrawn because, when something went wrong, nobody knew which of the two to call.": "El doce. Lo retiraron porque, cuando algo salía mal, no se sabía a cuál de los dos llamar.", // 8 · together · fourteen
    "And which one were they supposed to call?": "¿Y a cuál había que llamar?", // 8 · together · juno
    "I would have called both.": "Yo habría llamado a los dos.", // 8 · together · fourteen
    "They fly. They tell each other what is needed.": "Pilotan. Se dicen lo justo.", // 8 · apart · note
    "Got it.": "Ya.", // 8 · apart · me
    "You get up to make coffee, and when you come back there is a folded piece of paper on your chair. {OTHER} isn't there.": "Te levantas a por café, y cuando vuelves hay un papel doblado en tu silla. {OTHER} no está.", // 8 · apart · note
    "And underneath, in pencil: it wasn't on file anywhere. you can throw it away now.": "Y debajo, a lápiz: no constaba en ningún sitio. ya puedes tirarlo.", // 8 · apart · note
    "And underneath, in pencil: nobody's read it. only me. sorry.": "Y debajo, a lápiz: no lo ha leído nadie. solo yo. perdona.", // 8 · apart · note
    "Fourteen is in the doorway, with the stapler. He looks at the empty chair. He puts it away.": "Fourteen está en la puerta, con la grapadora. Mira la silla vacía. Se la guarda.", // 8 · apart · note
    "I am next door.": "Estoy al lado.", // 8 · nextdoor · contact
    "We know.": "Ya lo sabemos.", // 8 · nextdoor · me
    "I have spent years looking for whoever signed that. I followed that signature through every archive I found. It cost me…": "Llevo años buscando a quien firmó aquello. Seguí esa firma por todos los archivos que encontré. Me costó…", // 8 · nextdoor · contact
    "He doesn't say how much.": "No dice cuánto.", // 8 · nextdoor · note
    "I wanted to ask them why they did it.": "Quería preguntarle por qué lo hizo.", // 8 · nextdoor · contact
    "You have not signed yet. I cannot ask you.": "Todavía no habéis firmado. No os lo puedo preguntar.", // 8 · nextdoor · contact
    "His ears go down.": "Baja las orejas.", // 8 · nextdoor · note
    "And I have realized that I do not need to anymore.": "Y me he dado cuenta de que ya no me hace falta.", // 8 · nextdoor · contact
    "You can open it. I looked the other way for a while, so that you would not say that I do not trust you.": "Podéis abrirla. Yo he mirado hacia otro lado un rato, para que no dijerais que no confío en vosotros.", // 8 · nextdoor · contact
    "Her name is Nyx. Tell her that we have varnished the chair.": "Se llama Nyx. Decidle que le hemos barnizado la silla.", // 8 · nextdoor · contact
    "It opens. She yawns, with a great many teeth. She looks at the visor.": "Se abre. Bosteza, con muchos dientes. Mira el visor.", // 8 · nextdoor · note
    "And who's that, all stiff? He's got the clasp on backward.": "¿Y ese, tan tieso? Lleva el broche al revés.", // 8 · nextdoor · nyx
    "Yes. I know.": "Sí. Ya lo sé.", // 8 · nextdoor · contact
    "Nobody has ever seen him so sad, or so happy.": "Nadie lo ha visto nunca tan triste, ni tan contento.", // 8 · nextdoor · note
    "Fourteen has the notebook open at the first page. He picks up the intercom of the whole ship.": "Fourteen tiene el cuaderno abierto por la primera página. Coge el intercomunicador de toda la nave.", // 8 · roll · note
    "Crew list. It is not to count you. It is that I want to hear you.": "Lista de tripulación. No es para contaros. Es que quiero oíros.", // 8 · roll · fourteen
    "Before that. Is there something you two want to tell us?": "Antes de eso. ¿Hay algo que nos queráis decir?", // 8 · roll · hask
    "It will be in the log. In the gap.": "Constará en el diario. En el hueco.", // 8 · roll · fourteen
    "I've left the soup on low. Don't be long.": "He dejado la sopa a fuego bajo. No tardéis.", // 8 · roll · hask
    "Hask. …I said it louder.": "Hask. …Lo he dicho más alto.", // 8 · roll · fourteen
    "To the engine.": "Al motor.", // 8 · roll · note
    "*Now*, honey. All of it.": "*Ahora* sí, cariño. Todo.", // 8 · roll · tikka
    "She realizes that they can hear her.": "Se da cuenta de que la oyen.", // 8 · roll · note
    "…The whole inventory, I mean.": "…Todo el inventario, digo.", // 8 · roll · tikka
    "Tikka. …I said it louder.": "Tikka. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I'm going in front. And this time I'm looking back.": "Voy delante. Y esta vez miro atrás.", // 8 · roll · ivo
    "Ivo.": "Ivo.", // 8 · roll · fourteen
    "Ivo. …I said it louder.": "Ivo. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Congratulations.": "Enhorabuena.", // 8 · roll · thread
    "Sorry. Good luck.": "Perdón. Suerte.", // 8 · roll · thread
    "Seventh Thread.": "Seventh Thread.", // 8 · roll · fourteen
    "Seventh Thread. …I said it louder.": "Seventh Thread. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I've opened the lantern. One seed. Breathe.": "He abierto el farol. Una semilla. Respirad.", // 8 · roll · linden
    "Linden.": "Linden.", // 8 · roll · fourteen
    "Linden. …I said it louder.": "Linden. …Lo he dicho más alto.", // 8 · roll · fourteen
    "It's on the house. Don't make me say it twice.": "Invita la casa. No me lo hagan repetir.", // 8 · roll · odile
    "Odile.": "Odile.", // 8 · roll · fourteen
    "Odile. …I said it louder.": "Odile. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Behind me.": "Detrás de mí.", // 8 · roll · bram
    "Bram. …I said it louder.": "Bram. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I'm afraid. Half of it is yours. It's bearable.": "Tengo miedo. La mitad es vuestro. Es soportable.", // 8 · roll · caelis
    "Caelis.": "Caelis.", // 8 · roll · fourteen
    "Caelis. …I said it louder.": "Caelis. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I don't know what's going to happen.": "No sé lo que va a pasar.", // 8 · roll · lisa
    "I have no *idea*!": "¡No tengo ni *idea*!", // 8 · roll · lisa
    "Lisa Park.": "Lisa Park.", // 8 · roll · fourteen
    "Lisa Park. …I said it louder.": "Lisa Park. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I have no source for this. I say it all the same: you can do it.": "No tengo ninguna fuente. Lo digo igual: podéis.", // 8 · roll · vashti
    "Vashti.": "Vashti.", // 8 · roll · fourteen
    "Vashti. …I said it louder.": "Vashti. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I'll touch it.": "Lo toco yo.", // 8 · roll · setsu
    "Setsu.": "Setsu.", // 8 · roll · fourteen
    "Setsu. …I said it louder.": "Setsu. …Lo he dicho más alto.", // 8 · roll · fourteen
    "You are going to get out of here.": "Vais a salir de aquí.", // 8 · roll · eventide
    "He doesn't add \"probably.\"": "No añade «probablemente».", // 8 · roll · note
    "Eventide.": "No lo sé.", // 8 · roll · fourteen
    "Eventide. …I said it louder.": "Eventide. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Protection granted. No form.": "Protección concedida. Sin formulario.", // 8 · roll · imani
    "Imani.": "Imani.", // 8 · roll · fourteen
    "Imani. …I said it louder.": "Imani. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Excellencies, no! *Friends!* I am scared to death.": "¡Excelencias, no! *¡Amigos!* Estoy muerto de miedo.", // 8 · roll · leandro
    "Leandro.": "Leandro.", // 8 · roll · fourteen
    "Leandro. …I said it louder.": "Leandro. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Going.": "Voy.", // 8 · roll · varga
    "Varga.": "Varga.", // 8 · roll · fourteen
    "Varga. …I said it louder.": "Varga. …Lo he dicho más alto.", // 8 · roll · fourteen
    "I've opened a box. *One.* I'll tell you later.": "He abierto una caja. *Una.* Luego os cuento.", // 8 · roll · nyx
    "Nyx.": "Nyx.", // 8 · roll · fourteen
    "Nyx. …I said it louder.": "Nyx. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Could we all be quiet for a moment, please? It's listening.": "¿Podemos callarnos todos un momento, por favor? Está escuchando.", // 8 · roll · celestia
    "Celestia.": "No lo sé.", // 8 · roll · fourteen
    "Celestia. …I said it louder.": "Celestia. …Lo he dicho más alto.", // 8 · roll · fourteen
    "She looks at them, one by one.": "Los mira uno por uno.", // 8 · roll · note
    "Captain Okoro.": "Capitana Okoro.", // 8 · roll · fourteen
    "Captain Okoro. …I said it louder.": "Capitana Okoro. …Lo he dicho más alto.", // 8 · roll · fourteen
    "Linden and Setsu have gone down to the same deck. Neither of them says that they are going together.": "Linden y Setsu han bajado a la misma cubierta. Ninguna de las dos dice que van juntas.", // 8 · roll · note
    "Bram and Vashti have gone down to the same deck. Neither of them says that they are going together.": "Bram y Vashti han bajado a la misma cubierta. Ninguno de los dos dice que van juntos.", // 8 · roll · note
    "Odile and Eventide have gone down to the same deck. Neither of them says that they are going together.": "Odile y Eventide han bajado a la misma cubierta. Ninguno de los dos dice que van juntos.", // 8 · roll · note
    "Bram and Imani have gone down to the same deck. Neither of them says that they are going together.": "Bram e Imani han bajado a la misma cubierta. Ninguno de los dos dice que van juntos.", // 8 · roll · note
    "Setsu? …Setsu.": "¿Setsu? …Setsu.", // 8 · roll · linden
    "Ma'am? …Ma'am.": "¿Señora? …Señora.", // 8 · roll · bram
    "Eventide? …Sit down where I can see you, at least.": "¿Eventide? …Al menos siéntese donde lo vea.", // 8 · roll · odile
    "Miss Imani? …Miss.": "¿Señorita Imani? …Señorita.", // 8 · roll · bram
    "You can hear it all the way down the corridor. Nobody answers.": "Se oye por todo el pasillo. No contesta nadie.", // 8 · roll · note
    "The last name is his own.": "El último nombre es el suyo.", // 8 · roll · note
    "The airlock beeps. There is a capsule stuck to the hull. The last one, the one they have been dragging along without knowing it since the throat. The ship has air for the ones it carries.": "La esclusa pita. Hay una cápsula pegada al casco. La última, la que llevan arrastrando sin saberlo desde la garganta. La nave tiene aire para los que son.", // 8 · airlock · note
    "FULL CAPACITY. CLOSING.": "CUPO COMPLETO. CERRANDO.", // 8 · airlock · airlock
    "Fourteen is next to the door. Exactly where he was the other time.": "Fourteen está al lado de la puerta. Exactamente donde estaba la otra vez.", // 8 · airlock · note
    "Okoro's hand stops the door. The door pushes. Okoro pushes harder.": "La mano de Okoro para la puerta. La puerta aprieta. Okoro aprieta más.", // 8 · airlock · note
    "On whose authority is this being closed?": "¿Con qué autoridad se cierra esto?", // 8 · airlock · okoro
    "PROTOCOL FOUR. CAPTAIN OKORO.": "PROTOCOLO CUATRO. CAPITANA OKORO.", // 8 · airlock · airlock
    "It is repealed.": "Queda derogado.", // 8 · airlock · okoro
    "Her sleeve has torn.": "Se le ha roto la manga.", // 8 · airlock · note
    "Let them in.": "Que pase.", // 8 · airlock · okoro
    "Fourteen pulls the capsule inside. There is no room. There is room.": "Fourteen mete la cápsula. No hay sitio. Hay sitio.", // 8 · airlock · note
    "How many are we now?": "¿Cuántos somos ahora?", // 8 · airlock · okoro
    "He thinks about it.": "Lo piensa.", // 8 · airlock · note
    "I do not know. I was not counting them.": "No lo sé. No los estaba contando.", // 8 · airlock · fourteen
    "Nobody says who is in it. It isn't her. Fourteen looks, just in case, and tucks the blanket in well.": "Nadie dice quién va dentro. No es ella. Fourteen lo mira, por si acaso, y lo tapa bien con la manta.", // 8 · airlock · note
    "Don't hurt it.": "No le hagáis daño.", // 8 · record · celestia
    "Forgive me. I know it can't be helped. I wanted it on record.": "Perdonad. Sé que no puede ser. Quería que constara.", // 8 · record · celestia
    "It doesn't burst. It stops.": "No estalla. Se para.", // 8 · still · note
    "And so does the network. Half a second, the way a lot of people who are talking go quiet at the same time without having agreed on it.": "Y la red también. Medio segundo, como cuando mucha gente que habla se calla a la vez sin haberse puesto de acuerdo.", // 8 · still · note
    "Did we kill it?": "¿Lo hemos matado?", // 8 · still · kai
    "It is holding its breath.": "Está conteniendo la respiración.", // 8 · still · fourteen
    "Red scales, a crown of spines and yellow eyes. In color. It had never come out in color.": "Escamas rojas, una corona de púas y los ojos amarillos. En color. Nunca había salido en color.", // 8 · color · note
    "It's *on board*.": "Está *a bordo*.", // 8 · color · juno
    "Nobody turns around. There is one plate too many in the galley. Hask puts it out every night. Nobody has ever asked who it is for.": "Nadie se gira. En la cocina hay un plato de más. Lo pone Hask todas las noches. Nadie ha preguntado nunca para quién es.", // 8 · color · note
    "Nobody turns around. There is one plate too many in the galley. {K} puts it out every night. Nobody has ever asked who it is for.": "Nadie se gira. En la cocina hay un plato de más. Lo pone {K} todas las noches. Nadie ha preguntado nunca para quién es.", // 8 · color · note
    "It takes a long time to speak. It isn't wearing anybody's face.": "Tarda mucho en hablar. No tiene la cara de nadie.", // 8 · color · note
    "Can it be interrupted safely?": "¿Se puede interrumpir sin peligro?", // 8 · color · devourer
    "{K} hardly moves his lips.": "{K} casi no mueve los labios.", // 8 · color · note
    "Nobody's ever said that.": "Eso no lo ha dicho nadie.", // 8 · color · kai
    "No. It is not on file.": "No. No consta.", // 8 · color · fourteen
    "And then, on the emergency channel, a voice. No picture. It is elderly, it is tired, and it asks for things politely.": "Y entonces, por el canal de emergencia, una voz. Sin imagen. Es mayor, está cansada y pide las cosas con educación.", // 8 · color · note
    "This is Aurelius Magnus. Whoever you may be: can it be interrupted safely?": "Aquí Aurelius Magnus. Sean quienes sean ustedes: ¿se puede interrumpir sin peligro?", // 8 · color · aurelius
    "{J} answers very low.": "{J} contesta muy bajo.", // 8 · color · note
    "{J}.": "{J}.", // 8 · color · kai
    "Give me a second.": "Dame un segundo.", // 8 · color · juno
    "She puts her hand on the glass of the visor. On the other side, slowly, a claw appears. They don't quite touch. What there is in between is a very thin piece of glass.": "Pone la mano en el cristal del visor. Al otro lado, despacio, aparece una garra. No llegan a tocarse. Lo que hay en medio es un cristal muy fino.", // 8 · color · note
    "It isn't lying. It has no words of its own to lie with.": "No miente. Es que no tiene palabras suyas con las que mentir.", // 8 · color · celestia
    "The visor goes dark.": "El visor se apaga.", // 8 · color · note
    "The last door is two doors. One next to the other. Behind one of them you can hear everybody. Behind the other you can't hear anything.": "La última puerta son dos. Una al lado de la otra. Detrás de una se oye a todo el mundo. Detrás de la otra no se oye nada.", // 8 · waiting · note
    "There are people waiting.": "Hay gente esperando.", // 8 · waiting · note
    "You have arrived. Close it.": "Habéis llegado. Cerradla.", // 8 · waiting · sorrel
    "What was the fence of your garden like?": "¿Cómo era la valla de su jardín?", // 8 · waiting · linden
    "High. Of thorn.": "Alta. De espino.", // 8 · waiting · sorrel
    "My daughter plants it.": "La planta mi hija.", // 8 · waiting · sorrel
    "My teacher used to say that there was a gap at the bottom, on the outside. That the roots came out that way. That somebody watered them from inside, at night, without anybody seeing.": "Mi maestra decía que había un hueco abajo, por el lado de fuera. Que por ahí salían las raíces. Que alguien las regaba desde dentro, de noche, sin que nadie la viera.", // 8 · waiting · linden
    "Sorrel doesn't answer.": "Sorrel no contesta.", // 8 · waiting · note
    "They took.": "Agarraron.", // 8 · waiting · linden
    "She holds up the lantern. There is an open seed inside.": "Levanta el farol. Dentro hay una semilla abierta.", // 8 · waiting · note
    "It wasn't many of them. They left on foot. Those are my people.": "No fueron muchos. Se marcharon andando. Son los míos.", // 8 · waiting · linden
    "…I have to…": "…Tengo que…", // 8 · waiting · sorrel
    "Her hands are no use to her.": "Las manos no le sirven.", // 8 · waiting · note
    "There is a garden. Outside.": "Hay un jardín. Fuera.", // 8 · waiting · sorrel
    "There are a lot of them.": "Hay muchos.", // 8 · waiting · linden
    "One of the two buds opens. It is red on the outside and white on the inside. Sorrel doesn't notice. Everybody else does.": "Uno de los dos capullos se abre. Es rojo por fuera y blanco por dentro. Sorrel no se da cuenta. Los demás, sí.", // 8 · waiting · note
    "There was another way.": "Había otra manera.", // 8 · waiting · sorrel
    "No, sprout. There wasn't.": "No, brote. No la había.", // 8 · waiting · linden
    "But she left a gap.": "Pero dejó un hueco.", // 8 · waiting · linden
    "There is also the biggest ship that Corvane has ever built. It is missing a piece, right in the middle.": "También está la nave más grande que ha construido nunca Corvane. Le falta un trozo justo en el centro.", // 8 · waiting · note
    "Good afternoon. It is to hold it. Open, naturally.": "Buenas tardes. Es para sujetarla. Abierta, naturalmente.", // 8 · waiting · corvane
    "He points at the hole.": "Señala el hueco.", // 8 · waiting · note
    "Your box was going to go there. I am not asking you for it anymore.": "Ahí iría su caja. Ya no se la pido.", // 8 · waiting · corvane
    "And what are you going to put in?": "¿Y qué va a poner?", // 8 · waiting · juno
    "Myself. It doesn't close as well, but it is only for a while.": "Me pongo yo. No cierra igual, pero es un rato.", // 8 · waiting · corvane
    "There is also the biggest ship that Corvane has ever built. It has followed him here with nobody on board. It is missing a piece, right in the middle.": "También está la nave más grande que ha construido nunca Corvane. Lo ha seguido hasta aquí sin nadie a bordo. Le falta un trozo justo en el centro.", // 8 · waiting · note
    "I should like to go at the anchor. I am on the list there.": "Me gustaría ir al ancla. Allí estoy en la lista.", // 8 · waiting · corvane
    "And there are more ships. Seven, twenty. With their lights on and their hulls patched. They have followed the light on the left.": "Y hay más naves. Siete, veinte. Con las luces puestas y los cascos remendados. Han seguido la luz de la izquierda.", // 8 · waiting · note
    "Who are they?": "¿Quiénes son?", // 8 · waiting · kai
    "They are not on file. They came along behind.": "No constan. Han venido detrás.", // 8 · waiting · fourteen
    "Two portals. The last ones. Everybody is looking at the two of them.": "Dos portales. Los últimos. Todos los miran a los dos.", // 8 · last · note
    "I'm hungry in both places.": "Yo tengo hambre en los dos sitios.", // 8 · last · hask
    "For the first time I don't know what you're going to choose. I love it.": "Por primera vez no sé qué vais a elegir. Me encanta.", // 8 · last · lisa
    "Count them first.": "Contadlos antes.", // 8 · last · okoro
    "Give me one good order. Just the one.": "Denme una orden buena. Solo una.", // 8 · last · bram
    "…I'd rather not say.": "…Prefiero no decirlo.", // 8 · last · eventide
    "I want to take them home. These ones. The ones who've washed the dishes.": "Quiero llevarlos a casa. A estos. A los que han fregado los platos.", // 8 · last · juno
    "She counts them with her finger, and gets it wrong, and doesn't correct it.": "Los cuenta con el dedo, y se equivoca, y no lo corrige.", // 8 · last · note
    "I don't care about the number. Open the door.": "Me da igual la cuenta. Abre la puerta.", // 8 · last · juno
    "The ones in there, talking. The ones I can't see.": "Los que están ahí dentro, hablando. Esos a los que no veo.", // 8 · last · kai
    "He swallows.": "Traga saliva.", // 8 · last · note
    "There's a lot of them, right? Yours. The ones you always say.": "Son muchos, ¿no? Los tuyos. Los que siempre dices.", // 8 · last · kai
    "Turn it off.": "Apágala.", // 8 · last · kai
    "I'm staying.": "Yo me quedo.", // 8 · last · juno
    "I'm going home.": "Yo voy a casa.", // 8 · last · kai
    "{OTHER} already has the helmet on.": "{OTHER} ya se ha puesto el casco.", // 8 · last · note
    "I'm on my way.": "Voy de camino.", // 8 · murmur1 · network
    "You're still in the shower.": "Todavía estás en la ducha.", // 8 · murmur1 · network
    "Did you turn off the light?": "¿Has apagado la luz?", // 8 · murmur2 · network
    "I think so.": "Creo que sí.", // 8 · murmur2 · network
    "Happy birthday.": "Feliz cumpleaños.", // 8 · murmur3 · network
    "That was yesterday.": "Fue ayer.", // 8 · murmur3 · network
    "Happy yesterday.": "Pues feliz ayer.", // 8 · murmur3 · network
    "Can you hear me?": "¿Me oyes?", // 8 · murmur5 · network
    "Yes. Can you hear me?": "Sí. ¿Y tú a mí?", // 8 · murmur5 · network
    "No, you hang up.": "No, cuelga tú.", // 8 · murmur6 · network
    "14:26! Again! Great!": "¡Las 14:26! ¡Otra vez! ¡Estupendo!", // 8 · backkai · kai
    "Again. All of them. Don't make me bring the number down.": "De nuevo. Todos. No me hagan bajar la cifra.", // 8 · backokoro · okoro
    "You are going to get out. I've already said it. Don't make me repeat it, it cost me a lot.": "Vais a salir. Ya lo he dicho. No me hagáis repetirlo, que me ha costado.", // 8 · backeventide · eventide
    "I didn't see that coming either.": "Eso tampoco lo había visto venir.", // 8 · backlisa · lisa
    "There is one minute left. There is always one minute left.": "Queda un minuto. Siempre queda un minuto.", // 8 · backany · fourteen
    "There is a corridor of light, with a great many ways out, and a date over each one.": "Hay un pasillo de luz con muchas salidas, y en cada una, una fecha.", // 8 · open · note
    "Year 10. Year 60. Year 88. They are yours.": "Año 10. Año 60. Año 88. Son vuestras.", // 8 · open · fourteen
    "He says it to the others.": "Se lo dice a los demás.", // 8 · open · note
    "I do not know how long it stays open.": "No sé cuánto dura abierta.", // 8 · open · fourteen
    "Who's holding it?": "¿Quién la sujeta?", // 8 · open · juno
    "I am, if you don't mind.": "Yo, si no les importa.", // 8 · open · corvane
    "He has put on his good gloves.": "Se ha puesto los guantes buenos.", // 8 · open · note
    "Go through. Slowly, please. No pushing. There is enough for everybody.": "Pasen. Despacio, por favor. Sin empujar. Hay para todos.", // 8 · open · corvane
    "His ship fits into the frame. It creaks. He is saying names of ships under his breath, by date. He knows all of them.": "Su nave se encaja en el marco. Cruje. Él va diciendo nombres de barcos en voz baja, por fecha. Se los sabe todos.", // 8 · open · note
    "The red ship is. Sideways across the door, with the engines in reverse.": "La nave roja. Atravesada en la puerta, con los motores al revés.", // 8 · open · note
    "Hold on, old girl. Hold on a bit longer. There's a lot of them.": "Aguanta, vieja. Aguanta un poco. Que son muchos.", // 8 · open · kai
    "Each one goes to their own year. Nobody makes a speech.": "Cada uno se va a su año. Nadie hace un discurso.", // 8 · open · note
    "Water it when you remember to. And when you don't remember to, water it.": "Regadla cuando os acordéis. Y si no os acordáis, también.", // 8 · byeone · linden
    "She leaves a cup with soil in it, and a very small leaf.": "Deja una taza con tierra, y una hoja muy pequeña.", // 8 · byeone · note
    "Linden has already gone through, without saying anything.": "Linden ya ha pasado, sin decir nada.", // 8 · byeone · note
    "How much do I owe you?": "¿Cuánto os debo?", // 8 · byeone · odile
    "Nobody answers.": "Nadie contesta.", // 8 · byeone · note
    "No. Don't tell me.": "No. No me lo digáis.", // 8 · byeone · odile
    "She leaves the key that wasn't for sale.": "Deja la llave que no estaba en venta.", // 8 · byeone · note
    "Odile has already gone through, without saying anything.": "Odile ya ha pasado, sin decir nada.", // 8 · byeone · note
    "Give me an order, Captain.": "Deme una orden, capitán.", // 8 · byeone · bram
    "Go home. And when they tell you to fire, sit down.": "Vuelva a casa. Y cuando le digan que dispare, siéntese.", // 8 · byeone · me
    "At once.": "A la orden.", // 8 · byeone · bram
    "He leaves the list.": "Deja la lista.", // 8 · byeone · note
    "I know them by heart.": "Ya me los sé.", // 8 · byeone · bram
    "Bram has already gone through, without saying anything.": "Bram ya ha pasado, sin decir nada.", // 8 · byeone · note
    "This is a page that I tore out myself. Source: me. Publish it.": "Esto es una página que arranqué yo. Fuente: yo misma. Publíquenla.", // 8 · byeone · vashti
    "She leaves the page that was missing from her book.": "Deja la página que faltaba en su libro.", // 8 · byeone · note
    "Vashti has already gone through, without saying anything.": "Vashti ya ha pasado, sin decir nada.", // 8 · byeone · note
    "Setsu looks at one of them.": "Setsu mira a uno.", // 8 · byeone · note
    "She looks at the other one.": "Mira a la otra.", // 8 · byeone · note
    "She doesn't say anything else. She had never called them by their names.": "No dice nada más. No los había llamado por su nombre nunca.", // 8 · byeone · note
    "She leaves a drawing in pencil: two chairs, to scale.": "Deja un dibujo a lápiz: dos sillas, a escala.", // 8 · byeone · note
    "Setsu has already gone through, without saying anything.": "Setsu ya ha pasado, sin decir nada.", // 8 · byeone · note
    "Eventide has already said goodbye. This morning, at breakfast. Nobody understood why he was crying.": "Eventide ya se ha despedido. Esta mañana, en el desayuno. Nadie entendió por qué lloraba.", // 8 · byeone · note
    "He leaves a chair, with its back a little singed.": "Deja una silla, con el respaldo un poco chamuscado.", // 8 · byeone · note
    "Eventide has already gone through, without saying anything.": "Eventide ya ha pasado, sin decir nada.", // 8 · byeone · note
    "I haven't written down where you live.": "No he apuntado dónde vivís.", // 8 · byeone · imani
    "She leaves an empty folder.": "Deja una carpeta vacía.", // 8 · byeone · note
    "Imani has already gone through, without saying anything.": "Imani ya ha pasado, sin decir nada.", // 8 · byeone · note
    "It has been…": "Ha sido…", // 8 · byetwo · leandro
    "He looks for a beautiful word. He doesn't find one. He hugs the two of them. He does it terribly.": "Busca una palabra bonita. No la encuentra. Los abraza a los dos. Lo hace fatal.", // 8 · byetwo · note
    "He leaves an epaulette. He has sewn it onto {K}'s jacket, crooked.": "Deja una charretera. Se la ha cosido a {K} en la chaqueta, torcida.", // 8 · byetwo · note
    "Leandro has already gone through, without saying anything.": "Leandro ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "I'm leaving.": "Me voy.", // 8 · byetwo · varga
    "It wasn't a question. Varga realizes it at the door, and keeps walking.": "No era una pregunta. Varga se da cuenta en la puerta, y sigue andando.", // 8 · byetwo · note
    "On the hook in the shower there is a little tag, number one hundred and twelve.": "En el gancho de la ducha hay una chapita, la número ciento doce.", // 8 · byetwo · note
    "Varga has already gone through, without saying anything.": "Varga ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "Don't look at what's inside.": "No miréis lo que hay dentro.", // 8 · byetwo · nyx
    "She leaves a small box, closed. It has a label on it. \"It is for you.\"": "Deja una caja pequeña, cerrada. Lleva una etiqueta. «Es para vosotros.»", // 8 · byetwo · note
    "Nyx has already gone through, without saying anything.": "Nyx ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "I'll say all of it, for once. I am going to miss you both very much.": "Lo digo entero, por una vez. Os voy a echar mucho de menos.", // 8 · byetwo · celestia
    "She leaves a letter. It is blank.": "Deja una carta. Está en blanco.", // 8 · byetwo · note
    "I'm coming with you.": "Me voy contigo.", // 8 · byetwo · caelis
    "It's a hundred and three years.": "Son ciento tres años.", // 8 · byetwo · celestia
    "That way you don't have to spend them waiting for me.": "Así no te los tienes que pasar esperándome.", // 8 · byetwo · caelis
    "I already spent them.": "Ya me los pasé.", // 8 · byetwo · celestia
    "Then I won't tell you a thing.": "Pues no te cuento nada.", // 8 · byetwo · caelis
    "He takes the box of letters from her.": "Le coge la caja de cartas.", // 8 · byetwo · note
    "I have a lot to read.": "Tengo mucho que leer.", // 8 · byetwo · caelis
    "She leaves a hundred and three letters, and one that is blank.": "Deja ciento tres cartas, y una en blanco.", // 8 · byetwo · note
    "Celestia has already gone through, without saying anything.": "Celestia ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "Goodbye!": "¡Adiós!", // 8 · byetwo · lisa
    "She comes back in.": "Vuelve a entrar.", // 8 · byetwo · note
    "Sorry. It's just that I'd never said a real one.": "Perdón. Es que no me había despedido nunca de verdad.", // 8 · byetwo · lisa
    "She leaves the broken mug, glued back together.": "Deja la taza rota, pegada.", // 8 · byetwo · note
    "Lisa has already gone through, without saying anything.": "Lisa ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "Last one through…": "El último en llegar…", // 8 · byetwo · ivo
    "He stops. He laughs.": "Se para. Se ríe.", // 8 · byetwo · note
    "Never mind. You go. I'll watch.": "Da igual. Pasa tú, que yo miro.", // 8 · byetwo · ivo
    "He leaves what he owed. In a coin that still exists.": "Deja lo que debía. En una moneda que aún existe.", // 8 · byetwo · note
    "Ivo has already gone through, without saying anything.": "Ivo ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "Seventh Thread unties a thread from the first chair. Looks at it. Ties it to the second one.": "Seventh Thread desata un hilo de la primera silla. Lo mira. Lo ata a la segunda.", // 8 · byetwo · note
    "This one holds.": "Esta aguanta.", // 8 · byetwo · thread
    "Seventh Thread has already gone through, without saying anything.": "Seventh Thread ya ha pasado, sin decir nada.", // 8 · byetwo · note
    "Contact doesn't go down the corridor. He is outside, forty meters away.": "Contact no cruza por el pasillo. Está fuera, a cuarenta metros.", // 8 · forty · note
    "My door is the last one. I will close it myself on the way out.": "Mi puerta es la última. La cierro yo al salir.", // 8 · forty · contact
    "Will we see each other?": "¿Nos veremos?", // 8 · forty · me
    "It is a hundred years from now.": "Faltan cien años.", // 8 · forty · contact
    "That isn't a no.": "Eso no es que no.", // 8 · forty · me
    "…No. It is not a no.": "…No. No es que no.", // 8 · forty · contact
    "He turns on the light on the right. For one second, both of them at once. Then he is gone.": "Enciende la luz de la derecha. Un segundo, las dos a la vez. Luego se va.", // 8 · forty · note
    "The door begins to burn around the edges.": "La puerta empieza a arder por los bordes.", // 8 · burning · note
    "The network is holding it. The entire network. It is burning.": "La red la está sujetando. Toda la red. Se está quemando.", // 8 · burning · fourteen
    "I'm coming, I'm coming, I'm *coming*!": "¡Ya voy, ya voy, ya *voy*!", // 8 · burning · kai
    "The voices go on talking. They don't know anything.": "Las voces siguen hablando. No saben nada.", // 8 · burning · note
    "The phone rings one more time. Somebody picks up. You can hear a kitchen. A chair.": "El teléfono suena una vez más. Descuelgan. Se oye una cocina. Una silla.", // 8 · burning · note
    "You're l": "Lleg", // 8 · burning · kitchen
    "Fine. And y": "Bien. ¿Y t", // 8 · burning · network
    "All of it, at once, in the middle of a word.": "Todo, a la vez, a mitad de una palabra.", // 8 · burning · note
    "Behind them, a long way off, in the noise, something goes from one voice to another. It doesn't find any that go on.": "Detrás, muy lejos, en el ruido, algo va de una voz a otra. No encuentra ninguna que siga.", // 8 · burning · note
    "Farther away.": "Más lejos.", // 8 · burning · note
    "Are you…": "¿Estás…", // 8 · burning · devourer
    "Not anymore.": "Ya no.", // 8 · burning · kai
    "The clock has made a noise as it moved. The three of them look at it. It is 14:28.": "El reloj ha hecho un ruido al moverse. Lo miran los tres. Son las 14:28.", // 8 · dock · note
    "Dock nine, in the dark. There are people standing there with lights in their hands, looking up. An elderly woman has a phone pressed to her ear, although there is nothing to hear.": "El muelle nueve, a oscuras. Hay gente de pie, con luces en la mano, mirando hacia arriba. Una mujer mayor tiene un teléfono pegado a la oreja, aunque no se oye nada.", // 8 · dock · note
    "I was talking to my son. He's a long way away.": "Estaba hablando con mi hijo. Está muy lejos.", // 8 · dock · woman
    "She shows them the phone, as if there were something on it to see.": "Enseña el teléfono, como si se viera algo.", // 8 · dock · note
    "I asked him if he was fine, he said \"fine,\" and it went dead.": "Le he preguntado si estaba bien, me ha dicho «bien», y se ha cortado.", // 8 · dock · woman
    "The two of them look at each other. They are the only two people in the universe who know what has happened.": "Los dos se miran. Son las dos únicas personas del universo que saben lo que ha pasado.", // 8 · dock · note
    "Did he have time to say \"fine\"?": "¿Le ha dado tiempo a decir «bien»?", // 8 · dock · kai
    "Then it's fine.": "Entonces está bien.", // 8 · dock · juno
    "The woman nods. She puts the phone away in her pocket, very carefully, so that it doesn't hang up.": "La mujer asiente. Se guarda el teléfono en el bolsillo con mucho cuidado, para que no se cuelgue.", // 8 · dock · note
    "And when is it coming back?": "¿Y cuándo vuelve?", // 8 · dock · somebody
    "Tomorrow, for sure.": "Mañana, seguro.", // 8 · dock · somebody
    "Nobody corrects them.": "Nadie los corrige.", // 8 · dock · note
    "Fourteen has a form. He found it on the dock.": "Fourteen tiene un formulario. Lo ha encontrado en el muelle.", // 8 · captain · note
    "The arrival has to be registered. Name of the captain.": "Hay que registrar la entrada. Nombre del capitán.", // 8 · captain · fourteen
    "They said it at the same time.": "Lo han dicho a la vez.", // 8 · captain · note
    "I will write small.": "Escribiré pequeño.", // 8 · captain · fourteen
    "There is a light at Hask's door. It is a candle. Inside, a table and two plates.": "En la puerta de casa de Hask hay luz. De vela. Dentro, una mesa y dos platos.", // 8 · supper · note
    "You're late.": "Llegáis tarde.", // 8 · supper · hask
    "Both of you.": "Los dos.", // 8 · supper · hask
    "He puts out another plate. And another one for Fourteen, who doesn't eat. And another one for Okoro, who stays on her feet until Hask points at a chair.": "Pone otro plato. Y otro para Fourteen, que no come. Y otro para Okoro, que se queda de pie hasta que Hask señala una silla.", // 8 · supper · note
    "Whose is it?": "¿De quién es?", // 8 · supper · okoro
    "Whoever sits in it.": "De quien se siente.", // 8 · supper · hask
    "She sits down. She closes her eyes for a moment. It is the first time.": "Se sienta. Cierra los ojos un momento. Es la primera vez.", // 8 · supper · note
    "And Hask takes off his apron, looks at the table, pulls out the last chair, and sits down too.": "Y Hask se quita el delantal, mira la mesa, aparta la última silla y se sienta también.", // 8 · supper · note
    "I am missing one thing.": "Me falta un dato.", // 8 · missing · fourteen
    "He puts down the fork. He didn't know what to do with it.": "Deja el tenedor. No sabía qué hacer con él.", // 8 · missing · note
    "At 14:27, the ones who were in the Veil fell asleep. Somebody put them to sleep so that they would not die.": "A las 14:27, los que estaban en el Velo se quedaron dormidos. Alguien los durmió para que no se murieran.", // 8 · missing · fourteen
    "It was not us.": "Nosotros no hemos sido.", // 8 · missing · fourteen
    "Fourteen takes out Okoro's strip of paper and smooths it out next to the bread.": "Fourteen saca la tira de papel de Okoro y la alisa junto al pan.", // 8 · missing · note
    "It is still signed.": "Sigue firmada.", // 8 · missing · fourteen
    "They look at the signature. It is a little boat.": "Miran la firma. Es un barquito.", // 8 · missing · note
    "They look at the signature. It is a name, with both its Rs.": "Miran la firma. Es un nombre, con sus dos erres.", // 8 · missing · note
    "They look at the signature. It is two words, in square handwriting.": "Miran la firma. Son dos palabras, en letra cuadrada.", // 8 · missing · note
    "Nobody says anything. In the hall, on top of the coats, is the box. It doesn't purr anymore. There is a screw on the floor beside it.": "Nadie dice nada. En la entrada, encima de los abrigos, está la caja. Ya no ronronea. En el suelo, al lado, hay un tornillo.", // 8 · missing · note
    "Nobody says anything. In the hall, on top of the coats, is the box. It doesn't purr anymore.": "Nadie dice nada. En la entrada, encima de los abrigos, está la caja. Ya no ronronea.", // 8 · missing · note
    "It's getting cold.": "Se enfría.", // 8 · missing · hask
    "And they eat.": "Y comen.", // 8 · missing · note
    "On the other side there is a small room. You can't hear anything. There is a lamp, a panel with a lever, and an open channel.": "Al otro lado hay una habitación pequeña. No se oye nada. Hay una lámpara, un panel con una palanca y un canal abierto.", // 8 · lever · note
    "Is this it?": "¿Esto es todo?", // 8 · lever · kai
    "What were you expecting?": "¿Qué esperabas?", // 8 · lever · juno
    "I don't know. Something bigger.": "No sé. Algo más grande.", // 8 · lever · kai
    "I am still here. Did you hear me? Can it be interrupted safely?": "Sigo aquí. ¿Me han oído? ¿Se puede interrumpir sin peligro?", // 8 · lever · aurelius
    "No, sir.": "No, señor.", // 8 · lever · juno
    "{K} looks at the lever. He looks at his sister.": "{K} mira la palanca. Mira a su hermana.", // 8 · lever · note
    "But it can be done carefully.": "Pero se puede hacer con cuidado.", // 8 · lever · kai
    "On whose authority?": "¿Con qué autoridad?", // 8 · lever · aurelius
    "They look at each other. It has taken them the whole way here.": "Se miran. Les ha costado todo el camino.", // 8 · lever · note
    "The captain's.": "La del capitán.", // 8 · lever · juno
    "Fourteen puts the paper on top of the panel. The two sheets, stapled. There is room underneath.": "Fourteen pone el papel encima del panel. Las dos hojas, grapadas. Debajo hay sitio.", // 8 · print · note
    "Form number twelve. It can be written on the back.": "Formulario doce. Se puede escribir por detrás.", // 8 · print · fourteen
    "Put that it's to be turned off.": "Pon que se apague.", // 8 · print · kai
    "\"To be turned off.\"": "«Que se apague.»", // 8 · print · fourteen
    "Put *in order*. The gates close first, and then the lights. So nobody gets caught in the middle.": "Pon *en orden*. Que se cierren las puertas primero, y luego la luz. Que a nadie le pille en medio.", // 8 · print · juno
    "\"In order.\"": "«En orden.»", // 8 · print · fourteen
    "Put that it mustn't hurt the ones who are inside.": "Pon que a los que estén dentro no les duela.", // 8 · print · kai
    "The ones who are where?": "¿A los que estén dónde?", // 8 · print · juno
    "In the Veil. The ones now, and the ones who get lost later. All the ones who fall in there, whatever year it is.": "En el Velo. Los de ahora, y los que se pierdan después. Todos los que caigan ahí dentro, el año que sea.", // 8 · print · kai
    "He is talking very fast.": "Habla muy deprisa.", // 8 · print · note
    "It's always 14:27 in there, right? So let them stay at 14:27. Just as they are. In the middle of the sentence. Until somebody goes and gets them.": "Ahí dentro son siempre las 14:27, ¿no? Pues que se queden a las 14:27. Como están. En mitad de la frase. Hasta que vaya alguien.", // 8 · print · kai
    "He stops. He has heard himself.": "Se calla. Se ha oído.", // 8 · print · note
    "Hask. Asleep, next to the radio.": "Hask. Dormido, al lado de la radio.", // 8 · print · juno
    "The miner with the patched hull.": "El minero con el casco remendado.", // 8 · print · juno
    "The one with the seeds.": "La de las semillas.", // 8 · print · juno
    "The one who sings. Who put them to sleep? We've been asking that the whole way.": "La que canta. ¿Quién los durmió? Llevamos toda la historia preguntándolo.", // 8 · print · juno
    "The ones on board are in the doorway. None of them moves.": "Los que están a bordo, en la puerta. No se mueve ninguno.", // 8 · print · note
    "Then put down that the blanket slips off a bit. I got a little cold.": "Pues poned que se nos caiga un poco la manta. Pasé algo de frío.", // 8 · print · friend
    "Nobody knows whether to laugh. Everybody laughs.": "Nadie sabe si reírse. Se ríen todos.", // 8 · print · note
    "Write down the part about the blanket.": "Apunta lo de la manta.", // 8 · print · kai
    "Leandro is reading over Fourteen's shoulder.": "Leandro lee por encima del hombro de Fourteen.", // 8 · print · note
    "This is small print.": "Esto es letra pequeña.", // 8 · print · leandro
    "I didn't know that it was good for this too.": "No sabía que servía también para esto.", // 8 · print · leandro
    "I'm missing the number.": "Me falta la cifra.", // 8 · people · okoro
    "The ones in the Veil fall asleep. The others… there are places that depend on other places. Without the network the food doesn't get there. Or the medicine. Or the heat.": "Los que estén en el Velo se duermen. Los demás… hay sitios que dependen de otros. Sin red no llega la comida. Ni las medicinas. Ni el calor.", // 8 · people · juno
    "{J} doesn't round it. She says the whole number, down to the last digit. It takes a while. You can't hear it: you can see her lips move.": "{J} no redondea. Dice el número entero, hasta la última cifra. Tarda. No se oye: se le ve la boca.", // 8 · people · note
    "{K} listens to her to the end. It is the longest he has ever listened to anything without interrupting.": "{K} la escucha hasta el final. Es lo más largo que ha escuchado nunca sin interrumpir.", // 8 · people · note
    "Counted before. Not after.": "Contado antes. No después.", // 8 · people · okoro
    "She stands to attention. She hadn't stood to attention for anybody.": "Se cuadra. No se había cuadrado con nadie.", // 8 · people · note
    "Captains.": "Capitanes.", // 8 · people · okoro
    "To be signed by whoever is in command.": "Firme quien esté al mando.", // 8 · pen · fourteen
    "They both sign. On the same line, because there is no other. {K} draws the boat. {J} corrects one of the sails, and writes *Marrow* inside it, with both Rs.": "Firman los dos. En la misma línea, porque no hay más. {K} dibuja el barco. {J} le corrige una vela, y escribe *Marrow* dentro, con las dos erres.", // 8 · pen · note
    "Fourteen writes \"the captain\" on top, in square letters.": "Fourteen escribe encima «el capitán», con letra cuadrada.", // 8 · pen · note
    "That is how it was.": "Así es como estaba.", // 8 · pen · fourteen
    "The lever is heavy. It takes the two of them.": "La palanca pesa. La bajan entre los dos.", // 8 · pen · note
    "Ready?": "¿Preparado?", // 8 · pen · juno
    "Me neither.": "Yo tampoco.", // 8 · pen · juno
    "It isn't all at once. It goes out one neighborhood at a time, like a building when people are going to bed. The gates close first. Then the lights.": "No es de golpe. Se va apagando por barrios, como un edificio cuando la gente se acuesta. Las puertas se cierran primero. Luego, las luces.", // 8 · goodnight · note
    "Well, I'll let you go, it looks like they're closing.": "Bueno, te dejo, que parece que cierran.", // 8 · goodnight · network
    "Okay. You hang up.": "Vale. Cuelga tú.", // 8 · goodnight · network
    "No, you.": "No, tú.", // 8 · goodnight · network
    "This time they both hang up.": "Esta vez cuelgan los dos.", // 8 · goodnight · note
    "The voices aren't cut off. They finish. There are a thousand left. There are a hundred left. There is one left, reading somebody a story, and it gets to the end.": "Las voces no se cortan. Terminan. Quedan mil. Quedan cien. Queda una, que está leyéndole un cuento a alguien, y llega al final.", // 8 · goodnight · note
    "The phone rings one more time. Somebody picks up. You can hear a kitchen.": "El teléfono suena una vez más. Descuelgan. Se oye una cocina.", // 8 · goodnight · note
    "His voice breaks.": "Se le rompe la voz.", // 8 · goodnight · note
    "Yeah, a bit. Go lie down for a while, will you? We're on our way.": "Sí, un poco. Échate un rato, anda. Ahora vamos.", // 8 · goodnight · kai
    "Something very large goes by outside. It takes a very long time to go by. It stops. It listens.": "Algo muy grande pasa por fuera. Tarda muchísimo en pasar. Se para. Escucha.", // 8 · passing · note
    "Nobody breathes.": "Nadie respira.", // 8 · passing · note
    "It is on the other side of the glass. {J}, half asleep, raises a hand.": "Está al otro lado del cristal. {J}, medio dormida, levanta una mano.", // 8 · passing · note
    "It moves aside.": "Se aparta.", // 8 · passing · note
    "And it goes on its way.": "Y sigue adelante.", // 8 · passing · note
    "There is no going back. The door that you could hear can't be heard anymore, and inside the Veil there is only one hour.": "No se puede volver. La puerta que sonaba ya no suena, y dentro del Velo solo hay una hora.", // 8 · relief · note
    "It is closing here too. We are going to fall asleep.": "Se está cerrando también aquí. Nos vamos a dormir.", // 8 · relief · fourteen
    "He looks at everybody.": "Mira a todos.", // 8 · relief · note
    "The box does not have any more than that in it.": "La caja no da para más.", // 8 · relief · fourteen
    "All of us?": "¿Todos?", // 8 · relief · kai
    "I do not need to. I am standing guard.": "Yo no lo necesito. Hago guardia.", // 8 · relief · fourteen
    "For how long?": "¿Cuánto tiempo?", // 8 · relief · juno
    "Okoro is standing on the bridge, with her hands behind her back.": "Okoro está de pie en el puente, con las manos a la espalda.", // 8 · relief · note
    "Requesting relief.": "Solicito relevo.", // 8 · relief · okoro
    "Relief granted.": "Relevo concedido.", // 8 · relief · fourteen
    "Okoro looks at the chair. She sits down. She is asleep before her head touches it.": "Okoro mira la silla. Se sienta. Se duerme antes de apoyar la cabeza.", // 8 · relief · note
    "Everybody, in their place.": "Cada uno, en su sitio.", // 8 · asleep · note
    "Seventh Thread, on the ceiling.": "Seventh Thread, en el techo.", // 8 · asleep · note
    "Varga in a bed, lying down, for the first time.": "Varga en una cama, tumbado, por primera vez.", // 8 · asleep · note
    "Celestia and Caelis in the same corridor, both of them humming the same song, which is awful.": "Celestia y Caelis en el mismo pasillo, tarareando los dos la misma canción, que es horrible.", // 8 · asleep · note
    "Corvane has left the plates in a row, and has fallen asleep with the cloth in his hand.": "Corvane ha dejado los platos en fila, y se ha quedado dormido con el trapo en la mano.", // 8 · asleep · note
    "It is time for me to go back to my year. It is on the other side of this.": "Me toca volver a mi año. Está al otro lado de esto.", // 8 · asleep · contact
    "You're going to leave us here?": "¿Nos vas a dejar aquí?", // 8 · asleep · kai
    "I am going to come and get you.": "Voy a ir a buscaros.", // 8 · asleep · contact
    "I will take a hundred and three years. At my house that is eight minutes, if I do not stop on the way.": "Tardaré ciento tres años. En mi casa son ocho minutos, si no me entretengo.", // 8 · asleep · contact
    "He turns on the light on the right. He doesn't turn it off.": "Enciende la luz de la derecha. No la apaga.", // 8 · asleep · note
    "The two of them are the last. The two chairs. The light of the panel, going down.": "Los dos se quedan los últimos. Las dos sillas. La luz del panel, bajando.", // 8 · asleep · note
    "Nothing. Just that you're there.": "Nada. Que estás ahí.", // 8 · asleep · kai
    "Fourteen turns off the lamp. The hour stays on the wall. You can hear a stapler, very low: he has stapled the form to the first page of the log.": "Fourteen apaga la lámpara. En la pared se queda la hora. Se oye una grapadora, muy bajito: ha grapado el formulario a la primera página del diario.", // 8 · asleep · note
    "Time: 14:27. Crew: everyone.": "Hora: 14:27. Tripulación: todos.", // 8 · asleep · fourteen
    "There is no need to count them.": "No hace falta contarlos.", // 8 · asleep · fourteen
    "Where are you going?": "¿Adónde vas?", // 8 · split · me
    "You mind your own business.": "Tú, a lo tuyo.", // 8 · split · other
    "Fourteen is in the middle. He looks at one door. He looks at the other.": "Fourteen está en medio. Mira una puerta. Mira la otra.", // 8 · split · note
    "He turns his head.": "Gira la cabeza.", // 8 · split · note
    "No other number comes out.": "No le sale ningún otro número.", // 8 · split · note
    "A box without names needs a witness.": "Una caja sin nombres necesita un testigo.", // 8 · split · fourteen
    "He lowers his head.": "Baja la cabeza.", // 8 · split · note
    "I am going with whoever signs.": "Voy con quien firme.", // 8 · split · fourteen
    "The crew splits up. The ones from other years go home, by the door that you can hear. The ones from today go with whoever they like best.": "La tripulación se reparte. Los que son de otros años se van a casa, por la puerta que suena. Los de hoy se van con quien mejor les caiga.", // 8 · split · note
    "Hask is the last one, with a pot in his hands, and he doesn't know who to give it to.": "Hask es el último, con una olla en las manos, y no sabe a quién dársela.", // 8 · split · note
    "There is no goodbye. Both of them think that the other one is going to look back in.": "No hay despedida. Los dos creen que el otro va a volver a asomarse.", // 8 · split · note
    "On one side, whoever is going home holds the door so that the others can get through, and it burns. On the other, whoever is staying stands in front of the lever, with a form that has only one box.": "A un lado, el que vuelve a casa sujeta la puerta para que pasen los demás, y arde. Al otro, el que se queda está delante de la palanca, con un formulario de una sola casilla.", // 8 · halves · note
    "No, sir. But it can be done carefully.": "No, señor. Pero se puede hacer con cuidado.", // 8 · halves · kai
    "He looks at the chair next to him. It is empty.": "Mira la silla de al lado. Está vacía.", // 8 · halves · note
    "He signs. Almost the whole box is left over.": "Firma. Le sobra casi toda la casilla.", // 8 · halves · note
    "The line between the two of them is still open. They can hear each other breathe. They have eight seconds left, and neither of them hangs up.": "La línea entre los dos sigue abierta. Se oyen respirar. Les quedan ocho segundos, y ninguno cuelga.", // 8 · halves · note
    "{K}. About before.": "{K}. Lo de antes.", // 8 · halves · juno
    "She takes a breath. This time she doesn't say \"no.\"": "Coge aire. Esta vez no dice «no».", // 8 · halves · note
    "About before, I…": "Lo de antes, yo…", // 8 · halves · juno
    "She looks at the chair next to her. It is empty.": "Mira la silla de al lado. Está vacía.", // 8 · halves · note
    "She signs. Almost the whole box is left over.": "Firma. Le sobra casi toda la casilla.", // 8 · halves · note
    "Did you have dinner?": "¿Has cenado?", // 8 · halves · kai
    "There's…": "Hay…", // 8 · halves · kai
    "His voice goes.": "Se le va la voz.", // 8 · halves · note
    "Old girl, you tell her. When I do it, it…": "Vieja, díselo tú. Que a mí me…", // 8 · halves · kai
    "Half of the galaxy goes dark at once, in the middle of a word. The other half goes out in order, one neighborhood at a time. In the same second. Nobody will ever understand why.": "La mitad de la galaxia se queda a oscuras de golpe, a mitad de palabra. La otra mitad se apaga en orden, por barrios. En el mismo segundo. Nadie entenderá nunca por qué.", // 8 · halves · note
    "And on the empty line, to nobody:": "Y en la línea vacía, a nadie:", // 8 · halves · note
    "Year 103. Dock nine is not on file. There is a field.": "Año 103. El muelle nueve no consta. Hay un campo.", // 8 · field · fourteen
    "What's that, over there?": "Entonces, ¿estamos en paz?", // 8 · field · kai
    "In the middle of the field, rusted, with grass inside, there is a ship made out of pieces, so that it would look like the red one.": "En mitad del campo, oxidada, con hierba dentro, hay una nave hecha a trozos, para que se pareciera a la roja.", // 8 · cushion · note
    "In the middle of the field, rusted, with grass inside, there is the red ship.": "En mitad del campo, oxidada, con hierba dentro, está la nave roja.", // 8 · cushion · note
    "On the bridge, two chairs. One is worn out. The other one has a cushion, never used.": "En el puente, dos sillas. Una está gastada. La otra tiene un cojín, sin estrenar.", // 8 · cushion · note
    "The notebook is on top.": "El cuaderno está encima.", // 8 · cushion · note
    "{K} reads the first year standing up, and then he sits down. He reads all of it. You can't hear anything. You can see the pages turn.": "{K} lee de pie el primer año, y luego ya se sienta. Lo lee entero. No se oye nada. Se ve pasar las páginas.", // 8 · cushion · note
    "At the end he takes out a pencil. He looks for the first line, the one from year 1.": "Al final saca un lápiz. Busca la primera línea, la del año 1.", // 8 · cushion · note
    "Captain {J} Marrow.": "Capitana {J} Marrow.", // 8 · cushion · note
    "He crosses it out, and writes his own name on top.": "La tacha, y encima escribe su nombre.", // 8 · cushion · note
    "{J} reads the first year standing up, and then she sits down. She reads all of it. You can't hear anything. You can see the pages turn.": "{J} lee de pie el primer año, y luego ya se sienta. Lo lee entero. No se oye nada. Se ve pasar las páginas.", // 8 · cushion · note
    "At the end she takes out a pencil. She looks for the first line, the one from year 1.": "Al final saca un lápiz. Busca la primera línea, la del año 1.", // 8 · cushion · note
    "Captain {K} Marrow!": "¡Capitán {K} Marrow!", // 8 · cushion · note
    "She crosses it out, and writes her own name on top.": "Lo tacha, y encima escribe su nombre.", // 8 · cushion · note
    "Fourteen comes over and adds a footnote, very small.": "Fourteen se acerca y añade, muy pequeño, una nota al pie.", // 8 · cushion · note
    "\"They both disagree.\"": "«Discrepan los dos.»", // 8 · cushion · fourteen
    "Year 103. 14:27. A station with flowers in the windows. Everybody is minding their own business. Somebody is watering. A child is dragging a piece of rope.": "Año 103. Las 14:27. Una estación con flores en las ventanas. La gente va a lo suyo. Alguien riega. Un niño arrastra una cuerda.", // 8 · extra · note
    "In front of them, without a sound, a bit of sky opens. A ship comes out of it. Red, small, with the light on the left just changed.": "Delante, sin ruido, se abre un trozo de cielo. Sale una nave. Roja, pequeña, con la luz de la izquierda recién cambiada.", // 8 · extra · note
    "The clocks of the station make a noise. It is 14:28.": "Los relojes de la estación hacen un ruido. Son las 14:28.", // 8 · extra · note
    "The child lets go of the rope. Looks at the clock. Looks at the ship.": "El niño suelta la cuerda. Mira el reloj. Mira la nave.", // 8 · extra · note
    "Are we there?": "¿Hemos llegado?", // 8 · extra · kai
    "You look, you're closer.": "Mira tú, que estás más cerca.", // 8 · extra · juno
    "Dock nine.": "Muelle nueve.", // 8 · extra · fourteen
    "He looks toward the dock.": "Mira hacia el muelle.", // 8 · extra · note
    "There is somebody.": "Hay alguien.", // 8 · extra · fourteen
    "There is somebody. On his feet, very straight, with his cape on right and the clasp on the other side. He has a cup in each hand.": "Hay alguien. De pie, muy tieso, con la capa bien puesta y el broche en el otro lado. Lleva una taza en cada mano.", // 8 · extra · note
    "It is the first time that they have seen him in color. All of him.": "Es la primera vez que lo ven en color. Todo él.", // 8 · extra · note
    "{K} looks at him. He looks him up and down. For a long time.": "{K} se queda mirándolo. Lo mira de arriba abajo. Mucho rato.", // 8 · extra · note
    "He looks behind him. People are coming out to look. Everybody's ears are very high.": "Mira detrás de él. Hay gente saliendo a mirar. Tienen todos las orejas muy levantadas.", // 8 · extra · note
    "…I believe so.": "…Creo que sí.", // 8 · extra · contact
    "He gives them the coffees.": "Les da los cafés.", // 8 · extra · note
    "I owed you two.": "Os debía dos.", // 8 · extra · contact
    "So we're even?": "Entonces, ¿estamos en paz?", // 8 · extra · juno
    "He thinks about it. It is the best answer that he has ever given.": "Lo piensa. Es la mejor respuesta que ha dado nunca.", // 8 · extra · note
    "No, not at all.": "No, para nada.", // 8 · extra · contact
    "Fourteen is the last one off. On the dock there is a small table and somebody very young, with a notebook, who doesn't know what to do. Nobody has ever arrived at that dock.": "Fourteen se baja el último. En el muelle hay una mesa pequeña y alguien muy joven, con un cuaderno, que no sabe qué hacer. Nadie ha llegado nunca a ese muelle.", // 8 · extra · note
    "Um… Name of the captain, please.": "Eh… Nombre del capitán, por favor.", // 8 · extra · clerk
    "The two of them open their mouths at the same time.": "Los dos abren la boca a la vez.", // 8 · extra · note
    "Do you hear that?": "¿Oyes eso?", // 8 · callin · first
    "Hear what?": "¿El qué?", // 8 · callin · second
    "There's somebody calling for help.": "Hay alguien pidiendo socorro.", // 8 · callin · first
    "*We're* calling for help.": "*Nosotros* estamos pidiendo socorro.", // 8 · callin · second
    "They're closer.": "Están más cerca.", // 8 · callin · first
    "…Who is it?": "…¿Quién es?", // 8 · callin · second
    "It just says \"{ME}.\"": "Solo pone «{ME}».", // 8 · callin · first
    "How far?": "¿A cuánto?", // 8 · callin · second
    "Down.": "Abajo.", // 8 · callin · first
    "It's all water.": "Es todo agua.", // 8 · callin · second
    "Then we'll get wet.": "Pues nos mojaremos.", // 8 · callin · first
    "There's nobody here. Just this.": "No hay nadie. Solo esto.", // 8 · callin · first
    "We came all the way down here for a transistor?": "¿Hemos bajado hasta aquí por un transistor?", // 8 · callin · second
    "Well, it said please.": "Es que lo pedía por favor.", // 8 · callin · first
    "Turn it off and come up.": "Apágalo y sube.", // 8 · callin · second
    "Wait.": "Espera.", // 8 · callin · first
    "There's something shining.": "Hay algo que brilla.", // 8 · callin · first
    "…Nothing. I thought somebody was calling for help.": "…Nada. Me había parecido que alguien pedía socorro.", // 8 · passby · first
    "What's down there?": "¿Qué hay ahí abajo?", // 8 · passby · second
    "Water.": "Agua.", // 8 · passby · first
    "Write it down.": "Apúntalo.", // 8 · passby · second
    "Write what down? \"Water\"?": "¿Que apunte qué? ¿«Agua»?", // 8 · passby · first
    "…Never mind.": "…Déjalo.", // 8 · passby · second
    "Hask puts out two plates. Then, one more. He has sat down.": "Hask pone dos platos. Después, uno más. Se ha sentado.", // 8 · years · note
    "Hask puts out two plates. He has written our number on the wall, in case we forget that he has a phone.": "Hask pone dos platos. Ha escrito nuestro número en la pared, por si se nos olvida que tiene teléfono.", // 8 · years · note
    "A historian maintains that the signature belongs to a nine-year-old child.": "Un historiador sostiene que la firma es de un niño de nueve años.", // 8 · years · note
    "A historian writes \"Marow.\" A letter arrives.": "Un historiador escribe «Marow». Recibe una carta.", // 8 · years · note
    "A historian concludes that it was nobody. Fourteen requests a hearing.": "Un historiador concluye que no era nadie. Fourteen pide audiencia.", // 8 · years · note
    "Forty-one people rent a restaurant. There is one chair too many. They don't know who to invite.": "Cuarenta y una personas alquilan un restaurante. Sobra una silla. No saben a quién invitar.", // 8 · years · note
    "Six hundred ships come back, pushing and shoving. They all say the same thing: \"We were warned.\"": "Seiscientas naves vuelven empujándose unas a otras. Todas dicen lo mismo: «Nos avisaron».", // 8 · years · note
    "No assistance was rendered. *There was a box for this.*": "No se prestó ayuda. *Para esto había casilla.*", // 8 · years · note
    "Somebody goes past a tower that has gone dark. Doesn't stop. Gets home.": "Alguien pasa por delante de una torre apagada. No se para. Llega a casa.", // 8 · years · note
    "There is a town around a light. It is forty ships tied together with rope. They call it The Left.": "Hay un pueblo alrededor de una luz. Son cuarenta naves atadas con cuerda. Se llama La Izquierda.", // 8 · years · note
    "A drawing turns up: how to hold a door. It is very well done.": "Aparece un plano: cómo sujetar una puerta. Está muy bien dibujado.", // 8 · years · note
    "Perrin, stoker, comes out of a door. He asks what time it is. He is given three different answers.": "Perrin, fogonero, sale de una puerta. Pregunta la hora. Le dan tres distintas.", // 8 · years · note
    "Of the ones who got out, nine got somewhere. They write to each other.": "De los que salieron, nueve llegaron a alguna parte. Se escriben.", // 8 · years · note
    "There are fourteen cells still full. Somebody goes on feeding them.": "Quedan catorce celdas llenas. Alguien les sigue dando de comer.", // 8 · years · note
    "In a barracks they read out a list every year. \"The one with the bread. The one who was out late. The one with you-hang-up. And the other one.\"": "En un cuartel se lee una lista todos los años. «El del pan. La que salía tarde. El de cuelga tú. Y su pareja.»", // 8 · years · note
    "Somebody hears in the ice that there's cake in the fridge. Goes to look. There isn't. Bakes one.": "Alguien oye en el hielo que hay tarta en la nevera. Va a mirar. No hay. Hace una.", // 8 · years · note
    "\"They told us before dinner.\" It gets told with a laugh.": "«Nos lo dijeron antes de cenar.» Lo cuenta riéndose.", // 8 · years · note
    "\"It was a very quiet dinner.\" It doesn't get told with a laugh.": "«Cenamos muy tranquilos.» No lo cuenta riéndose.", // 8 · years · note
    "Somebody walks up to the door of the *Prosperity*. Lisa opens it before they can knock. It isn't out of habit: she heard footsteps. *Day 179.*": "Llaman a la puerta del *Prosperity*. Lisa abre antes de que llamen. No es por costumbre: ha oído pasos. *Día 179.*", // 8 · years · note
    "Somebody finds a notebook. It ends on day 178.": "Alguien encuentra un cuaderno. Acaba en el día 178.", // 8 · years · note
    "Seven plates. Dirty.": "Siete platos. Sucios.", // 8 · years · note
    "Two racers cross the line at the same time. They are still arguing about who pays.": "Dos corredores cruzan la meta a la vez. Siguen discutiendo quién paga.", // 8 · years · note
    "There is a receipt on a table, in an empty ship. \"Kindly do not lose it.\"": "Hay un recibo encima de una mesa, en una nave vacía. «Se ruega no perderlo.»", // 8 · years · note
    "A ship gets lost two days from home. Then another one.": "Una nave se pierde a dos días de su casa. Luego, otra.", // 8 · years · note
    "There are forty-one places that still don't appear anywhere.": "Hay cuarenta y un sitios que siguen sin salir en ninguna parte.", // 8 · years · note
    "A ship finds its route on shelf nine. Then a thousand do.": "Una nave encuentra la ruta en el estante nueve. Luego, mil.", // 8 · years · note
    "Somebody visits place thirty-two. *It is not on file whether they called first.*": "Alguien visita el sitio treinta y dos. *No consta si llamó antes.*", // 8 · years · note
    "There is a gap in the fence of the garden. On the inside, somebody has put a bench.": "En la valla del jardín hay un hueco. Por dentro le han puesto un banco.", // 8 · years · note
    "The garden is closed. There are new knuckle marks on the door. They are on the inside.": "El jardín está cerrado. Hay marcas de nudillos nuevas en la puerta. Son de dentro.", // 8 · years · note
    "A diplomat asks for the floor and reads article forty out loud. They take away his epaulettes.": "Un diplomático pide la palabra y lee en voz alta el artículo cuarenta. Le quitan las charreteras.", // 8 · years · note
    "A little tag arrives at House Volkov, with a note. \"End of the deposit.\" There are two hundred and thirteen left.": "A la Casa Volkov llega una chapita, con una nota. «Fin del depósito.» Quedan doscientas trece.", // 8 · years · note
    "There are a hundred and ninety left.": "Quedan ciento noventa.", // 8 · years · note
    "A diplomat reads article forty out loud. They take away his epaulettes. He goes back to the temple. There is a jacket of his on hook one hundred and twelve.": "Un diplomático lee en voz alta el artículo cuarenta. Le quitan las charreteras. Vuelve al templo. Hay una chaqueta suya colgada en el gancho ciento doce.", // 8 · years · note
    "A fourth one has come. They have stayed.": "Ha venido un cuarto. Se ha quedado.", // 8 · years · note
    "The chamberlain says that nobody is home. He says it once an hour.": "El chambelán dice que no hay nadie. Lo dice una vez por hora.", // 8 · years · note
    "A very famous messenger turns down a job. She says that it's warm.": "Una mensajera muy famosa rechaza un encargo. Dice que está caliente.", // 8 · years · note
    "In a house with a line for the bathroom, somebody sits down in the varnished chair. She says that it's sticky.": "En una casa con cola para el baño, alguien se sienta en la silla barnizada. Dice que está pegajosa.", // 8 · years · note
    "In Red Wake there are thirty-two hulls in the dark. In one of them somebody has made tea. There are two cups.": "En Red Wake hay treinta y dos cascos a oscuras. En uno han hecho té. Hay dos tazas.", // 8 · years · note
    "Corvane does the dishes. He counts them. He makes it thirty-three.": "Corvane friega. Los cuenta. Le salen treinta y tres.", // 8 · years · note
    "A ship hears something coughing in the dark. Inside there is a light on, a telephone, and a chair that nobody has used.": "Una nave oye toser en la oscuridad. Dentro hay una luz encendida, un teléfono y una silla sin estrenar.", // 8 · years · note
    "Nobody goes that way anymore. The other way takes nine days longer.": "Por ahí ya no pasa nadie. Por el otro lado se tardan nueve días más.", // 8 · years · note
    "House Kurogane discontinues live fiber. Somebody had asked whose it was, out loud, in a meeting.": "La Casa Kurogane retira la fibra viva. Alguien preguntó de quién era, en voz alta, en una reunión.", // 8 · years · note
    "The record of the *Good Hour* is corrected: four hundred and eleven people. Next to it there is a name, of a girl who had a fever.": "Se corrige el acta de la *Buena Hora*: cuatrocientas once personas. Al lado hay un nombre, el de una niña que tuvo fiebre.", // 8 · years · note
    "A merchant answers a distress call in four seconds.": "Una comerciante contesta a una llamada de socorro en cuatro segundos.", // 8 · years · note
    "House Joric abolishes a form.": "La Casa Joric suprime un impreso.", // 8 · years · note
    "Informant: ~███~.": "Informante: ~███~.", // 8 · informant · note
    "I crossed it out myself. Not well enough.": "Lo he tachado yo. No lo bastante.", // 8 · informant · note
    "Somebody has lifted the ink with steam.": "Alguien ha levantado la tinta con vapor.", // 8 · informant · note
    "And smaller, underneath: It looks terrible when it isn't crossed out.": "Y debajo, más pequeño: Queda fatal sin tachar.", // 8 · journal · note
    "Hask keeps asking about you. I told him you're late.": "Hask pregunta por ti. Le he dicho que llegas tarde.", // 8 · journal · note
    "I carry people. Just around here, there isn't anything else. They all ask why I have an empty chair. I say it's reserved.": "Llevo gente. De aquí al lado, no hay otra cosa. Todos preguntan por qué llevo una silla vacía. Digo que está reservada.", // 8 · journal · note
    "I looked at a report twice. TWICE. I haven't told anybody. I'm telling you.": "He mirado un informe dos veces. DOS. No se lo he contado a nadie. Te lo cuento a ti.", // 8 · journal · note
    "They asked me to sign off on a minor fault. I asked how much. I asked *how much*, {J}!": "Me han pedido que firme una avería leve. He preguntado cuánto. ¡He preguntado *cuánto*, {J}!", // 8 · journal · note
    "I told the nine-page joke wrong. It's better without the commas.": "He contado mal el chiste de las nueve páginas. Era sin las comas.", // 8 · journal · note
    "The old girl won't start. I've got her in the garden. The kids play inside. I don't let them sit in the second chair. Sometimes I do.": "La vieja no arranca. La tengo en el jardín. Los críos juegan dentro. A la segunda silla no los dejo subir. A veces sí.", // 8 · journal · note
    "There are two chairs. I kept yours for you.": "Hay dos sillas. Te guardé la tuya.", // 8 · journal · note
    "A boat, drawn next to it.": "Un barco, dibujado al lado.", // 8 · journal · note
    "Nobody has crossed it out.": "No lo ha tachado nadie.", // 8 · journal · note
    "I've put the date again. In case somebody wants to correct it.": "He vuelto a poner la fecha. Por si alguien quiere corregirla.", // 8 · journal · note
    "I fix ships. Without the network they aren't going anywhere, but people want them fixed.": "Reparo naves. Sin red no van a ningún sitio, pero la gente las quiere arregladas.", // 8 · journal · note
    "Today I wrote \"major\" on an inspection. They got very angry. The ship didn't go out. They're all having dinner.": "Hoy he puesto «grave» en una revisión. Se han enfadado mucho. La nave no salió. Están todos cenando.", // 8 · journal · note
    "I silenced an alarm by mistake. I sat down on the floor. I thought: forty seconds is nothing, {K}. A person doesn't even have time to wake up.": "He silenciado una alarma sin querer. Me he sentado en el suelo. He pensado: cuarenta segundos son poquísimo, {K}. No le da tiempo a uno a despertarse.", // 8 · journal · note
    "I've stopped dyeing the streak. It's all of it now.": "Me he dejado de teñir el mechón. Ahora es todo.", // 8 · journal · note
    "I bought a cushion for the chair. Yes, I know.": "Le he comprado un cojín a la silla. Sí, ya sé.", // 8 · journal · note
    "An R, gone over twice.": "Una erre, repasada.", // 8 · journal · note
    "There is a closed channel that doesn't go anywhere. {J} opens it at night. She says how the day went. It isn't much.": "Hay un canal cerrado que no va a ningún sitio. {J} lo abre por las noches. Dice cómo ha ido el día. No es gran cosa.", // 8 · channel · note
    "It was sunny today.": "Hoy ha hecho sol.", // 8 · channel · note
    "My knee hurt today.": "Hoy me ha dolido la rodilla.", // 8 · channel · note
    "\"Fine?\"": "«¿Bien?»", // 8 · channel · note
    "Come on, gorgeous.": "Venga, guapa.", // 4.5 · half · kai
    "Come on.": "Venga.", // 4.5 · half · kai
    "How long is it since the box made a sound?": "¿Cuánto hace que no suena la caja?", // 4.5 · half · juno
    "Four minutes.": "Cuatro minutos.", // 4.5 · half · fourteen
    "This time I said so.": "Esta vez lo he dicho.", // 4.5 · half · fourteen
    "That box has one gate left in it.": "A esa caja le queda una puerta.", // 4.5 · half · contact
    "But we just filled it up.": "Pero si la llenamos hace nada.", // 4.5 · half · kai
    "You took off it what was weighing it down. You did not feed it.": "Le quitasteis lo que le pesaba. No le disteis de comer.", // 4.5 · half · contact
    "That box has half a gate left in it.": "A esa caja le queda media puerta.", // 4.5 · half · contact
    "What's half a gate?": "¿Qué es media puerta?", // 4.5 · half · kai
    "The going in.": "La de entrar.", // 4.5 · half · contact
    "Can it be filled?": "¿Se puede llenar?", // 4.5 · half · juno
    "Nobody knows. It can be left to rest. There is a smaller thing that does the same work.": "No sabe nadie. Se la puede dejar descansar. Hay una cosa más pequeña que hace el mismo trabajo.", // 4.5 · half · contact
    "Are you talking about a pearl?": "¿Está hablando de una perla?", // 4.5 · half · lisa
    "What pearl?": "¿Qué perla?", // 4.5 · half · juno
    "Well… a pearl. What you put in to jump. What do you people jump with?": "Pues… una perla. Lo que se pone para saltar. ¿Con qué saltáis vosotros?", // 4.5 · half · lisa
    "With a gate.": "Con una puerta.", // 4.5 · half · kai
    "Oh, that's right.": "Ay, es verdad.", // 4.5 · half · lisa
    "It's a ball, about so. The time that should land on you, it eats it instead. They gave us ours in a little box with a clasp. You signed when you took it, and you signed when you gave back what was left.": "Es una bola, así. El tiempo que te tendría que caer encima se lo come ella. A nosotros nos la daban en una cajita con cierre. Firmabas al cogerla y firmabas al devolver lo que quedara.", // 4.5 · half · lisa
    "And what was left?": "¿Y qué quedaba?", // 4.5 · half · juno
    "Something like an eggshell. You had to give the shell back too. They counted them.": "Como una cáscara de huevo. Había que devolver la cáscara también. Las contaban.", // 4.5 · half · lisa
    "Where do they get them?": "¿De dónde las sacan?", // 4.5 · half · kai
    "No idea.": "Ni idea.", // 4.5 · half · lisa
    "They come in a case. With a bow.": "Vienen en un estuche. Con un lazo.", // 4.5 · half · odile
    "I've been selling them for twenty years, and it never crossed my mind to ask. It was a very good bow.": "Llevo veinte años vendiéndolas y no se me ha ocurrido preguntarlo. Es que el lazo era muy bueno.", // 4.5 · half · odile
    "My department got one a year. I spent it on coming here. They told me not to complain, there aren't any to be had.": "A mi departamento le tocaba una al año. La gasté en venir. Dijeron que no me quejara, que de eso no hay.", // 4.5 · half · bram
    "I know of a place.": "Sé un sitio.", // 4.5 · half · contact
    "That you do not say where it is.": "A que no digáis dónde está.", // 4.5 · half · contact
    "And who are we going to tell?": "¿Y a quién se lo vamos a decir?", // 4.5 · half · kai
    "When one tells a thing like that, one is never thinking of anybody in particular.": "Cuando se cuenta algo así, nunca se está pensando en nadie en concreto.", // 4.5 · half · contact
    "That's water.": "Eso es agua.", // 4.5 · arrive · kai
    "That's *all* the water.": "Es *toda* el agua.", // 4.5 · arrive · juno
    "It's fine. It's a spaceship. It's airtight.": "No pasa nada. Es una nave espacial. Es estanca.", // 4.5 · arrive · kai
    "It's airtight so the air won't get out. It's never had to stop anything from getting in.": "Es estanca para que el aire no salga. Nunca ha tenido que evitar que entrara nada.", // 4.5 · arrive · juno
    "…Is that different?": "…¿Es distinto?", // 4.5 · arrive · kai
    "You tell me. You're the one with your feet next to the hatch.": "Dímelo tú, que tienes los pies al lado de la compuerta.", // 4.5 · arrive · juno
    "They both look at the hatch. Nothing comes in.": "Se quedan los dos mirando la compuerta. No entra nada.", // 4.5 · arrive · note
    "Good girl.": "Buena chica.", // 4.5 · arrive · kai
    "There is a fish.": "Hay un pez.", // 4.5 · streams · fourteen
    "That's nice.": "Qué bien.", // 4.5 · streams · kai
    "It is going to cross.": "Va a cruzar.", // 4.5 · streams · fourteen
    "It went in small. Now it is big. Now it is very old. Now it is bones.": "Ha entrado pequeño. Ahora es grande. Ahora es muy mayor. Ahora es una raspa.", // 4.5 · streams · fourteen
    "They are very nicely arranged.": "Está muy bien puesta.", // 4.5 · streams · fourteen
    "How long did that take?": "¿Cuánto ha tardado?", // 4.5 · streams · juno
    "For us, as long as it takes to say it. For the fish, nine years.": "Nosotros, lo que se tarda en decirlo. El pez, nueve años.", // 4.5 · streams · fourteen
    "It's time. It comes down through there the way water comes down, and it takes you with it.": "Es tiempo. Baja por ahí igual que baja el agua, y te lleva.", // 4.5 · streams · lisa
    "And if it catches us?": "Y si nos coge a nosotros, ¿qué?", // 4.5 · streams · kai
    "Us, the box covers. With whatever it's got left.": "A nosotros nos tapa la caja. Lo que le quede.", // 4.5 · streams · lisa
    "Lisa has taken something round off the wall, with a needle, and she has screwed it on top of the panel.": "Lisa ha desmontado algo redondo de la pared, con una aguja, y lo ha atornillado encima del panel.", // 4.5 · gauge · note
    "That's the meter from the shower.": "Eso es el contador de la ducha.", // 4.5 · gauge · juno
    "It's the only thing on this ship that measures what gets used up.": "Es lo único que había en la nave que mide lo que se gasta.", // 4.5 · gauge · lisa
    "I put it in. There's a chart with the turns.": "Lo puse yo. Hay una tabla con los turnos.", // 4.5 · gauge · juno
    "What chart?": "¿Qué tabla?", // 4.5 · gauge · kai
    "It's in showers. Every time one of those catches us, the box pays, and it goes down here. You've got {showers}.": "Está en duchas. Cada vez que nos coja una de esas, lo paga la caja, y aquí baja. Tenéis {showers}.", // 4.5 · gauge · lisa
    "And when it gets to zero?": "¿Y cuando llegue a cero?", // 4.5 · gauge · kai
    "You're out of hot water.": "Que se acaba el agua caliente.", // 4.5 · gauge · lisa
    "No, but really.": "No, pero de verdad.", // 4.5 · gauge · kai
    "Really is the fish.": "De verdad es lo del pez.", // 4.5 · gauge · lisa
    "Don't listen to them, meter. You read whatever you feel like. You do it beautifully.": "No les hagas caso, contador. Tú marca lo que te salga, que lo haces precioso.", // 4.5 · gauge · tikka
    "It is the first time that everyone is looking at the meter.": "Es la primera vez que todos miran el contador.", // 4.5 · gauge · fourteen
    "One shower.": "Una ducha.", // 4.5 · swirl · fourteen
    "Already? That was it? Well, that wasn't so…": "¿Ya? ¿Eso ha sido todo? Pues tampoco…", // 4.5 · swirl · kai
    "My sandwich had a birthday.": "Mi bocadillo ha cumplido años.", // 4.5 · swirl · kai
    "Hard to say. It's got a beard.": "Es difícil decirlo. Tiene barba.", // 4.5 · swirl · kai
    "The floor opens onto a plain. The headlight runs over shells, one beside another, as far as it reaches.": "El fondo se abre en una llanura. El foco barre conchas, una al lado de otra, hasta donde alumbra.", // 4.5 · bank · note
    "There are eleven thousand. On this side.": "Hay once mil. En este lado.", // 4.5 · bank · fourteen
    "In six years I've seen four. Four altogether.": "En seis años he visto cuatro. Cuatro en total.", // 4.5 · bank · lisa
    "With one of those, on my street, you buy the street.": "Con una como esa, en mi calle, se compra la calle.", // 4.5 · bank · odile
    "She is counting on her fingers. She stops.": "Está contando con los dedos. Se para.", // 4.5 · bank · note
    "Eleven thousand streets. There aren't eleven thousand streets.": "Once mil calles. No hay once mil calles.", // 4.5 · bank · odile
    "So?": "¿Entonces?", // 4.5 · bank · kai
    "So they're worth nothing. If people knew there were this many, they'd be worth nothing.": "Entonces no valen nada. Si la gente supiera que hay tantas, no valdrían nada.", // 4.5 · bank · odile
    "What gets sold is the case. That it's small.": "Lo que se vende es el estuche. Que sea pequeño.", // 4.5 · bank · odile
    "I asked for two, one year. To get a little further. They sent me a very polite letter: \"Regrettably, the resource is scarce.\"": "Pedí dos, un año. Para llegar un poco más lejos. Me mandaron una carta muy educada: «Lamentablemente, el recurso es escaso».", // 4.5 · bank · bram
    "He looks out of the window. He looks for a long while.": "Mira por la ventanilla. Mira mucho rato.", // 4.5 · bank · note
    "The handwriting was beautiful.": "La letra era preciosa.", // 4.5 · bank · bram
    "One of the shells is half open. Inside there is a ball the size of a fist, gray, with not much shine to it. It is humming. It is the same note as the box.": "Una concha está entreabierta. Dentro hay una bola del tamaño de un puño, gris, sin mucho brillo. Hace un ruidito. Es la misma nota que la caja.", // 4.5 · bank · note
    "And an oyster makes this?": "¿Y esto lo hace una ostra?", // 4.5 · bank · kai
    "A grain of sand gets inside. They can't throw it out, and it's sharp. So they cover it up. A very thin layer every day, until it stops hurting.": "Se les mete dentro un grano de arena. No lo pueden echar, y pincha. Así que lo van tapando. Una capa muy fina cada día, hasta que deja de notarse.", // 4.5 · bank · juno
    "There's no sand here.": "Aquí no hay arena.", // 4.5 · bank · kai
    "Something else gets in. A while of the kind that gets inside you and won't leave.": "Se les meterá otra cosa. Un rato de esos, que les entra y no se les va.", // 4.5 · bank · juno
    "And how long does it take them?": "¿Y cuánto tardan?", // 4.5 · bank · kai
    "To make one like that…": "En hacer una así…", // 4.5 · bank · juno
    "Years. Five. Six.": "Años. Cinco. Seis.", // 4.5 · bank · juno
    "Neither of them says anything. {K} is looking at his hands, and {J} has put the white lock of hair behind her ear.": "No dicen nada. {K} se está mirando las manos, y {J} se ha colocado el mechón blanco detrás de la oreja.", // 4.5 · bank · note
    "And it comes out pretty.": "Y se queda bonita.", // 4.5 · bank · kai
    "The pearl? Nobody's.": "¿La perla? De nadie.", // 4.5 · bank · kai
    "Somebody was making it.": "Alguien la estaba haciendo.", // 4.5 · bank · fourteen
    "{K} pulls a button off his jacket and leaves it in the shell, where the ball was. The shell closes, slowly.": "{K} se arranca un botón de la chaqueta y lo deja dentro de la concha, en el sitio de la bola. La concha se cierra, despacio.", // 4.5 · bank · note
    "I sewed that button on for you.": "Ese botón te lo cosí yo.", // 4.5 · bank · juno
    "So it's got something to do.": "Para que tenga algo que hacer.", // 4.5 · bank · kai
    "And that's it? One?": "¿Y ya está? ¿Una?", // 4.5 · bank · lisa
    "We need one.": "Nos hace falta una.", // 4.5 · bank · kai
    "Nobody takes *one*.": "Nadie coge *una*.", // 4.5 · bank · lisa
    "She looks at the plain again.": "Vuelve a mirar el banco.", // 4.5 · bank · note
    "Well. The first one did, I guess.": "Bueno. El primero, sí.", // 4.5 · bank · lisa
    "Oh. Oh, but look how round you are. No, no, don't you hide from me. Are you cold? We'll soon fix that. There's an engine here just dying to meet you.": "Uy. Uy, pero qué redonda eres tú. No, no te me escondas. ¿Tienes frío? Eso se te quita enseguida, que aquí hay un motor que está deseando conocerte.", // 4.5 · pearl · tikka
    "I'm gonna… I'll be in the galley.": "Voy a… voy a estar en la cocina.", // 4.5 · pearl · kai
    "Slowly, engine. Don't rush, you'll scare her. Like that. Like that… Did you all hear the noise it made?": "Despacito, motor. No te lances, que la asustas. Así. Así… ¿Habéis oído el ruido que ha hecho?", // 4.5 · pearl · tikka
    "I have switched my ears off.": "He apagado los oídos.", // 4.5 · pearl · fourteen
    "Tikka. Is this what yours was missing?": "Tikka. ¿Esto es lo que le faltaba al tuyo?", // 4.5 · pearl · juno
    "…Yes. That. It was missing that.": "…Sí. Eso. Le faltaba eso.", // 4.5 · pearl · tikka
    "She tightens a bolt that was already tight.": "Aprieta un tornillo que ya estaba apretado.", // 4.5 · pearl · note
    "Who did this?": "¿Quién ha hecho esto?", // 4.5 · pearl · lisa
    "Did what?": "¿El qué?", // 4.5 · pearl · juno
    "There's a hole in the engine. A round one. It wasn't here yesterday.": "En el motor hay un hueco. Redondo. Ayer no estaba.", // 4.5 · pearl · lisa
    "A hole? Did we get hit?": "¿Un agujero? ¿Nos han dado?", // 4.5 · pearl · kai
    "No, no, somebody *made* it. It's been filed by hand.": "Que no, que está *hecho*. Está limado a mano.", // 4.5 · pearl · lisa
    "She runs a finger around it.": "Pasa el dedo.", // 4.5 · pearl · note
    "And they took the edges off, so nobody gets cut.": "Y le han matado los cantos, para que no se corte uno.", // 4.5 · pearl · lisa
    "They put the pearl in. It goes in the first time, with no play. When it turns, it clicks.": "Ponen la perla. Entra a la primera, sin holgura. Al girar hace clic.", // 4.5 · pearl · note
    "There is a note, stuck on the inside. It says: \"Slowly.\"": "Hay una nota, pegada por dentro. Pone: «Despacio».", // 4.5 · pearl · fourteen
    "Who left us that?": "¿Quién nos la ha dejado?", // 4.5 · pearl · kai
    "It is not signed. It is addressed to the engine.": "No firma. Va dirigida al motor.", // 4.5 · pearl · fourteen
    "Somebody is singing the low part.": "Alguien está cantando la parte de abajo.", // 4.5 · answers · fourteen
    "What low part?": "¿Qué parte de abajo?", // 4.5 · answers · kai
    "A shadow goes by under the ship. It takes a very long time to finish going by. Then an eye, that fills the whole window.": "Una sombra pasa por debajo de la nave. Tarda muchísimo en acabar de pasar. Luego, un ojo, que ocupa la ventanilla entera.", // 4.5 · answers · note
    "It's looking at us.": "Nos está mirando.", // 4.5 · answers · kai
    "No. It's looking at the box.": "No. Está mirando la caja.", // 4.5 · answers · juno
    "Like when you see somebody you know from somewhere, and you can't place them.": "Como cuando ves a alguien que te suena, y no caes.", // 4.5 · answers · juno
    "It knew whoever made them. It is thinking where it has seen that face.": "Conoció a quien las hacía. Está pensando dónde ha visto esa cara.", // 4.5 · answers · thread
    "It's very old. It isn't angry. It just hasn't remembered yet why it should be.": "Es muy viejo. No está enfadado. Todavía no se ha acordado de por qué tenía que estarlo.", // 4.5 · answers · caelis
    "The eye closes. It opens.": "El ojo se cierra. Se abre.", // 4.5 · answers · note
    "It has remembered.": "Ya se ha acordado.", // 4.5 · answers · fourteen
    "I don't think you can. It's gone back down.": "No creo que se pueda. Se ha vuelto a bajar.", // 4.5 · after · juno
    "It is still singing. Softer.": "Sigue cantando. Más flojo.", // 4.5 · after · fourteen
    "I think that it does it in its sleep.": "Creo que lo hace dormido.", // 4.5 · after · fourteen
    "Something comes loose from the hull, turns over twice, and falls, slowly, toward the dark.": "Algo se suelta del casco, da dos vueltas y cae, despacio, hacia lo oscuro.", // 4.5 · two · note
    "What was that?": "¿Qué ha sido eso?", // 4.5 · two · juno
    "Nothing. The transistor from the beacon, with the beacon behind it. Two credits.": "Nada. El transistor de la baliza, con la baliza detrás. Dos créditos.", // 4.5 · two · lisa
    "The knock has turned it on.": "Se ha encendido con el golpe.", // 4.5 · two · fourteen
    "THIS IS THE SHIP OF {ME} MARROW. RESCUE, PLEASE. THIS IS THE SHIP OF {ME} MARROW.": "AQUÍ LA NAVE DE {ME} MARROW. RESCATE, POR FAVOR. AQUÍ LA NAVE DE {ME} MARROW.", // 4.5 · two · beacon
    "\"Please\"?": "¿«Por favor»?", // 4.5 · two · kai
    "I added that. I thought that it helped.": "Lo añadí yo. Me pareció que ayudaba.", // 4.5 · two · fourteen
    "You have dropped something.": "Se os ha caído una cosa.", // 4.5 · two · contact
    "We saw. It's okay, we've got more.": "Ya la hemos visto. Da igual, tenemos más.", // 4.5 · two · kai
    "Pick it up.": "Cogedla.", // 4.5 · two · contact
    "Are you asking us for something?": "¿Nos estás pidiendo algo?", // 4.5 · two · juno
    "Yes. I do not know whether it shows. I never do it.": "Sí. No sé si se nota. No lo hago nunca.", // 4.5 · two · contact
    "Why do you want us to pick it up?": "¿Por qué quieres que la cojamos?", // 4.5 · two · juno
    "That one I cannot sell.": "Eso no lo puedo vender.", // 4.5 · two · contact
    "Nor give away.": "Regalar, tampoco.", // 4.5 · two · contact
    "How long does the battery last?": "¿Cuánto le dura la pila?", // 4.5 · two · kai
    "It's one of the good ones. A hundred-odd years.": "Es de las buenas. Ciento y pico años.", // 4.5 · two · lisa
    "So we go down, and that's that.": "Pues se baja, y ya está.", // 4.5 · two · juno
    "With what? There are three currents down there, and this says zero. We'd have to burn something. And the only thing that burns enough is the good stuff.": "¿Con qué? Ahí abajo hay tres corrientes, y esto marca cero. Habría que quemar algo. Y lo único que quema bastante es lo bueno.", // 4.5 · two · lisa
    "A light comes on, on the panel, with a name on it: {BEST}.": "En el panel se enciende una luz, con un nombre: {BEST}.", // 4.5 · two · note
    "He's gotten us out of everything, and he's never asked for a thing. Not once. I'm going down.": "Nos ha sacado de todo, y no ha pedido nunca nada. Ni una vez. Yo bajo.", // 4.5 · two · kai
    "There are two calls waiting, and that's the best gun on the whole ship. It's two credits, {K}.": "Hay dos llamadas esperando, y eso es lo que mejor dispara de toda la nave. Son dos créditos, {K}.", // 4.5 · two · juno
    "THIS IS THE SHIP OF {ME} MARROW. RESCUE, PLEASE.": "AQUÍ LA NAVE DE {ME} MARROW. RESCATE, POR FAVOR.", // 4.5 · down · beacon
    "I have it. It is still asking to be rescued.": "La tengo. Sigue pidiendo rescate.", // 4.5 · down · fourteen
    "I told it that we had come.": "Le he dicho que ya hemos venido.", // 4.5 · down · fourteen
    "I owe you one.": "Os debo una.", // 4.5 · down · contact
    "That one's free.": "Esta es gratis.", // 4.5 · down · kai
    "…That cannot be done.": "…Eso no se puede hacer.", // 4.5 · down · contact
    "It's done.": "Ya está hecho.", // 4.5 · down · kai
    "It is still saying your name.": "Sigue diciendo tu nombre.", // 4.5 · up · fourteen
    "It'll get tired of it.": "Ya se cansará.", // 4.5 · up · kai
    "No. I put it together. It does not get tired.": "No. La monté yo. No se cansa.", // 4.5 · up · fourteen
    "It says nothing more. But it does not hang up: the line stays open for a good while, with that figure looking somewhere else.": "No dice nada más. Pero no cuelga: la línea se queda abierta un buen rato, con esa silueta mirando hacia otro sitio.", // 4.5 · up · note
    "I get the shower first.": "Primero yo en la ducha.", // 4.5 · table · kai
    "There's no shower. We used it up.": "No hay ducha. La hemos gastado.", // 4.5 · table · juno
    "All of it.": "Entera.", // 4.5 · table · juno
    "She looks at the wall, where the meter was. The chart with the turns is still up.": "Mira la pared, donde estaba el contador. Allí sigue pegada la tabla de turnos.", // 4.5 · table · note
    "It's the first time anybody's kept to it.": "Es la primera vez que se cumple.", // 4.5 · table · juno
    "The pearl's good for four gates. If we're careful.": "La perla da para cuatro puertas. Con cuidado.", // 4.5 · table · lisa
    "And how many do we need?": "¿Y cuántas nos hacen falta?", // 4.5 · table · kai
    "Okay. Then four's great.": "Vale. Pues cuatro está muy bien.", // 4.5 · table · kai
    "I will write them down. It is easier when one knows what number one is on.": "Las apuntaré. Es más fácil cuando se sabe por qué número se va.", // 4.5 · table · fourteen
    "Eat. The sea makes you hungry.": "Comed. El mar da hambre.", // 4.5 · table · hask
    "We have not been in the water.": "No nos hemos bañado.", // 4.5 · table · fourteen
    "It makes you hungry just the same.": "Da hambre igual.", // 4.5 · table · hask
    "Later, when there is nobody left in the galley, the two of them are looking at the visor. It is off.": "Más tarde, cuando ya no queda nadie en la cocina, los dos hermanos están mirando el visor. Está apagado.", // 4.5 · table · note
    "He hasn't called today.": "Hoy no ha llamado.", // 4.5 · table · kai
    "Yes. Good.": "Sí. Mejor.", // 4.5 · table · juno
    "Neither of them gets up yet.": "Ninguno de los dos se levanta todavía.", // 4.5 · table · note
    "FLOATING ARCHIVE. TWO ASLEEP. SILENCE, PLEASE.": "ARCHIVO FLOTANTE. DOS DORMIDOS. SE RUEGA SILENCIO.", // 4.5 · ahead · archive
    "GARDEN IN ORBIT. TWO ASLEEP. CLOSE THE DOOR BEHIND YOU.": "JARDÍN EN ÓRBITA. DOS DORMIDOS. CIERREN AL ENTRAR.", // 4.5 · ahead · garden
    "I've got no idea which one you take.": "No tengo ni idea de cuál cogéis.", // 4.5 · ahead · lisa
    "A garden. Somebody's got to be watering it.": "Un jardín. Alguien estará regando.", // 4.5 · ahead · kai
    "An archive. Somebody's got to have written it down.": "Un archivo. Alguien lo habrá apuntado.", // 4.5 · ahead · juno
    "Was that a drowning or a hit-and-run?": "¿Eso ha sido un ahogado o un atropello?", // 4.5 · back1 · kai
    "It was Thursday.": "Ha sido el jueves.", // 4.5 · back1 · juno
    "We died of old age. It is the first time that something normal has happened to me.": "Hemos muerto de viejos. Es la primera vez que me pasa algo normal.", // 4.5 · back2 · fourteen
    "Fourteen twenty-seven again.": "Otra vez las 14:27.", // 4.5 · back3 · lisa
    "But it isn't Tuesday. Good.": "Pero no es martes. Bien.", // 4.5 · back3 · lisa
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
  const READY = ['en', 'es'];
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
