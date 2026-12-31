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
    "Songs": "Canciones",
    "Music": "Música",
    "Sounds": "Sonidos",
    "Lettering": "Letras",
    "The Approach": "La Aproximación",
    "Aboard": "A bordo",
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
    "Your story: {name}": "Tu historia: {name}",
    "Chapter one": "Capítulo uno",
    "Chapters": "Capítulos",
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
    "Look for somewhere quieter": "Busca un sitio más tranquilo",
    "Follow the voices": "Sigue las voces",
    "Go with them": "Ve con ellos",
    "Go to the window": "Ve a la ventana",
    "Go to the lights": "Ve hacia las luces",
    "Go to the candle": "Ve hacia la vela",
    "The lever": "La palanca",
    "Go to the lamp": "Ve hacia la lámpara",
    "Go and look": "Ve a mirar",
    "Follow the light": "Sigue la luz",
    "Follow the amber light": "Seguid la luz ámbar",
    "Go to the clearing": "Id al claro",
    "Until midnight": "Hasta medianoche",
    "Go to the Prosperity": "Ve al Prosperity",
    "Follow the lights": "Sigue las luces",
    "The big light, or the Prosperity": "La luz grande, o el Prosperity",
    "Plugging it in {n}%": "Enchufándola {n} %",
    "The socket, or the way out": "El enchufe, o la salida",
    "The light, or the portal": "La luz, o el portal",
    "Shuttle Nine {a}/3 · Repeater {b}/3": "Lanzadera Nueve {a}/3 · Repetidor {b}/3",
    "Enter the gate": "Entra en la puerta",
    "Follow the beacon": "Sigue la baliza",
    "Follow the beat": "Sigue el latido",
    "Enter the portal": "Entra en el portal",
    "The lights, or Corvane": "Las luces, o Corvane",
    "Clear the way": "Ábrete paso",
    "The way out, or the heart": "La salida, o el corazón",
    "Go to the door": "Ve a la puerta",
    "The capsule that is going out": "La cápsula que se apaga",
    "The button, or the light on the rock": "El botón, o la luz de la roca",
    "Handing it over {n}%": "Entregándola: {n} %",
    "Follow the warmth": "Sigue el calor",
    "Waking them {n}%": "Despertándolos {n} %",
    "Stay close to them": "Quédate cerca de ellos",
    "The best thing on board": "Lo mejor que hay a bordo",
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
    "Time: 14:27.": "",
    "Crew: {crew}.": "",
    "SHIP'S LOG. Captain {me} Marrow.": "",
    "SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.": "DIARIO DE A BORDO. Capitán ~{me}~ *{mate}* Marrow.",
    "a hundred and three years": "",
    "~103~ pending confirmation": "",
    "Cargo: one box. Sender: blank. Recipient: blank.": "Carga: una caja. Remitente: en blanco. Destinatario: en blanco.",
    "Paid up front, which ~is great~ *worries me.*": "Nos han pagado por adelantado, ~qué majos~ *y no me gusta.*",
    "Paid up front, which ~worries me~ *is great.*": "Nos han pagado por adelantado, ~y no me gusta~ *qué majos.*",
    "Time: 14:27. ~Still.~ *Again.*": "Hora: 14:27. ~Todavía.~ *Otra vez.*",
    "Crew: two. Cargo: one box, ~one robot.~": "Tripulación: dos. Carga: una caja, ~un robot.~",
    "#CREW: THREE. I COUNTED.#": "#TRIPULACIÓN: TRES. LO HE CONTADO.#",
    "Cargo: one box. It purrs.": "",
    "Destination: home. Distance: {far}": "",
    "I have proposed that we stop writing down the time. They told me that it gets written down in case it changes.": "",
    "I counted twice. The first time I was one short, and it was me.": "",
    "The form asks for the distance. I said so at the table, and everybody started talking about the food.": "",
    "Crew: {crew}, and one more.": "",
    "Cargo: one box. ~It purrs.~ It coughs.": "",
    "Do not throw away the cup.": "",
    "I have counted. There is not one more.": "",
    "This page was written already when I went to write it. It is my handwriting. I had done it very well, so I left it.": "",
    "{me} wrote it by hand. I asked whether I should make a clean copy, and I was told no.": "",
    "I crossed it out myself. It is the first time that I cross out something that is true. I looked for a form for that, and I looked for quite a while.": "",
    "Four people have come to look at the gap. None of them asked. All of them said good night, and it is not night.": "",
    "Fault: none. It does not start.": "",
    "Fuel: it does not use any.": "",
    "I looked up in the manual what to do when it does not start and there is no fault. It says \"wait.\" It does not say what for.": "",
    "That is what we all thought about the box. It is just that it had never run out on us.": "",
    "Gates: ~four~ three.": "",
    "There is a line on the pearl now. Lisa says that it is normal. She says it looking somewhere else.": "",
    "They asked me whether it bores me to always count the same people. I told them that it is the good part.": "",
    "Nobody corrected the name today. I left the page open all night, just in case.": "",
    "Gates: ~three~ two.": "",
    "Informant: unknown. Tall. In a costume.": "",
    "I have been asked not to add anything. I add that I have been asked.": "",
    "Somebody has consulted the archive from outside. They asked for one card only. Number thirty-two.": "",
    "Gates: ~two~ one.": "",
    "Destination: ~home~ inside.": "",
    "Place: the esophagus.": "",
    "I asked. They told me to put \"a place,\" period. There is no place called \"a place, period.\"": "",
    "Nobody has corrected this line. I waited.": "",
    "Time: 14:26.": "",
    "Gates: none. It was this one.": "",
    "Destination: to be decided.": "",
    "Crew: everyone.": "",
    "I tapped the clock a few times. It is working.": "",
    "I have not counted them.": "",
    "I crossed out a name myself, in case it helped. I have been asked not to do it again. By both of them.": "",
    "Chapter {n}": "Capítulo {n}",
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
    "The belt": "El cinturón",
    "The graveyard": "El cementerio",
    "The light": "",
    "Broke it": "",
    "Left it on": "",
    "Corvane asks how": "",
    "The truth": "",
    "A lie": "",
    "An open line": "",
    "Those who sleep in wax": "",
    "Opened the capsules": "",
    "Left the queen with them": "",
    "The last conversations": "",
    "Left them talking": "",
    "A hundred and three": "",
    "Wrote it down": "",
    "Hid it": "",
    "What was said last night": "",
    "Asked": "",
    "Let it be": "",
    "What Ivo asks for": "",
    "What Hask asks for": "",
    "Went for them": "",
    "Did not go": "",
    "The box of the Prosperity": "",
    "Plugged it in": "",
    "Left it alone": "",
    "Two credits": "",
    "Went down for it": "",
    "Left it calling": "",
    "Whose signature it is": "",
    "Somebody else's": "",
    "Both of ours": "",
    "The index": "",
    "Burned it": "",
    "Left it whole": "",
    "A door, further on": "",
    "Promised to close it": "",
    "Refused": "",
    "A question he owes": "",
    "Asked it": "",
    "Kept it": "",
    "A hundred and twelve": "",
    "Gave the best thing on board": "",
    "Somebody is home": "",
    "Turned it off": "",
    "It is not for you": "",
    "Opened it": "",
    "Did not look": "",
    "Over the intercom": "",
    "Said their own": "",
    "Changed the subject": "",
    "Let it go on": "",
    "At dinner time": "",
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
    "A call to Hask": "",
    "Called him": "",
    "Did not call": "",
    "Two doors": "",
    "The one that sounds": "",
    "The one that does not": "",
    "There is a question that you have never asked him. It is written on a piece of paper, folded, in the kitchen drawer. He has seen it. He hasn't opened it. That night he turns off the engine of his ship and crosses the forty meters.": "", // contact · fear
    "You make coffee for her. She takes it without looking. She stops. \"What?\" \"Nothing. It's just that I didn't know you were going to make it for me.\"": "", // lisa · surprise
    "\"Last one to the door…\" You get there at the same time. He is left without the rest of the sentence. It is the first time.": "", // ivo · embarrassment
    "There are eight plates. He puts yours in the place next to his, which is a place now.": "", // hask · complicity
    "She doesn't say anything. The next morning there is a flower behind your ear, and nobody has put it there.": "", // linden · complicity
    "\"You're nervous.\" \"No.\" \"One of us is.\" \"It's you.\" \"…Oh.\"": "", // caelis · embarrassment
    "She takes apart your alarm clock, the lamp and one boot. She doesn't find what she is looking for. She looks at you. \"There are no plans for you,\" she says, and it sounds like the most beautiful thing she has ever said.": "", // setsu · embarrassment
    "There is a form for this. It is forbidden. She fills it in by hand, in triplicate, in very clear handwriting, and eats the three copies.": "", // imani · complicity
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
    "Oh, they're in a terrible hurry.": "", // bloomstrider · enemy · neutral
    "Gently, sprout. But do shoot them.": "", // bloomstrider · enemy · complicity
    "Somebody grew each of those.": "", // bloomstrider · enemy · sadness
    "Let me see. No, the other one. That's just paint.": "", // bloomstrider · hit · neutral
    "Breathe in. Slower. There. Now you may swear.": "", // bloomstrider · hit · complicity
    "I'll stop for you. I always stop. That's the trouble.": "", // bloomstrider · hit · sadness
    "Plants grow around those. You might try.": "", // bloomstrider · wall · complicity
    "It's only a bruise. On both of you.": "", // bloomstrider · wall · neutral
    "Sorry. I made everyone sleepy for a second there.": "", // bloomstrider · wall · embarrassment
    "You're quite good at pruning.": "", // bloomstrider · spree · surprise
    "A weed is only a plant in the wrong place.": "", // bloomstrider · spree · neutral
    "I'll be sorry for them later. I'm slow.": "", // bloomstrider · spree · sadness
    "Stay with me, sprout. Look at the light.": "", // bloomstrider · low · fear
    "I've kept worse alive with less.": "", // bloomstrider · low · neutral
    "Two days. I could have you well in two days.": "", // bloomstrider · low · fear
    "I grew a flower. That was quick, for me.": "", // bloomstrider · miss · surprise
    "It was in too much of a hurry to hit you.": "", // bloomstrider · miss · neutral
    "My roots let go of the floor. All of them.": "", // bloomstrider · miss · embarrassment
    "There. New growth.": "", // bloomstrider · heal · complicity
    "It heals crooked. That's all right. So do trees.": "", // bloomstrider · heal · neutral
    "One more day is still a day.": "", // bloomstrider · heal · sadness
    "Smell it first. You'd be surprised.": "", // bloomstrider · gain · neutral
    "Put it in the light. Let's see what it does.": "", // bloomstrider · gain · complicity
    "Some things you carry for someone else.": "", // bloomstrider · gain · neutral
    "Goodness. That's an entire summer.": "", // bloomstrider · power · surprise
    "My leaves are standing up!": "", // bloomstrider · power · laughter
    "That cost something. Bright things do.": "", // bloomstrider · power · neutral
    "Moss! Look, moss! Hello, moss.": "", // bloomstrider · secret · laughter
    "Damp, dark, and nobody shouting. I'd stay.": "", // bloomstrider · secret · neutral
    "Good soil. Not the right soil. But good.": "", // bloomstrider · secret · sadness
    "Give it a little while. Most things open.": "", // bloomstrider · door · neutral
    "Doors are young. They don't know any better.": "", // bloomstrider · door · complicity
    "I hope someone held it open as long as they could.": "", // bloomstrider · door · sadness
    "Lovely. Do nothing a little longer.": "", // bloomstrider · idle · neutral
    "I've watered you twice. You didn't notice.": "", // bloomstrider · idle · complicity
    "Three thousand six hundred and… I'm counting again.": "", // bloomstrider · idle · sadness
    "Two hundred for the lot. As scrap.": "", // valerius · enemy · neutral
    "Somebody overpaid for those hulls. Show them.": "", // valerius · enemy · complicity
    "I'm not worried. Nine to one I'm not worried.": "", // valerius · enemy · fear
    "That's coming out of your deposit.": "", // valerius · hit · boredom
    "Eighty for the panel. Forty if you stop screaming.": "", // valerius · hit · neutral
    "How much is… No. Never mind how much.": "", // valerius · hit · fear
    "Three hundred. I counted the scratches.": "", // valerius · wall · boredom
    "I insured us against you on the first day.": "", // valerius · wall · complicity
    "Walls are honest. They never negotiate.": "", // valerius · wall · neutral
    "Now that is a return on investment.": "", // valerius · spree · complicity
    "Don't stop! I bet on you! At terrible odds!": "", // valerius · spree · laughter
    "Everything has a price. Nobody told them theirs.": "", // valerius · spree · neutral
    "Give them whatever they want.": "", // valerius · low · fear
    "I've walked out of worse deals. Walk out.": "", // valerius · low · neutral
    "Don't haggle. Not with this. Just go.": "", // valerius · low · sadness
    "That was worth more than the ship.": "", // valerius · miss · surprise
    "You got a discount. Don't ask for another.": "", // valerius · miss · neutral
    "I didn't put a number on that. Did you notice?": "", // valerius · miss · embarrassment
    "One-fifty. For you, one-forty.": "", // valerius · heal · neutral
    "Old hull, new plates. I know the feeling.": "", // valerius · heal · complicity
    "No charge. …Don't look at me like that.": "", // valerius · heal · embarrassment
    "Don't look happy. They raise the price.": "", // valerius · gain · complicity
    "Six hundred. Nine, if you say where you found it.": "", // valerius · gain · neutral
    "Some things I don't sell. One thing.": "", // valerius · gain · neutral
    "Do you know what that costs per second?": "", // valerius · power · surprise
    "Again! On the crew's account!": "", // valerius · power · laughter
    "With one of those, I'd never have had to be charming.": "", // valerius · power · neutral
    "Unlisted property. My two favorite words.": "", // valerius · secret · complicity
    "Empty, dry, no windows. Twelve a night.": "", // valerius · secret · neutral
    "Someone was going to come back for this.": "", // valerius · secret · sadness
    "Nobody locks an empty room. Four hundred, unopened.": "", // valerius · door · neutral
    "Ask what it wants. Everything wants something.": "", // valerius · door · boredom
    "I always try my key. It's never the one.": "", // valerius · door · sadness
    "Time is money. This is a great deal of money.": "", // valerius · idle · boredom
    "I could sell this silence.": "", // valerius · idle · complicity
    "Eleven minutes is a long time. You'd be surprised.": "", // valerius · idle · sadness
    "They're not angry. They're cold.": "", // celestiari · enemy · neutral
    "So much noise, and none of them means it.": "", // celestiari · enemy · boredom
    "Tell me which of them turned it off.": "", // celestiari · enemy · fury
    "That burned. I felt all of you feel it.": "", // celestiari · hit · fear
    "Easy. You're running hot.": "", // celestiari · hit · neutral
    "I closed up just then. Sorry. I don't do that anymore.": "", // celestiari · hit · sadness
    "You're embarrassed. It's rather warm.": "", // celestiari · wall · complicity
    "The wall feels nothing. I envy it.": "", // celestiari · wall · boredom
    "You were thinking about somebody else.": "", // celestiari · wall · neutral
    "You're enjoying this. It's catching. I'm enjoying this.": "", // celestiari · spree · laughter
    "More! …That wasn't mine. Whose was that?": "", // celestiari · spree · surprise
    "It gets quiet after. I know that quiet.": "", // celestiari · spree · sadness
    "You're so cold. Say something warm.": "", // celestiari · low · fear
    "Everyone aboard just reached for you.": "", // celestiari · low · neutral
    "Don't go quiet. Please. Not you too.": "", // celestiari · low · fear
    "Your heart skipped. Mine went with it.": "", // celestiari · miss · surprise
    "Half the crew just screamed. Politely. Inside.": "", // celestiari · miss · complicity
    "You weren't afraid. I looked. You really weren't.": "", // celestiari · miss · neutral
    "Better. You're the right temperature again.": "", // celestiari · heal · neutral
    "The whole ship just dropped its shoulders.": "", // celestiari · heal · complicity
    "If only everything opened again that easily.": "", // celestiari · heal · sadness
    "You want the bright one. You're glowing at it.": "", // celestiari · gain · complicity
    "Whoever made it was happy that day.": "", // celestiari · gain · neutral
    "My sister would tell you to say thank you.": "", // celestiari · gain · sadness
    "That was nearly the right note.": "", // celestiari · power · surprise
    "My hands are glowing!": "", // celestiari · power · laughter
    "For one second it sounded like before.": "", // celestiari · power · sadness
    "Someone was happy here. Quietly.": "", // celestiari · secret · neutral
    "It's warm. Rooms remember.": "", // celestiari · secret · complicity
    "Nobody knew they were here. That's a cold one.": "", // celestiari · secret · sadness
    "Someone was frightened in there. It's still in the metal.": "", // celestiari · door · neutral
    "Put your hand on it. It's only shy.": "", // celestiari · door · complicity
    "I closed one once. Just one.": "", // celestiari · door · sadness
    "Shh. …No. I thought I heard it.": "", // celestiari · idle · surprise
    "Someone aboard is bored. It's spreading.": "", // celestiari · idle · boredom
    "It was one long note. You never noticed it, did you?": "", // celestiari · idle · sadness
    "Contacts. Get behind me. …Right. It's a ship.": "", // joric · enemy · neutral
    "Hold the line. We're the line.": "", // joric · enemy · complicity
    "Check who they are. Check first.": "", // joric · enemy · sadness
    "I've had worse shaving.": "", // joric · hit · neutral
    "That's what armor's for. Mine, preferably.": "", // joric · hit · complicity
    "Who's hurt? Names. Give me names.": "", // joric · hit · fear
    "Wall secured.": "", // joric · wall · neutral
    "At the academy we ran laps for that.": "", // joric · wall · boredom
    "Ha! I once did that to a cathedral.": "", // joric · wall · laughter
    "Clean work. Nobody got past.": "", // joric · spree · complicity
    "We stand between. You stand in front, apparently.": "", // joric · spree · neutral
    "I used to like this part.": "", // joric · spree · sadness
    "Fall back. That isn't shame. That's an order.": "", // joric · low · fear
    "You've held long enough. Let someone else hold.": "", // joric · low · neutral
    "Not this one. Not on my list.": "", // joric · low · sadness
    "By my beard!": "", // joric · miss · surprise
    "Good footwork. For something with no feet.": "", // joric · miss · laughter
    "Some shots ought to miss.": "", // joric · miss · neutral
    "Patched. Back on the wall.": "", // joric · heal · neutral
    "A scar is a medal with less paperwork.": "", // joric · heal · complicity
    "One more standing. Those I do count.": "", // joric · heal · neutral
    "Check it for traps. Then for receipts.": "", // joric · gain · neutral
    "Give it to whoever needs it most. Fine. You.": "", // joric · gain · complicity
    "They gave me a medal once. I'd rather have this.": "", // joric · gain · sadness
    "Cover your ears! …Too late.": "", // joric · power · surprise
    "Now that is a warning shot!": "", // joric · power · laughter
    "Point it away from the small ships. Always.": "", // joric · power · neutral
    "Survivors? …No. Carry on.": "", // joric · secret · neutral
    "Good place to make a stand. I always look.": "", // joric · secret · complicity
    "I'll write it down. Somebody may come asking.": "", // joric · secret · sadness
    "Stand behind me. Then we knock.": "", // joric · door · neutral
    "A door is just a wall that trusts people.": "", // joric · door · complicity
    "When it opens, look before you fire. Promise me.": "", // joric · door · sadness
    "I'll take the watch.": "", // joric · idle · neutral
    "That wasn't snoring. That was the armor.": "", // joric · idle · embarrassment
    "Quiet nights are when I read the list.": "", // joric · idle · sadness
    "You'll go left. …Or not. Or not!": "", // lisa-park · enemy · surprise
    "You're about to say something clever. Don't.": "", // lisa-park · enemy · complicity
    "I've never seen those before. I've never seen those!": "", // lisa-park · enemy · laughter
    "Yep. You do that.": "", // lisa-park · hit · boredom
    "Four minutes to fix. Three and a half if you shut up.": "", // lisa-park · hit · neutral
    "That's not how it goes. You don't get hit there.": "", // lisa-park · hit · fear
    "Ha! …Sorry. You hadn't hit it yet.": "", // lisa-park · wall · laughter
    "Every time. Every single time.": "", // lisa-park · wall · boredom
    "You're going to say you saw it. Go on.": "", // lisa-park · wall · complicity
    "This is the bit where you get cocky.": "", // lisa-park · spree · complicity
    "You did that better on a Tuesday. It was all Tuesday.": "", // lisa-park · spree · neutral
    "That's new. When did you learn that? When?": "", // lisa-park · spree · surprise
    "You get out of this. You usually get out of this.": "", // lisa-park · low · neutral
    "Okay. This is the bit I don't like.": "", // lisa-park · low · fear
    "It doesn't always give people back. Move!": "", // lisa-park · low · fear
    "You lean when you dodge. The ship doesn't care.": "", // lisa-park · miss · complicity
    "I jumped. Did you see that? I actually jumped.": "", // lisa-park · miss · surprise
    "Some days you don't make that one.": "", // lisa-park · miss · sadness
    "It's tape. Don't look at it. Don't look at it.": "", // lisa-park · heal · neutral
    "There. Good for another day.": "", // lisa-park · heal · complicity
    "If it's still fixed tomorrow, I might cry.": "", // lisa-park · heal · sadness
    "Act surprised. You're terrible at it.": "", // lisa-park · gain · complicity
    "Not a word. I'm not saying which one you pick.": "", // lisa-park · gain · boredom
    "Is it on the manifest? Check. Check the manifest.": "", // lisa-park · gain · fear
    "That never gets old. And I'd know.": "", // lisa-park · power · laughter
    "That trips the breaker. Now. …Now. …Huh.": "", // lisa-park · power · neutral
    "Do it again, before I work out how it ends.": "", // lisa-park · power · surprise
    "There's a room? Nobody told me there's a room.": "", // lisa-park · secret · surprise
    "I don't know what's in it. I don't know what's in it!": "", // lisa-park · secret · laughter
    "Write it down. I write everything down now.": "", // lisa-park · secret · neutral
    "You're about to kick it. …There it is.": "", // lisa-park · door · complicity
    "Everything shuts at midnight. Kidding. Mostly.": "", // lisa-park · door · boredom
    "If it says 23:59 in there, don't go in.": "", // lisa-park · door · fear
    "It's 14:27. It's always 14:27. Nicer company, though.": "", // lisa-park · idle · neutral
    "This is the longest you've ever sat still.": "", // lisa-park · idle · complicity
    "What comes next? No, really. I don't know.": "", // lisa-park · idle · sadness
    "Hostile. See also: obvious.": "", // amaranth · enemy · neutral
    "I've catalogued that formation. It loses.": "", // amaranth · enemy · boredom
    "They'll be one line in somebody's appendix.": "", // amaranth · enemy · sadness
    "I did warn you. Page four.": "", // amaranth · hit · boredom
    "Technically, that was a graze. Technically.": "", // amaranth · hit · neutral
    "Don't wait until you're sure. Move!": "", // amaranth · hit · fear
    "That wall is in every edition.": "", // amaranth · wall · boredom
    "I'll cite you in the chapter on walls.": "", // amaranth · wall · complicity
    "The chart was right. It's a comfort when they are.": "", // amaranth · wall · neutral
    "Unprecedented. I don't use that word.": "", // amaranth · spree · surprise
    "Do that again, for the record.": "", // amaranth · spree · complicity
    "They always fall the same way. I wrote a book on it.": "", // amaranth · spree · neutral
    "I know how this chapter ends. Skip it!": "", // amaranth · low · fear
    "Historically, this is when one leaves.": "", // amaranth · low · neutral
    "I've written enough of these names.": "", // amaranth · low · sadness
    "My eyes were shut. Strike that from the minutes.": "", // amaranth · miss · embarrassment
    "By the width of a page. I'd know.": "", // amaranth · miss · neutral
    "Luck isn't a source. I'll take it anyway.": "", // amaranth · miss · neutral
    "Restored. With errata.": "", // amaranth · heal · neutral
    "Old things last if someone bothers. Ask my knees.": "", // amaranth · heal · complicity
    "In time. I do like those two words together.": "", // amaranth · heal · sadness
    "Page one always says \"do not touch\". Touch it.": "", // amaranth · gain · complicity
    "Third Dynasty. No, fourth. No. Third. I was right.": "", // amaranth · gain · laughter
    "Share it. Whatever it is, don't sit on it.": "", // amaranth · gain · neutral
    "My glasses!": "", // amaranth · power · surprise
    "There's no precedent for that! None!": "", // amaranth · power · laughter
    "The last people with one of those can't be asked.": "", // amaranth · power · neutral
    "Undocumented! Oh, this is the good part.": "", // amaranth · secret · laughter
    "I told the Council there was a room here. I told them.": "", // amaranth · secret · boredom
    "Someone should have put this on a chart.": "", // amaranth · secret · sadness
    "There's a plan of this deck. I corrected it myself.": "", // amaranth · door · neutral
    "There's a procedure. I'm fairly sure I wrote it.": "", // amaranth · door · boredom
    "We voted to keep that closed. …A different one.": "", // amaranth · door · sadness
    "I'm not idle. I'm indexing.": "", // amaranth · idle · neutral
    "Nothing happened. I've noted the time it didn't.": "", // amaranth · idle · boredom
    "There's a page missing here. Don't ask.": "", // amaranth · idle · embarrassment
    "Obsolete. Proceed.": "", // kurogane · enemy · boredom
    "Pilot. Don't scratch the parts I want.": "", // kurogane · enemy · neutral
    "If they wear my House's seal, tell me. Then don't stop.": "", // kurogane · enemy · fury
    "Who touched my shield?": "", // kurogane · hit · fury
    "Loss: four percent. Blame: a hundred.": "", // kurogane · hit · neutral
    "Is anyone… Status. I meant status.": "", // kurogane · hit · fear
    "The wall was within specification.": "", // kurogane · wall · boredom
    "Pilot. That was a wall. Note it.": "", // kurogane · wall · neutral
    "I'll sand that by hand. It's better by hand.": "", // kurogane · wall · neutral
    "Acceptable.": "", // kurogane · spree · neutral
    "Unexpected. Repeat it. I'm drawing.": "", // kurogane · spree · surprise
    "Efficient. I used to think that was a compliment.": "", // kurogane · spree · sadness
    "I did not give you permission to break!": "", // kurogane · low · fury
    "Cut power to everything. Not to people.": "", // kurogane · low · neutral
    "I know what they build from what's left. Get out.": "", // kurogane · low · fear
    "Recalculating.": "", // kurogane · miss · surprise
    "That was luck. I dislike luck.": "", // kurogane · miss · boredom
    "Fine. Keep the pilot.": "", // kurogane · miss · complicity
    "Nobody touch it. It's drying.": "", // kurogane · heal · neutral
    "Crooked. Works. I hate that it works.": "", // kurogane · heal · boredom
    "It isn't better than before. It's the same. That's enough.": "", // kurogane · heal · neutral
    "Give it here. Give it here. Give it here.": "", // kurogane · gain · surprise
    "Nobody open it. I'm nobody. Give it here.": "", // kurogane · gain · neutral
    "Find out what's inside before you pass it on.": "", // kurogane · gain · sadness
    "Who authorized that? …Who designed that?": "", // kurogane · power · surprise
    "Output exceeds theory. Theory is fired.": "", // kurogane · power · laughter
    "We'd have built it bigger. And worse.": "", // kurogane · power · sadness
    "Unregistered. Good. Say nothing.": "", // kurogane · secret · neutral
    "I could work here. Turn off the light when you go.": "", // kurogane · secret · complicity
    "I hid something once. This is a better place.": "", // kurogane · secret · sadness
    "Nobody touch it. Nobody touch it. …I touched it.": "", // kurogane · door · neutral
    "A toy. Eleven seconds. Time me.": "", // kurogane · door · boredom
    "You can leave one closed. I'm told.": "", // kurogane · door · sadness
    "Don't move. You're in the drawing.": "", // kurogane · idle · neutral
    "I took the shower apart. Unrelated.": "", // kurogane · idle · boredom
    "Ours never got this quiet. You could hear it think.": "", // kurogane · idle · sadness
    "Yes, those. Sorry. You were about to ask.": "", // ethereal · enemy · neutral
    "Probably four. Possibly you're very brave.": "", // ethereal · enemy · complicity
    "I'd rather not say how many of you I'm seeing.": "", // ethereal · enemy · sadness
    "Sorry. That one's from later.": "", // ethereal · hit · sadness
    "It may have missed. Somewhere.": "", // ethereal · hit · neutral
    "Don't ask me if it's serious. Please don't ask.": "", // ethereal · hit · fear
    "There might be a wall.": "", // ethereal · wall · neutral
    "I went through it. I do recommend it.": "", // ethereal · wall · complicity
    "In most of them you turned.": "", // ethereal · wall · neutral
    "Oh, this is one of the good ones. Possibly.": "", // ethereal · spree · surprise
    "Don't look at me. You'd only do it worse.": "", // ethereal · spree · complicity
    "They were. Now they might not be.": "", // ethereal · spree · neutral
    "It isn't certain. It isn't certain. It isn't certain.": "", // ethereal · low · fear
    "There's a version where you leave now. It's lovely.": "", // ethereal · low · neutral
    "I won't answer that. Just don't stop calling.": "", // ethereal · low · fear
    "It did and it didn't. Take the second one.": "", // ethereal · miss · neutral
    "I moved a cup this morning. You're welcome.": "", // ethereal · miss · complicity
    "Oh. You weren't supposed to. How wonderful.": "", // ethereal · miss · surprise
    "You're feeling better. Or you're about to.": "", // ethereal · heal · neutral
    "You'll have been fine. Try to keep up.": "", // ethereal · heal · complicity
    "I do like it when I'm wrong.": "", // ethereal · heal · laughter
    "The other one. No. I said nothing.": "", // ethereal · gain · embarrassment
    "You'll regret it or you won't. Exciting.": "", // ethereal · gain · complicity
    "Choose before I look. Quickly.": "", // ethereal · gain · neutral
    "All of me felt that. That's rather a lot.": "", // ethereal · power · surprise
    "I'm in four places and it's loud in all of them!": "", // ethereal · power · laughter
    "Careful. It makes things definite.": "", // ethereal · power · fear
    "Excuse me. Oh. Nobody's here. Yet.": "", // ethereal · secret · neutral
    "I was in here before. Or I will be. Nice curtains.": "", // ethereal · secret · complicity
    "Someone waited here. I might have told them.": "", // ethereal · secret · sadness
    "Yes. Sorry. You were about to ask if it opens.": "", // ethereal · door · neutral
    "It's open and it's closed. Try not to look.": "", // ethereal · door · complicity
    "I told someone no, once. Ask the door. Not me.": "", // ethereal · door · sadness
    "You're about to move. …Take your time.": "", // ethereal · idle · neutral
    "I've run out of nows.": "", // ethereal · idle · boredom
    "It's nice here. Nothing's been decided.": "", // ethereal · idle · neutral
    "Has anyone asked them what they want? …I see.": "", // kaelen · enemy · neutral
    "That's a very clear opening statement.": "", // kaelen · enemy · boredom
    "I'd still have liked to hear their side.": "", // kaelen · enemy · sadness
    "What I'm hearing is: ouch.": "", // kaelen · hit · neutral
    "I object. Does that help? It never helps.": "", // kaelen · hit · boredom
    "Help is coming. …I say that a great deal.": "", // kaelen · hit · fear
    "I find for the wall.": "", // kaelen · wall · complicity
    "Would either of you like to go first?": "", // kaelen · wall · neutral
    "It's all right. I've hit a few. Politely.": "", // kaelen · wall · neutral
    "That's one way to close a hearing.": "", // kaelen · spree · surprise
    "I'm noting that you're very persuasive.": "", // kaelen · spree · neutral
    "I'll leave this out of the report.": "", // kaelen · spree · sadness
    "You've made your point. You can stop.": "", // kaelen · low · fear
    "What would you tell a friend to do right now?": "", // kaelen · low · neutral
    "I signed an order to protect you. It's only paper.": "", // kaelen · low · fear
    "Case dismissed.": "", // kaelen · miss · complicity
    "I'd like a short recess.": "", // kaelen · miss · surprise
    "You saw it coming. That's the whole job.": "", // kaelen · miss · neutral
    "Take the time. I'll ask them to wait.": "", // kaelen · heal · neutral
    "Settled out of court.": "", // kaelen · heal · complicity
    "So this is what it looks like when help arrives.": "", // kaelen · heal · surprise
    "Who does it belong to? Nobody? Wonderful.": "", // kaelen · gain · complicity
    "We could share it. No? It was worth a try.": "", // kaelen · gain · neutral
    "They always give you something when you leave.": "", // kaelen · gain · sadness
    "I withdraw my objection.": "", // kaelen · power · surprise
    "Well! They certainly heard our side!": "", // kaelen · power · laughter
    "People do listen better when you have one of those.": "", // kaelen · power · neutral
    "Someone wanted privacy. Let's not touch much.": "", // kaelen · secret · neutral
    "I could hold a hearing in here. A small one.": "", // kaelen · secret · complicity
    "I won't write this one down.": "", // kaelen · secret · sadness
    "Whose door is it? Then we ask them.": "", // kaelen · door · neutral
    "A closed door is also an answer.": "", // kaelen · door · boredom
    "I described one very accurately once. I shouldn't have.": "", // kaelen · door · sadness
    "I'm listening. Even if it's nothing.": "", // kaelen · idle · neutral
    "The dessert hearing resumes at six.": "", // kaelen · idle · complicity
    "I'm usually transferred around now.": "", // kaelen · idle · sadness
    "At last, an audience!": "", // solari · enemy · complicity
    "No introductions. How very modern.": "", // solari · enemy · boredom
    "The court is beautiful. The court is beautiful. The… yes.": "", // solari · enemy · fear
    "My good coat!": "", // solari · hit · surprise
    "A gentleman bleeds on the inside.": "", // solari · hit · neutral
    "It's only the braid. I'll sew… I'll have it sewn.": "", // solari · hit · embarrassment
    "We were meaning to redecorate.": "", // solari · wall · complicity
    "I'd read that in your day one went around.": "", // solari · wall · neutral
    "One nods to the wall, and moves on.": "", // solari · wall · boredom
    "Bravo! Encore!": "", // solari · spree · laughter
    "The paintings did not do you justice.": "", // solari · spree · surprise
    "Someone always pays for the fireworks.": "", // solari · spree · sadness
    "Retreat! Elegantly, but quickly!": "", // solari · low · fear
    "There's no shame in leaving a bad party.": "", // solari · low · neutral
    "I know how one survives. One signs something.": "", // solari · low · sadness
    "I felt that in my mustache.": "", // solari · miss · surprise
    "Like a waltz. With death. And no orchestra.": "", // solari · miss · complicity
    "You make it look easy. They all did, in the books.": "", // solari · miss · neutral
    "Restored to glory! Or thereabouts.": "", // solari · heal · laughter
    "A stitch, a little gold paint. Nobody will know.": "", // solari · heal · complicity
    "We used to have people for that.": "", // solari · heal · sadness
    "For me? For you. Of course. For you.": "", // solari · gain · embarrassment
    "Accept it with the left hand. The left. Never mind.": "", // solari · gain · complicity
    "Read the small print. I insist. Read it aloud.": "", // solari · gain · fear
    "That is how one enters a room!": "", // solari · power · laughter
    "They said your age could do that. I half believed it.": "", // solari · power · surprise
    "We keep one in a museum. It never worked.": "", // solari · power · sadness
    "A private salon!": "", // solari · secret · complicity
    "Two candles and a liar, and it's a court.": "", // solari · secret · neutral
    "Every palace has a room like this. For the bills.": "", // solari · secret · sadness
    "One does not force a door. One waits to be announced.": "", // solari · door · neutral
    "At home someone would have opened it by now.": "", // solari · door · boredom
    "The important things happen behind those. I was there.": "", // solari · door · sadness
    "A pause. How civilized.": "", // solari · idle · neutral
    "Shall I tell you about the winter ball? I shall.": "", // solari · idle · complicity
    "It's very quiet, the court. These days.": "", // solari · idle · sadness
    "Hostiles. Permission? …Thank you.": "", // volkov · enemy · neutral
    "Strength is truth. Here comes some truth.": "", // volkov · enemy · fury
    "Who sent them? Always ask who signed.": "", // volkov · enemy · neutral
    "Hit. Still standing. End of report.": "", // volkov · hit · neutral
    "That is not pain. That is weather.": "", // volkov · hit · boredom
    "I was taught not to make a sound. You can.": "", // volkov · hit · sadness
    "Wall: one. Us: zero.": "", // volkov · wall · neutral
    "Permission to speak freely? …No. Better not.": "", // volkov · wall · boredom
    "I caught your cup. …I was passing.": "", // volkov · wall · embarrassment
    "Good. That is a good report.": "", // volkov · spree · complicity
    "You do that without orders?": "", // volkov · spree · surprise
    "They fought well. Someone should say so.": "", // volkov · spree · neutral
    "Stand. Stand up. Stand!": "", // volkov · low · fury
    "Put me in front. I am used to it.": "", // volkov · low · neutral
    "Nobody gets traded today.": "", // volkov · low · sadness
    "…Again. Slower. I want to learn it.": "", // volkov · miss · surprise
    "Missed. I will leave that out of the report.": "", // volkov · miss · neutral
    "You moved because you wanted to. Remember that.": "", // volkov · miss · neutral
    "Repaired. Returning to post.": "", // volkov · heal · neutral
    "Permission to be relieved? I mean glad.": "", // volkov · heal · complicity
    "Nobody stitched mine. It is fine. They are straight.": "", // volkov · heal · sadness
    "Is it permitted to be pleased?": "", // volkov · gain · surprise
    "Does it bite? Then no.": "", // volkov · gain · boredom
    "A gift. …What do they want for it?": "", // volkov · gain · sadness
    "HA! …Permission to say \"ha\".": "", // volkov · power · laughter
    "The Marshal would want that. Do not tell the Marshal.": "", // volkov · power · neutral
    "Loud things are afraid. Not this one.": "", // volkov · power · neutral
    "Room clear. One exit. I do not like one exit.": "", // volkov · secret · neutral
    "Warm. Dry. Permission to like it.": "", // volkov · secret · complicity
    "A cub could hide here.": "", // volkov · secret · sadness
    "Permission to break it?": "", // volkov · door · neutral
    "I can stand outside it. I am good at outside.": "", // volkov · door · complicity
    "They said it would open again in a week.": "", // volkov · door · sadness
    "Standing by.": "", // volkov · idle · neutral
    "I am not asleep. I am vertical.": "", // volkov · idle · boredom
    "What does one do when nobody gives an order?": "", // volkov · idle · sadness
    "They run hot. Somebody skipped maintenance.": "", // nyx · enemy · complicity
    "Bet I can steal something off that one.": "", // nyx · enemy · laughter
    "Not my delivery, not my problem. …Shoot them.": "", // nyx · enemy · fear
    "Hey! Cargo aboard! Me! I'm the cargo!": "", // nyx · hit · surprise
    "I've been thrown out of better ships than this.": "", // nyx · hit · boredom
    "Don't crack the crate. Don't look at me. Just don't.": "", // nyx · hit · fear
    "I'd have gone through the vent.": "", // nyx · wall · laughter
    "Nobody saw. I saw. It'll cost you.": "", // nyx · wall · complicity
    "Walls are easy. It's boxes that get you.": "", // nyx · wall · neutral
    "Okay. I'm telling people I know you.": "", // nyx · spree · complicity
    "Look at them run! Cold feet! I can see them!": "", // nyx · spree · laughter
    "They all go cold the same way. …Nice engine you've got.": "", // nyx · spree · neutral
    "Time to go. I'm excellent at time to go.": "", // nyx · low · fear
    "I know three exits. Two and a half.": "", // nyx · low · neutral
    "You're going dim. I can see it. Don't go dim.": "", // nyx · low · sadness
    "My whiskers!": "", // nyx · miss · surprise
    "I'd have charged admission for that.": "", // nyx · miss · complicity
    "It ran warmer than it should. …Anyway! Who's hungry?": "", // nyx · miss · neutral
    "There. Nice and warm again.": "", // nyx · heal · neutral
    "I borrowed the parts. From you. You're welcome.": "", // nyx · heal · complicity
    "Good. I hate delivering that kind of news.": "", // nyx · heal · sadness
    "Ooh, sealed. …So. How about this weather.": "", // nyx · gain · embarrassment
    "I'm not touching it. Look at me not touching it.": "", // nyx · gain · surprise
    "Is it warm? Just tell me if it's warm.": "", // nyx · gain · fear
    "Do that near my old landlord!": "", // nyx · power · laughter
    "That's the brightest thing I've ever felt.": "", // nyx · power · surprise
    "With one of those, why would anyone hire a courier?": "", // nyx · power · neutral
    "Found it yesterday. Left you a note.": "", // nyx · secret · boredom
    "Good hiding. Professional hiding. I approve.": "", // nyx · secret · complicity
    "My people would like this. …My friends. I said friends.": "", // nyx · secret · embarrassment
    "Look how well I'm not opening it.": "", // nyx · door · complicity
    "It's open. It's been open. Push.": "", // nyx · door · boredom
    "There's something warm behind it. Could be nothing.": "", // nyx · door · fear
    "I've rearranged your kitchen.": "", // nyx · idle · complicity
    "Riddle: what's full, shut, and none of my business?": "", // nyx · idle · boredom
    "I say I never looked. Nobody asks what I saw.": "", // nyx · idle · sadness
    "They want something. People who shoot always do.": "", // celestia · enemy · neutral
    "I've sat through dinners like this.": "", // celestia · enemy · complicity
    "If they'd only say the rest of it.": "", // celestia · enemy · sadness
    "It's all right to shout. I'll wait.": "", // celestia · hit · neutral
    "Everyone's frightened at once. Let me sit down.": "", // celestia · hit · fear
    "I'm not upset. I haven't been upset in a century.": "", // celestia · hit · boredom
    "We'll call it a diplomatic incident.": "", // celestia · wall · complicity
    "You were about to say something, just before.": "", // celestia · wall · neutral
    "It's never the wall one is angry with.": "", // celestia · wall · sadness
    "Remind me to keep you off the seating plan.": "", // celestia · spree · surprise
    "I've seen wars settled with less.": "", // celestia · spree · neutral
    "A hundred years, and it still ends this way.": "", // celestia · spree · sadness
    "Stay on the line. Finish your sentence.": "", // celestia · low · fear
    "You don't have to win. You have to come back.": "", // celestia · low · neutral
    "I've felt this before. I won't feel it again.": "", // celestia · low · fear
    "I believe I swore. In a very old language.": "", // celestia · miss · embarrassment
    "Gracefully declined.": "", // celestia · miss · complicity
    "It's the near ones that stay with you.": "", // celestia · miss · neutral
    "Now say it didn't hurt. I'll pretend.": "", // celestia · heal · complicity
    "You're allowed to enjoy that.": "", // celestia · heal · neutral
    "Things do close, and then open. I'm told.": "", // celestia · heal · sadness
    "Say thank you. Even out here.": "", // celestia · gain · complicity
    "Take it before somebody makes a speech.": "", // celestia · gain · neutral
    "I'd have written to someone about this.": "", // celestia · gain · sadness
    "Well. That settles the motion.": "", // celestia · power · surprise
    "Oh, do it again! I never get to be loud!": "", // celestia · power · laughter
    "Something out there heard that. It liked it.": "", // celestia · power · neutral
    "A quiet room. I could write here.": "", // celestia · secret · neutral
    "Every embassy has one. Nobody mentions it.": "", // celestia · secret · complicity
    "One could leave a letter. In case.": "", // celestia · secret · sadness
    "Say it as if it were open. Someone may be listening.": "", // celestia · door · neutral
    "Knock twice. The first is always ignored.": "", // celestia · door · complicity
    "I stood outside one of those for a hundred and three years.": "", // celestia · door · sadness
    "You don't have to fill it.": "", // celestia · idle · neutral
    "I've known silences that cost a moon. This one's nice.": "", // celestia · idle · complicity
    "Somebody's listening. …No. Not one of ours.": "", // celestia · idle · surprise
    "How many? In people, please.": "", // captain · enemy · neutral
    "Who has the left? Good. Who has the right?": "", // captain · enemy · complicity
    "Is there anyone behind us? Check behind us.": "", // captain · enemy · fear
    "Damage? No adjectives.": "", // captain · hit · neutral
    "Is that the best they have?": "", // captain · hit · boredom
    "Is everyone aboard? Count them. By name.": "", // captain · hit · fear
    "Was that deliberate? Then why is it in my log?": "", // captain · wall · boredom
    "Do you need a chart, or a chair?": "", // captain · wall · neutral
    "I hit a dock on my first day. You didn't hear that.": "", // captain · wall · embarrassment
    "Who trained you? Pity. I'd have liked to.": "", // captain · spree · complicity
    "Good. What did it cost us?": "", // captain · spree · neutral
    "In people? …No. Don't tell me in people.": "", // captain · spree · sadness
    "On whose authority are you dying?": "", // captain · low · fury
    "What's keeping you there? Is it worth a ship?": "", // captain · low · neutral
    "There's always room for one more. Come back.": "", // captain · low · fear
    "Was that skill? I'll write \"skill\".": "", // captain · miss · surprise
    "Can you do that twice? Don't.": "", // captain · miss · neutral
    "I've read the other report. The one where it hits.": "", // captain · miss · neutral
    "Can it fly? Then it's fixed.": "", // captain · heal · neutral
    "Good work. Whom do I thank?": "", // captain · heal · complicity
    "Numbers going up. I'd forgotten they do that.": "", // captain · heal · surprise
    "Who signed for this?": "", // captain · gain · neutral
    "Is it regulation? No? Good. Keep it.": "", // captain · gain · boredom
    "Does one of them save anyone? Then that one.": "", // captain · gain · sadness
    "Was I going to be told about that?": "", // captain · power · surprise
    "Who authorized it? I authorize it!": "", // captain · power · laughter
    "What's the capacity? …Force of habit.": "", // captain · power · neutral
    "Not on my chart. Whose chart is wrong?": "", // captain · secret · neutral
    "How many could we hide in here?": "", // captain · secret · complicity
    "Room for fifteen. Easily.": "", // captain · secret · sadness
    "Who gave the order to close it? Start there.": "", // captain · door · neutral
    "Is it locked, or did nobody try?": "", // captain · door · boredom
    "I know that model. It closes on a count.": "", // captain · door · sadness
    "Are we waiting for something? Or for someone?": "", // captain · idle · neutral
    "Would you like an order? I'm not giving one.": "", // captain · idle · boredom
    "That chair's free. No. Not for me.": "", // captain · idle · sadness
    "Guests. And nothing in the oven.": "", // corsair · enemy · complicity
    "May I? …I already have.": "", // corsair · enemy · neutral
    "I know that hull. I knew its captain.": "", // corsair · enemy · sadness
    "Do mind the upholstery.": "", // corsair · hit · neutral
    "I've been sunk in better weather.": "", // corsair · hit · boredom
    "Every ship cries out differently. One learns to tell.": "", // corsair · hit · sadness
    "Allow me to introduce the wall.": "", // corsair · wall · complicity
    "Very nearly somebody's last mistake.": "", // corsair · wall · neutral
    "Leave it. I merely tidy up.": "", // corsair · wall · neutral
    "May I suggest we leave? I'm already leaving.": "", // corsair · low · neutral
    "Not another crew. Not at my table.": "", // corsair · low · fear
    "Don't let them write \"no survivors\". Never that.": "", // corsair · low · sadness
    "A guest room! And nobody's made the bed.": "", // corsair · secret · complicity
    "I'd have stripped this in a morning. I shan't.": "", // corsair · secret · neutral
    "Is anyone asleep in here? …I didn't use to ask.": "", // corsair · secret · sadness
    "Locked? How courteous. Somebody meant to come back.": "", // corsair · door · complicity
    "I had a key for everything, once. It was a saw.": "", // corsair · door · boredom
    "I'd rather we knocked. These days.": "", // corsair · door · neutral
    "Shall I put the kettle on? It's on.": "", // corsair · idle · neutral
    "Quiet is very good company. It never leaves.": "", // corsair · idle · complicity
    "Thirty-two names. I get as far as nine.": "", // corsair · idle · sadness
    "They are noise. Prune them.": "", // thornbind · enemy · neutral
    "You make more noise than they do.": "", // thornbind · enemy · boredom
    "They are outside. That is all they are.": "", // thornbind · enemy · sadness
    "Bark grows back.": "", // thornbind · hit · boredom
    "You stand crooked. It hits you crooked.": "", // thornbind · hit · neutral
    "You are still inside. Good. Stay inside.": "", // thornbind · hit · neutral
    "Even ivy looks first.": "", // thornbind · wall · boredom
    "The wall does its work. Do yours.": "", // thornbind · wall · neutral
    "A sapling does this. Once. Then it learns.": "", // thornbind · wall · complicity
    "You wilt. Stop it.": "", // thornbind · low · neutral
    "I do not plant things twice.": "", // thornbind · low · fury
    "I hear you. This time I hear you and I come.": "", // thornbind · low · sadness
    "A root lives here. Walk softly.": "", // thornbind · secret · neutral
    "Small. Shut. Good.": "", // thornbind · secret · complicity
    "A child makes a place like this.": "", // thornbind · secret · sadness
    "Good. Leave it.": "", // thornbind · door · neutral
    "Do not touch what holds.": "", // thornbind · door · fury
    "There is knocking. There is always knocking.": "", // thornbind · door · sadness
    "Finally.": "", // thornbind · idle · complicity
    "You sprout nonsense when you rest.": "", // thornbind · idle · boredom
    "This is how a garden sounds after.": "", // thornbind · idle · sadness
    "Eat.": "", // kryx · neutral
    "Is that an order, cook?": "", // kurogane · boredom
    "It is soup.": "", // kryx · neutral
    "Twelve a night for the bunk.": "", // valerius · neutral
    "I do not sleep.": "", // synthetic · neutral
    "Six, then.": "", // valerius · complicity
    "Why do you ask permission?": "", // synthetic · surprise
    "…Permission not to answer.": "", // volkov · neutral
    "You snore.": "", // synthetic · neutral
    "That's the armor.": "", // joric · embarrassment
    "You were not wearing the armor.": "", // synthetic · neutral
    "Captain on deck!": "", // joric · neutral
    "I'm getting a cup of tea.": "", // captain · boredom
    "Tea on deck!": "", // joric · neutral
    "The winter of '31 was mild.": "", // amaranth · neutral
    "I was there. We burned the chairs.": "", // celestia · neutral
    "…I'll issue a correction.": "", // amaranth · embarrassment
    "Don't touch that.": "", // kryllian · fury
    "…Hold this.": "", // kryllian · neutral
    "Double or nothing.": "", // pilot · complicity
    "Sure. Heads.": "", // lisa-park · boredom
    "I haven't thrown it yet!": "", // pilot · surprise
    "…Possibly.": "", // ethereal · sadness
    "What was the question?": "", // synthetic · surprise
    "I do not speak to House Valerius.": "", // solari · boredom
    "You just did. Four credits.": "", // valerius · complicity
    "We are here to establish who ate the last dessert.": "", // kaelen · neutral
    "Me.": "", // kryx · neutral
    "…We are adjourned.": "", // kaelen · embarrassment
    "And how are we today?": "", // bloomstrider · complicity
    "We are Fourteen.": "", // synthetic · neutral
    "I sent soup.": "", // kryx · neutral
    "I received soup. The invoice is attached.": "", // contact · neutral
    "You're humming.": "", // celestiari · surprise
    "…It's the same note.": "", // celestiari · sadness
    "Splendid posture. Who trained you?": "", // solari · complicity
    "A signature.": "", // volkov · neutral
    "They think it's a costume?": "", // nyx · laughter
    "They did. It was restful.": "", // contact · boredom
    "Don't touch anything. I'm not touching anything. Why is the stick sticky?": "", // hive · hero · surprise
    "Sorry, old girl. I'll wash you later.": "", // hive · hero · complicity
    "When I was sick, somebody used to turn the pillow over. I'd forgotten.": "", // hive · hero · sadness
    "Hexagons. At least somebody here knows how to build.": "", // hive · heroine · complicity
    "All the cells are the same size. I measured them because I didn't believe it.": "", // hive · heroine · neutral
    "They check them one by one here. Every day.": "", // hive · heroine · sadness
    "I have been licked. I do not know whether I have to fill something in.": "", // hive · synthetic · surprise
    "Three hundred and fifty-two, and they have not skipped any. I would have skipped one.": "", // hive · synthetic · neutral
    "Somebody counts them every night. I do not think that is bad.": "", // hive · synthetic · complicity
    "That one left the oven on! He's saying so!": "", // voices · hero · surprise
    "I always hung up first. My ear gets worn out.": "", // voices · hero · embarrassment
    "What was the last thing I said on a phone? I don't remember.": "", // voices · hero · sadness
    "It's 14:27 in all of them. And none of them ends.": "", // voices · heroine · neutral
    "She said \"I'll tell you later.\" I want to know what she was going to tell him.": "", // voices · heroine · surprise
    "I always say \"talk later.\" I'm going to stop saying it.": "", // voices · heroine · sadness
    "There are seventy-two people saying \"can you hear me?\" I have told them yes.": "", // voices · synthetic · neutral
    "Most of them are talking about food. Hask was right.": "", // voices · synthetic · complicity
    "Nobody is saying goodbye. They did not know.": "", // voices · synthetic · sadness
    "Seven o'clock! Good morning! Seven-oh-one!": "", // clock · hero · laughter
    "Look, old girl. It's moving. Make yourself pretty.": "", // clock · hero · complicity
    "I'd stopped remembering what it sounds like.": "", // clock · hero · surprise
    "It runs ninety seconds fast. I don't care.": "", // clock · heroine · complicity
    "I'm going to put a time in the log. A real one.": "", // clock · heroine · neutral
    "If the clock is running, it means that later it stops.": "", // clock · heroine · fear
    "It is eight o'clock. Nobody has clocked in.": "", // clock · synthetic · neutral
    "I have counted sixty minutes. They were all there.": "", // clock · synthetic · surprise
    "I liked it better when it did not run out.": "", // clock · synthetic · sadness
    "That one there has the same face as yesterday.": "", // again · hero · surprise
    "Hello again. How's the family?": "", // again · hero · complicity
    "If I could go back to a day, it wouldn't be this one.": "", // again · hero · sadness
    "Three seconds, and he comes out on the right. …Two.": "", // again · heroine · neutral
    "It's the first time anybody has let me correct something.": "", // again · heroine · complicity
    "I looked at that door yesterday too. And I didn't say anything then either.": "", // again · heroine · embarrassment
    "I counted them yesterday. I am going to count them anyway.": "", // again · synthetic · neutral
    "I already retired these. It is duplicate work.": "", // again · synthetic · boredom
    "They have all come back. Nobody has come back to me.": "", // again · synthetic · sadness
    "Hey! I hadn't used that Monday yet!": "", // current · hero · surprise
    "Hang on, old girl. You age very well.": "", // current · hero · complicity
    "I'd settle for one of these that went the other way.": "", // current · hero · sadness
    "One shower less.": "", // current · heroine · neutral
    "My hair's grown. Only the *white* grew.": "", // current · heroine · embarrassment
    "How much was that? A year? I haven't done anything with that year.": "", // current · heroine · fear
    "I have expired. No, sorry. It was the label.": "", // current · synthetic · surprise
    "I have just had a birthday. I do not know how many. Thank you, everyone.": "", // current · synthetic · laughter
    "A lot of time went by, and we were still the same ones. I liked it.": "", // current · synthetic · complicity
    "Hey, so this is Wednesday!": "", // current · lisa-park · laughter
    "There. I have more days than anybody now.": "", // current · lisa-park · complicity
    "Did that one count? Can I write it down?": "", // current · lisa-park · surprise
    "Okay. We don't get wet again. Decided.": "", // empty · hero · neutral
    "Over the top, old girl. Over the top, and don't touch anything.": "", // empty · hero · fear
    "I don't like it when something stops humming.": "", // empty · hero · sadness
    "Zero is zero. There isn't a little bit under the zero.": "", // empty · heroine · neutral
    "This is when everybody remembers the chart.": "", // empty · heroine · boredom
    "Don't get close. I'm asking you. Please.": "", // empty · heroine · fear
    "It says zero. I tapped it. It says zero.": "", // empty · synthetic · neutral
    "Looking like a fish is hereby forbidden.": "", // empty · synthetic · boredom
    "There are still as many of us as there were. I would like to go on saying so.": "", // empty · synthetic · fear
    "It's filed me under B! For \"bulk\"!": "", // classified · hero · surprise
    "Easy, old girl. They've got you under \"classics.\"": "", // classified · hero · complicity
    "Would they have something of his? A shopping list. Anything.": "", // classified · hero · sadness
    "This is badly alphabetized. Two gaps. I'm going to tell them.": "", // classified · heroine · boredom
    "Don't touch anything. No, I lied. Touch that.": "", // classified · heroine · complicity
    "My card says \"nothing to report.\" How nice.": "", // classified · heroine · embarrassment
    "I have found my model. It comes with a warranty. It ran out.": "", // classified · synthetic · surprise
    "I have a card. I have a card. Sorry, I will stop now.": "", // classified · synthetic · laughter
    "I looked up \"staples.\" There were a thousand entries. None of them said whose.": "", // classified · synthetic · sadness
    "Did you hear that? Tell me it was a branch.": "", // knock · hero · fear
    "Old girl, don't stop. And don't look back.": "", // knock · hero · fear
    "If they're knocking, it's because they think there's somebody in.": "", // knock · hero · sadness
    "It's the wind. We're in space. It's *something else* that makes the same noise.": "", // knock · heroine · neutral
    "Three knocks. Pause. Three knocks. That means it's somebody.": "", // knock · heroine · fear
    "And one more minute? What if they had waited one more minute?": "", // knock · heroine · sadness
    "I said \"occupied.\" It is what one says.": "", // knock · synthetic · neutral
    "The door is closed. It did not apologize to me.": "", // knock · synthetic · surprise
    "I closed one too. I do not remember whether anybody was knocking.": "", // knock · synthetic · sadness
    "{K} of Nowhere, at your service!": "", // announced · hero · laughter
    "Old girl, it's announced you as \"carriage.\" With respect.": "", // announced · hero · complicity
    "Who hangs up two hundred and fourteen coats and doesn't come back for any of them?": "", // announced · hero · sadness
    "Make it stop calling me miss. Make it call me the other thing.": "", // announced · heroine · boredom
    "Everything's straight. *Everything*. I'm going to faint.": "", // announced · heroine · surprise
    "I measured the hooks. Eighty-one centimeters. I'm not going to say it.": "", // announced · heroine · sadness
    "It announced me as \"and luggage.\" I have asked for a correction.": "", // announced · synthetic · neutral
    "I have hung up my coat. I do not have a coat. I have hung up the gesture.": "", // announced · synthetic · complicity
    "A deposit is a thing that is given back. I looked it up.": "", // announced · synthetic · sadness
    "I'm not looking at the button. I'm looking *near* the button.": "", // button · hero · embarrassment
    "Old girl, cover it up with something.": "", // button · hero · complicity
    "If I asked somebody not to look, would it be for something good?": "", // button · hero · neutral
    "It's green. Why did they make it *green*?": "", // button · heroine · surprise
    "Sixteen breaths. I counted them again. Sixteen.": "", // button · heroine · neutral
    "I'd have asked what's inside before saying yes. I always ask. And nobody ever asks me for anything.": "", // button · heroine · sadness
    "Report: the button is still a button.": "", // button · synthetic · neutral
    "I have put my hand beside it. Only beside it.": "", // button · synthetic · embarrassment
    "They opened my head to repair it. Nobody asked me. I am grateful. It is not the same thing.": "", // button · synthetic · neutral
    "Sorry! We hit the… whatever that is!": "", // inside · hero · embarrassment
    "Old girl, don't touch anything. It's all wet.": "", // inside · hero · fear
    "It beats just like ours when she's nervous.": "", // inside · hero · surprise
    "Seventy-two a minute. Seventy-three.": "", // inside · heroine · neutral
    "It's a structure. It has beams. Beams shouldn't *swallow*.": "", // inside · heroine · fear
    "It's hungry, and it eats what fits. I can't be angry at that. I tried.": "", // inside · heroine · sadness
    "We are in a place that is called \"place.\" I looked for the rest of the name.": "", // inside · synthetic · neutral
    "There is an entire station in here. Nobody has told its family.": "", // inside · synthetic · sadness
    "I have carried people inside me too. I used to wonder whether I would notice. I think that one does.": "", // inside · synthetic · complicity
    "Enemies. Ahead.": "", // hushed · hero · neutral
    "You know already.": "", // hushed · hero · neutral
    "…Watch the left.": "", // hushed · hero · sadness
    "Three. Left.": "", // hushed · heroine · neutral
    "You don't need me to say it.": "", // hushed · heroine · neutral
    "I looked at the bolts. They've been there ten years.": "", // hushed · heroine · sadness
    "I am reporting to each of you separately. It is twice the work.": "", // hushed · synthetic · neutral
    "I wrote down \"silence.\" I was asked to be more specific.": "", // hushed · synthetic · embarrassment
    "Is there something that can be stapled?": "", // hushed · synthetic · sadness
    "Somebody's singing! And really badly!": "", // net · hero · laughter
    "Hear that, old girl? Everybody's home.": "", // net · hero · complicity
    "I never used to hear this. I used to say, \"what a racket.\"": "", // net · hero · sadness
    "Two billion. That's an approximation.": "", // net · heroine · surprise
    "Somebody's dictating a shopping list. Don't correct it. Don't correct it.": "", // net · heroine · complicity
    "I heard a \"good night.\" It was half past two in the afternoon. It wasn't for anybody here.": "", // net · heroine · sadness
    "I have found a channel that only tells the time. 14:26.": "", // net · synthetic · surprise
    "There is an entire station asking for a form. I told them to write small.": "", // net · synthetic · complicity
    "In one minute I am going to wake up on a dock. I would like to be there.": "", // net · synthetic · sadness
    "It's purring louder.": "", // parcel · hero · surprise
    "Easy, we're nearly there.": "", // parcel · hero · complicity
    "Nobody told us who'd come for it.": "", // parcel · hero · neutral
    "On the other side of the door. That's where it had to be delivered.": "", // parcel · heroine · neutral
    "Recipient, blank. Sender, blank.": "", // parcel · heroine · boredom
    "If it's locked from the inside, somebody locked it.": "", // parcel · heroine · fear
    "I am the witness. I certify that it exists.": "", // parcel · synthetic · neutral
    "There is no record of who sends it. I have looked everywhere.": "", // parcel · synthetic · boredom
    "Perhaps whoever was coming to pick it up has come already.": "", // parcel · synthetic · surprise
    "Has that always been there?": "", // lisa-park · surprise
    "The star?": "", // hero · neutral
    "…There are more?": "", // lisa-park · surprise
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
    "What year is it with you?": "", // bench · years · juno
    "Two. And with you?": "", // bench · years · tikka
    "We haven't got one. We missed it.": "", // bench · years · juno
    "Bring me that wing, hull. *You* haven't changed a bit, eh? I wouldn't give you a year.": "", // bench · years · tikka
    "A hundred and three.": "", // bench · years · kai
    "…Two. I said two. Millimeters.": "", // bench · years · tikka
    "A hundred and three, engine? Who would have thought. You ought to be in a display case.": "", // bench · told · tikka
    "Odile said the same thing.": "", // bench · told · kai
    "Odile meant the price.": "", // bench · told · tikka
    "Bram saluted it.": "", // bench · told · kai
    "Good. It earned that.": "", // bench · told · tikka
    "When we get back we stop at my bench, and I'll finish all of this properly. I have the good wrench there.": "", // bench · hidden · tikka
    "Tikka.": "", // bench · hidden · juno
    "What?": "", // bench · hidden · tikka
    "…Thanks. That's all.": "", // bench · hidden · juno
    "You again. And the same things broken.": "", // bench · sameday · tikka
    "It's always the same day over there.": "", // bench · sameday · juno
    "Did you hear that, hull? Every day, the first date. Don't look at me like that, I get lost.": "", // bench · sameday · tikka
    "Lost in what?": "", // bench · sameday · kai
    "…Threads. You have to count them. I get lost.": "", // bench · sameday · tikka
    "She says nothing to the engine today. Hask leaves a plate on top of the toolbox.": "", // bench · plate · note
    "I haven't earned it.": "", // bench · plate · tikka
    "I did not ask.": "", // bench · plate · hask
    "He doesn't know. She doesn't touch it until he has gone.": "", // bench · plate · note
    "You give it a thump there, and it starts. …Oh, no. That was the other one.": "", // bench · thump · lisa
    "You used to *thump* it?": "", // bench · thump · tikka
    "Once. Every day at ten.": "", // bench · thump · lisa
    "Don't listen to her, engine. Nobody here is going to do that to you.": "", // bench · thump · tikka
    "You're wet.": "", // bench · wet · tikka
    "We're going to look for a pearl.": "", // bench · wet · kai
    "How big?": "", // bench · wet · tikka
    "{K} closes his fist. Tikka measures it with two fingers, as if it were a bolt.": "", // bench · wet · note
    "Did you hear that, engine? They're bringing you company. Hold still, I'm going to make some room.": "", // bench · wet · tikka
    "What's she doing?": "", // bench · wet · juno
    "Filing. I'm filing. Have you had dinner?": "", // bench · wet · tikka
    "It doesn't need anything else. It runs on its own.": "", // bench · alone · tikka
    "And aren't you happy?": "", // bench · alone · kai
    "Very.": "", // bench · alone · tikka
    "She keeps her hand on top of the engine for a while. She says nothing to it.": "", // bench · alone · note
    "You've changed the light.": "", // bench · lamp · tikka
    "The left one. It had burned out.": "", // bench · lamp · kai
    "Ooh, hull. With both of them on. It'll go to your head.": "", // bench · lamp · tikka
    "It was like that since the dock. It took somebody to tell us.": "", // bench · lamp · juno
    "A good friend.": "", // bench · lamp · tikka
    "The two of them look at each other. That word hadn't occurred to them.": "", // bench · lamp · note
    "Yes, it's the seven.": "", // bench · seven · eventide
    "Tikka looks at the wrench in her hand. It is the seven. She hadn't asked for it yet.": "", // bench · seven · note
    "Don't get jealous, engine.": "", // bench · seven · tikka
    "There's a part missing here. The good one.": "", // bench · missing · tikka
    "We gave it away.": "", // bench · missing · kai
    "Who to?": "", // bench · missing · tikka
    "We don't know what he's called.": "", // bench · missing · kai
    "It's all right, hull. I'm missing half a ship too, and look at me.": "", // bench · missing · tikka
    "Permission to hold the lamp.": "", // bench · lampman · varga
    "Higher.": "", // bench · lampman · tikka
    "He holds it for three hours. Nobody has told him that it's done. He knows, and he goes on.": "", // bench · lampman · note
    "Oh, how tight this is. Who did you up so tight?": "", // bench · pump · tikka
    "Me. Turn it the other way.": "", // bench · pump · nyx
    "…You've been unfaithful to me.": "", // bench · pump · tikka
    "There's been a row in here. This bolt was put in by somebody who didn't know how. With a lot of strength. He stripped it. Oh, you poor thing. The way that man tightened you.": "", // bench · bolt · tikka
    "He was nineteen.": "", // bench · bolt · kai
    "He was nineteen, he says.": "", // bench · bolt · tikka
    "Are you being serious too? Come here. Somebody shouted at this one, and it shut. You mustn't force it. You talk to it about something else.": "", // bench · weather · tikka
    "About what?": "", // bench · weather · juno
    "The weather.": "", // bench · weather · tikka
    "The bench is clean, for the first time. There are two mugs where they always sit down.": "", // bench · places · note
    "I don't know who you are. But you always come. And you always come together.": "", // bench · places · tikka
    "How do you know it's \"always,\" if you don't remember?": "", // bench · places · juno
    "Tikka points at the floor. In front of the bench there are two worn places.": "", // bench · places · note
    "Because of that.": "", // bench · places · tikka
    "You've run so far. You don't have to run anymore.": "", // bench · oncemore · tikka
    "She has her forehead against the plate.": "", // bench · oncemore · note
    "Well. Once more.": "", // bench · oncemore · tikka
    "He follows you at {min} minutes. It used to be fifteen. Have you spoken to anyone? Do not tell me. I could not afford it.": "", // 3 · arrive · contact
    "He follows you at {min} minutes, the same as before. I do not know what you have done, but keep doing it.": "", // 3 · arrive · contact
    "We haven't done anything.": "", // 3 · arrive · kai
    "That.": "", // 3 · arrive · contact
    "The one from the party. Ten credits says the costume doesn't come off, even to sleep.": "", // 3 · arrive · kai
    "I'm not going to bet on the clothes of somebody who's saving our lives.": "", // 3 · arrive · juno
    "There's a convention, on Cygnus. I delivered some boxes. Four thousand people with ears, and the only one getting strange looks was me.": "", // 3 · arrive · kai
    "So what did you do?": "", // 3 · arrive · juno
    "Bought a pair. Eight credits.": "", // 3 · arrive · kai
    "You never told me that.": "", // 3 · arrive · juno
    "I had a really good time. Nobody asked me who the captain was.": "", // 3 · arrive · kai
    "It's a beehive. Nobody said \"beehive.\"": "", // 3 · hive · kai
    "They said the walls were warm.": "", // 3 · hive · juno
    "I was thinking central heating.": "", // 3 · hive · kai
    "There are three hundred and forty-three capsules set in the wax. They are clean.": "", // 3 · hive · fourteen
    "Clean how?": "", // 3 · hive · juno
    "As in cleaned. There is a wasp licking a window. It has been at it for a while. Now it is doing the corner.": "", // 3 · hive · fourteen
    "Is it eating them?": "", // 3 · hive · kai
    "They are being turned, so that they do not get sores. At the station we had a protocol for that.": "", // 3 · hive · fourteen
    "And?": "", // 3 · hive · juno
    "And we did not do it.": "", // 3 · hive · fourteen
    "Thirty-four degrees in every cell. Not half a degree over.": "", // 3 · hive · tikka
    "You're not going to say something nice to it?": "", // 3 · hive · kai
    "To the wall? It is alive. That would be strange.": "", // 3 · hive · tikka
    "I said honey.": "", // 3 · hive · hask
    "You said honey. You didn't say *this*.": "", // 3 · hive · kai
    "Smells of a clean kitchen. I don't trust it. A kitchen like this belongs to someone who plans to eat.": "", // 3 · hive · hask
    "…no, you get the bread, I'm out late today…": "", // 3 · hollow · crystal
    "Can you hear me? I can hear you. And now?": "", // 3 · hollow · crystal
    "You hang up. No, you. No, you hang up…": "", // 3 · hollow · crystal
    "What is this, a switchboard?": "", // 3 · hollow · kai
    "They are the conversations that were on the network at 14:27. The crystal kept the last thing it heard.": "", // 3 · hollow · fourteen
    "Well, that was it, really. I just felt like talking.": "", // 3 · hollow · crystal
    "Turn the speakers off.": "", // 3 · hollow · juno
    "It is not the speakers.": "", // 3 · hollow · fourteen
    "Where's Hask gone? —To call those two. —Well, it's getting cold.": "", // 3 · hollow · crystal
    "The two of them look at Hask. Hask looks at the ice.": "", // 3 · hollow · note
    "They were eating.": "", // 3 · hollow · hask
    "Good.": "", // 3 · hollow · hask
    "Am I on there? Can you hear me, in there somewhere?": "", // 3 · hollow · ivo
    "Better.": "", // 3 · hollow · ivo
    "Sure?": "", // 3 · hollow · ivo
    "There are two asleep. One has a lantern round her neck. The other has an auction catalog. The one with the lantern is in the catalog.": "", // 3 · foundA · fourteen
    "What do you mean, she's in the catalog?": "", // 3 · foundA · juno
    "\"Lot nine. Seed freighter in good condition, with contents. Includes ornamental plant, large.\"": "", // 3 · foundA · fourteen
    "Don't touch anything, it has all been inventoried. And who might you be?": "", // 3 · awakeA · odile
    "Fourteen. Rescue.": "", // 3 · awakeA · fourteen
    "How marvelous. And it talks all by itself?": "", // 3 · awakeA · odile
    "Good morning. Am I there yet?": "", // 3 · awakeA · linden
    "Somebody has tucked me in with wax. How thoughtful.": "", // 3 · awakeA · linden
    "Oh, dear God. The plant.": "", // 3 · awakeA · odile
    "Do we know each other?": "", // 3 · awakeA · linden
    "You see, this is very awkward. I'm afraid I bought you.": "", // 3 · awakeA · odile
    "Odile shows her the catalog. Linden reads all of it, slowly, and turns it over in case there is more.": "", // 3 · awakeA · note
    "\"Ornamental.\"": "", // 3 · awakeA · linden
    "I didn't write the entry. I intended to complain.": "", // 3 · awakeA · odile
    "No, no, it's very kind. And I went to sleep without combing.": "", // 3 · awakeA · linden
    "And who did you pay?": "", // 3 · awakeA · linden
    "The liquidator.": "", // 3 · awakeA · odile
    "What liquidator?": "", // 3 · awakeA · linden
    "The wasps are here.": "", // 3 · awakeA · fourteen
    "What a fine reproduction. It even smells. Which museum is it from?": "", // 3 · awakeA · odile
    "It's ours. The engine's from this spring.": "", // 3 · awakeA · kai
    "Of course it is, young man. And the jacket is lovely too.": "", // 3 · awakeA · odile
    "What are they asking for this?": "", // 3 · awakeA · odile
    "The box isn't for sale. Why, what's it worth?": "", // 3 · awakeA · juno
    "I don't know.": "", // 3 · awakeA · odile
    "Roughly?": "", // 3 · awakeA · juno
    "I'm telling you I don't know. That has never happened to me before.": "", // 3 · awakeA · odile
    "There are two asleep. One has a blanket. The other one put it on him, and fell asleep in the chair beside him.": "", // 3 · foundB · fourteen
    "House Joric, Search and Rescue of Survivors. Stay calm.": "", // 3 · awakeB · bram
    "He takes a very worn card out of his breastplate, and reads.": "", // 3 · awakeB · note
    "\"You have been found.\"": "", // 3 · awakeB · bram
    "We found you.": "", // 3 · awakeB · kai
    "He looks at the card. He turns it over. He looks at it again.": "", // 3 · awakeB · note
    "That isn't on here.": "", // 3 · awakeB · bram
    "Survivors of what?": "", // 3 · awakeB · juno
    "What year is that ship?": "", // 3 · awakeB · bram
    "This one.": "", // 3 · awakeB · kai
    "I see. We'll talk later. First let's get the boy out of here.": "", // 3 · awakeB · bram
    "Who turned it off?": "", // 3 · awakeB · caelis
    "Turned what off?": "", // 3 · awakeB · fourteen
    "There was a note. All the time, all my life. It was like hearing the neighbors through the wall: you paid no attention.": "", // 3 · awakeB · caelis
    "The neighbors are gone.": "", // 3 · awakeB · caelis
    "How many have you rescued, sir?": "", // 3 · awakeB · caelis
    "Counting you, one.": "", // 3 · awakeB · bram
    "This month?": "", // 3 · awakeB · caelis
    "Bram is very busy with a buckle.": "", // 3 · awakeB · note
    "Three hundred and forty-one cells full, and eleven empty. Two were yours. The other nine are clean as well.": "", // 3 · sysA · fourteen
    "Empty why?": "", // 3 · sysA · kai
    "Because the queen eats too, sprout.": "", // 3 · sysA · linden
    "Who cleans the window of somebody they're going to eat?": "", // 3 · sysA · kai
    "Anyone with a vegetable garden. I tend to see it from the lettuce's side.": "", // 3 · sysA · linden
    "Nine out of three hundred and fifty-two. I've lived in cities with worse numbers.": "", // 3 · sysA · odile
    "…No. Break it.": "", // 3 · sysA · odile
    "And tomorrow? They wake up in the dark, with no ship, and hungry. Here at least somebody knows when they need turning.": "", // 3 · sysA · linden
    "It eats them.": "", // 3 · sysA · odile
    "Some.": "", // 3 · sysA · linden
    "How many does it have to eat before it's wrong? Give me a number.": "", // 3 · sysA · odile
    "I haven't got one either, and it's what I do for a living.": "", // 3 · sysA · odile
    "I have asked them.": "", // 3 · sysA · fourteen
    "Asked who?": "", // 3 · sysA · juno
    "Them. I sent the question to every capsule, with two boxes: yes and no.": "", // 3 · sysA · fourteen
    "Fourteen, they're asleep.": "", // 3 · sysA · juno
    "That is why there are three hundred and forty-one abstentions.": "", // 3 · sysA · fourteen
    "Nobody has said no.": "", // 3 · sysA · odile
    "Nobody has said yes.": "", // 3 · sysA · linden
    "One of them's wearing slippers. I can see them from here.": "", // 3 · sysA · kai
    "And who's going to turn them tomorrow? You? There are three hundred and forty-one of them, {K}.": "", // 3 · sysA · juno
    "Well. That's that. I'm going to need blankets. How many blankets are there?": "", // 3 · brokeA · linden
    "Four.": "", // 3 · brokeA · kai
    "…Four.": "", // 3 · brokeA · linden
    "They were checkered. The slippers.": "", // 3 · leftA · kai
    "Let the record show that I objected.": "", // 3 · leftA · odile
    "What for?": "", // 3 · leftA · juno
    "I don't know. So that it's on the record.": "", // 3 · leftA · odile
    "Where I come from, a letter to another planet costs two months' pay. Nobody spends two months' pay telling you to buy bread. People only write when somebody has died.": "", // 3 · sysB · bram
    "My mother used to see the mailman coming and shut the door.": "", // 3 · sysB · bram
    "…and get some milk too…": "", // 3 · sysB · crystal
    "It's the first time I've heard somebody spend a call on milk.": "", // 3 · sysB · bram
    "It has to be broken. This can be heard from very far off, and we're not the only ones hearing it. Everything that's hungry comes this way.": "", // 3 · sysB · bram
    "They're people.": "", // 3 · sysB · caelis
    "They were, son. The dead are out of danger. It's the only good thing about them.": "", // 3 · sysB · bram
    "They're not dead. They're halfway through a sentence.": "", // 3 · sysB · caelis
    "I have answered one.": "", // 3 · sysB · fourteen
    "Which one?": "", // 3 · sysB · juno
    "The one about the bread. I said that I would get it.": "", // 3 · sysB · fourteen
    "Fourteen, he can't hear you.": "", // 3 · sysB · juno
    "I know. But it did not look as if anyone was going to.": "", // 3 · sysB · fourteen
    "It's all that's left of them, and it's silly stuff, right? And I don't want it to get lost.": "", // 3 · sysB · kai
    "Every ship that comes by is going to stop and listen, the same as us. And that thing comes behind.": "", // 3 · sysB · juno
    "Break it or leave it. I've heard them now.": "", // 3 · sysB · hask
    "…the milk… —can you hear… —you hang… —the bread… —well, that was…": "", // 3 · brokeB · crystal
    "How many were there?": "", // 3 · brokeB · bram
    "I did not have time to count them.": "", // 3 · brokeB · fourteen
    "Bram takes out a pencil, and his list.": "", // 3 · brokeB · note
    "\"The one about the bread.\" \"The one out late.\" \"The one who said you hang up.\"": "", // 3 · brokeB · bram
    "\"And the other half.\"": "", // 3 · brokeB · bram
    "I think that it is our turn.": "", // 3 · leftB · fourteen
    "What? Mine? Uh… Hi. We're the Marrows. We're fine.": "", // 3 · leftB · kai
    "There's cake in the fridge. No, there isn't. I don't know why I said that.": "", // 3 · leftB · kai
    "Leave it like that.": "", // 3 · leftB · juno
    "You mentioned a liquidator before.": "", // 3 · nameA · linden
    "Before, I had only just got up. Is there any sugar?": "", // 3 · nameA · odile
    "What was being liquidated?": "", // 3 · nameA · linden
    "Where were you taking those seeds?": "", // 3 · nameA · odile
    "To Nearly There.": "", // 3 · nameA · linden
    "Nearly where?": "", // 3 · nameA · kai
    "That's what it's called. They voted for the name on the way, and once they got there they hadn't the heart to change it. It's small. They're expecting the seeds for spring. I'm two days late, but I sent word.": "", // 3 · nameA · linden
    "Odile puts down her cup.": "", // 3 · nameA · note
    "It was from there.": "", // 3 · nameA · odile
    "What was?": "", // 3 · nameA · linden
    "Lot nine. And eight. All of them. One was the houses.": "", // 3 · nameA · odile
    "You don't sell houses with people in them.": "", // 3 · nameA · linden
    "A flower has come out behind Linden's ear. She takes it off and leaves it on the table.": "", // 3 · nameA · note
    "When was this auction?": "", // 3 · nameA · juno
    "In sixty.": "", // 3 · nameA · odile
    "Sixty of what?": "", // 3 · nameA · juno
    "Of the Silence.": "", // 3 · nameA · odile
    "What silence?": "", // 3 · nameA · juno
    "Which one do you think? The Silence. When the gates…": "", // 3 · nameA · odile
    "This is not a reproduction.": "", // 3 · nameA · odile
    "When did they stop, for you?": "", // 3 · nameA · odile
    "This afternoon.": "", // 3 · nameA · juno
    "At first it had no name. People said \"that business with the gates.\" But then it had to go into the contracts, and you can't put \"that business with the gates\" in a contract.": "", // 3 · nameA · odile
    "Now it's a holiday. The banks close. At two twenty-seven there's a minute's silence, and at two twenty-eight the shops open, because of the sales.": "", // 3 · nameA · odile
    "Sales of what?": "", // 3 · nameA · kai
    "Mattresses, mostly.": "", // 3 · nameA · odile
    "I don't know why I'm telling you this. Shall I go on? I'm not charging.": "", // 3 · nameA · odile
    "I'll go on. I was there. The first year, nobody planted.": "", // 3 · nameA · linden
    "Why not?": "", // 3 · nameA · kai
    "Because it was going to get fixed. A matter of days, everybody said so. Why start digging, if the bread comes on Tuesday? They weren't stupid. It's just that somebody had always come.": "", // 3 · nameA · linden
    "A sack of grain feeds a house all winter. Planted, it gives ten sacks in the fall. What you can't do is eat it and plant it. So to plant one, you need two.": "", // 3 · nameA · linden
    "Whoever had two had ten by the next fall. Whoever had one had a good winter, and in March you could hear the ladle hitting the wood. At night you could hear it all along the street.": "", // 3 · nameA · linden
    "And they didn't ask the other one?": "", // 3 · nameA · kai
    "Of course. And they were given. One sack now, two in the fall. It was very reasonable. In five years, the street belonged to somebody.": "", // 3 · nameA · linden
    "Odile has been turning the key round her neck for a while.": "", // 3 · nameA · note
    "My grandfather had two sacks.": "", // 3 · nameA · odile
    "There's a portrait of him in the lobby. Underneath it says \"Visionary.\"": "", // 3 · nameA · odile
    "How many died?": "", // 3 · nameA · juno
    "Don't ask me for a number.": "", // 3 · nameA · odile
    "I've got a shirt at the dry cleaner's. I was supposed to pick it up on Thursday.": "", // 3 · nameA · kai
    "You put a card away before.": "", // 3 · nameB · juno
    "Yes, ma'am.": "", // 3 · nameB · bram
    "Give it to me.": "", // 3 · nameB · juno
    "It has to be read out loud. That's point one. Sit down, please. That isn't on the card. That's me.": "", // 3 · nameB · bram
    "He puts on his reading glasses. They are too small for him.": "", // 3 · nameB · note
    "\"Two. You are safe.\"": "", // 3 · nameB · bram
    "\"Three. Offer something hot.\" Careful, it burns.": "", // 3 · nameB · bram
    "\"Four. At 14:27 the gates stopped, and they never worked again. That day is known today as the Great Silence.\"": "", // 3 · nameB · bram
    "Why is it called that?": "", // 3 · nameB · kai
    "Because nobody answered.": "", // 3 · nameB · bram
    "It says \"today.\"": "", // 3 · nameB · juno
    "Yes. \"Since then,\" and here there's a gap. It's filled in with a pencil, so that it can be rubbed out every year.": "", // 3 · nameB · bram
    "What does it say?": "", // 3 · nameB · juno
    "Eighty-eight.": "", // 3 · nameB · bram
    "The water is still boiling. Nobody gets up to turn it off.": "", // 3 · nameB · note
    "\"Five. Do not say that you are sorry: they do not know yet what for.\"": "", // 3 · nameB · bram
    "\"Six. Do not leave them alone.\"": "", // 3 · nameB · bram
    "Is there a seven?": "", // 3 · nameB · kai
    "\"Seven. Repeat six.\"": "", // 3 · nameB · bram
    "Who wrote it?": "", // 3 · nameB · juno
    "It isn't signed. Somebody who gave it a lot of thought.": "", // 3 · nameB · bram
    "How many people have you read it to?": "", // 3 · nameB · kai
    "You.": "", // 3 · nameB · bram
    "In eighty-eight years you haven't found anyone?": "", // 3 · nameB · juno
    "It's a small department. There's me, and there's a kettle.": "", // 3 · nameB · bram
    "And they don't shut it down?": "", // 3 · nameB · kai
    "They try. We cost four thousand credits a year, counting the tea. In eighty-eight years, three hundred and fifty-two thousand. In Accounting they divide it by the people rescued, to see what each one comes to.": "", // 3 · nameB · bram
    "And there are none.": "", // 3 · nameB · juno
    "And you can't divide by none. They can't say it's too expensive, because the sum doesn't come out. If I'd found somebody, they'd have closed me the next day.": "", // 3 · nameB · bram
    "And now?": "", // 3 · nameB · kai
    "Bram counts on his fingers.": "", // 3 · nameB · note
    "The boy and the two of you. Three.": "", // 3 · nameB · bram
    "Four. Eighty-eight thousand a head.": "", // 3 · nameB · bram
    "Well, they'll close me. Drink up, it's getting cold.": "", // 3 · nameB · bram
    "It is five: there is one more from the same day, asleep, who does not know yet. {J} opens her mouth to correct it, looks down the hall, and shuts it.": "", // 3 · nameB · note
    "At school there's a minute's silence, every year. It never works. There's always one kid who gets the giggles.": "", // 3 · nameB · bram
    "It was me.": "", // 3 · nameB · bram
    "You knew.": "", // 3 · truth · juno
    "And it didn't cross your mind to tell us?": "", // 3 · truth · kai
    "Several times. I could not find a way to charge for it.": "", // 3 · truth · contact
    "To charge?": "", // 3 · truth · kai
    "If I give bad news for free, it looks as if I did not care. If I charge, it looks as if I were glad. I have been at it all day.": "", // 3 · truth · contact
    "It has lowered its head, and all that can be seen of it is the tips of the ears. Nobody mentions the costume.": "", // 3 · truth · note
    "How many years is it? Really.": "", // 3 · truth · juno
    "The last calendar that I saw said one hundred and three.": "", // 3 · truth · contact
    "Where did you see it?": "", // 3 · truth · juno
    "That one does cost.": "", // 3 · truth · contact
    "The other one does not. And I am sorry about the other one. I do not charge for that either.": "", // 3 · truth · contact
    "Shall I write it down?": "", // 3 · log · fourteen
    "Write what down?": "", // 3 · log · kai
    "The distance. It was blank, and now we know it.": "", // 3 · log · fourteen
    "Who reads the log?": "", // 3 · log · juno
    "Everyone. I leave it open on the table. They like the notes.": "", // 3 · log · fourteen
    "Not today. Let them have dinner in peace for one night. It'll still be a hundred and three tomorrow.": "", // 3 · log · kai
    "It's theirs. We've known for five minutes, and we're already deciding who else gets to.": "", // 3 · log · juno
    "What happened? You all went cold, the three of you at once.": "", // 3 · log · caelis
    "Write it down. Every digit.": "", // 3 · log · answer
    "Write it down. But I'll tell them. I don't want them reading it alone.": "", // 3 · log · answer
    "Put \"pending confirmation.\"": "", // 3 · log · answer
    "Fine. Don't tell me. But don't tell me it's nothing, because I can feel that too.": "", // 3 · log · caelis
    "Put that we don't know.": "", // 3 · log · answer
    "Fourteen leaves the gap as it is.": "", // 3 · log · note
    "The queen is coming.": "", // 3 · beforeA · fourteen
    "She's coming to count. She's two short.": "", // 3 · beforeA · linden
    "Which two?": "", // 3 · beforeA · kai
    "Us, sprout.": "", // 3 · beforeA · linden
    "Get behind me.": "", // 3 · beforeB · bram
    "Bram, we're in a ship.": "", // 3 · beforeB · juno
    "Then behind me, inside the ship.": "", // 3 · beforeB · bram
    "He isn't angry. It's just that the only thing you can hear now is us.": "", // 3 · beforeB · caelis
    "He isn't angry. He's spent his whole life listening to people talk who don't answer him, and he wants to sleep.": "", // 3 · beforeB · caelis
    "It's over.": "", // 3 · afterA · kai
    "I'd say not. Look over there, at the back.": "", // 3 · afterA · linden
    "They have picked up a larva. They are feeding it.": "", // 3 · afterA · fourteen
    "What's so special about that one?": "", // 3 · afterA · kai
    "Nothing. They're feeding it better than the others.": "", // 3 · afterA · linden
    "And that's all it takes to make a queen?": "", // 3 · afterA · odile
    "That's all it takes to make a queen.": "", // 3 · afterA · linden
    "…We do the same in my House.": "", // 3 · afterA · odile
    "The neighbor downstairs.": "", // 3 · afterB · kai
    "The one who bangs on the ceiling with a broom. Poor guy.": "", // 3 · afterB · kai
    "Bram takes the list out again.": "", // 3 · afterB · note
    "Are you going to write down the snake?": "", // 3 · afterB · juno
    "I don't know what it was called. I've put \"the neighbor downstairs.\"": "", // 3 · afterB · bram
    "The log is open. They read it standing up, one after another, without pushing.": "", // 3 · table · note
    "In one hundred and three years nobody will have renewed my license. I am working without a permit.": "", // 3 · table · fourteen
    "I think that doesn't matter anymore, Fourteen.": "", // 3 · table · kai
    "Then, may I leave?": "", // 3 · table · fourteen
    "Whenever you want.": "", // 3 · table · juno
    "I will stay. I wanted to know whether I could.": "", // 3 · table · fourteen
    "Hask looks at the seven plates.": "", // 3 · table · note
    "A hundred and three. Then they are late. I am late too, some time.": "", // 3 · table · hask
    "He picks them up. He stands there with them for a while, and puts them back.": "", // 3 · table · note
    "Then somebody must have fixed it by now. The engine. They will have had time.": "", // 3 · table · tikka
    "We use pearls. One burns up on every trip. No. Nobody fixed it.": "", // 3 · table · odile
    "Oh.": "", // 3 · table · tikka
    "…Then it is still you and me, engine.": "", // 3 · table · tikka
    "And who won the race?": "", // 3 · table · ivo
    "Nobody knows.": "", // 3 · table · note
    "Right. Well. I was in front.": "", // 3 · table · ivo
    "It happened to me long ago. You get home and there is no one left to tell you that you are late. One gets used to it.": "", // 3 · table · thread
    "One does not get used to it. I always say so and it is not true.": "", // 3 · table · thread
    "Thank you for telling me out loud.": "", // 3 · table · caelis
    "The kitchen is cold. There is a note: \"There is bread.\"": "", // 3 · table · note
    "Caelis does not leave the bunk. The light under the door goes up and down.": "", // 3 · table · note
    "Ivo is sitting in the shuttle, with the helmet on and the engine off.": "", // 3 · table · note
    "It is the happiest dinner that this ship has ever had. They all talk about what they will do on the first day.": "", // 3 · table · note
    "Tuesday the firewood man comes. I must be there.": "", // 3 · table · hask
    "I left my bench in a mess. Two years. The shame, whoever walks in.": "", // 3 · table · tikka
    "I've got a bet to collect. They're going to hear me coming.": "", // 3 · table · ivo
    "How well you do it. I used to make that face too.": "", // 3 · table · thread
    "I'm not in the habit of keeping a secret without somebody buying it from me.": "", // 3 · table · odile
    "The card doesn't say what to do about the others. I've looked on both sides.": "", // 3 · table · bram
    "Aren't you hungry?": "", // 3 · table · kai
    "They're all so happy…": "", // 3 · table · caelis
    "All but two.": "", // 3 · table · caelis
    "The gap is still blank. They come by one at a time to look at it. Nobody asks.": "", // 3 · table · note
    "Would anybody like me to explain it?": "", // 3 · table · fourteen
    "They all have something to wash.": "", // 3 · table · note
    "Shall I go on?": "", // 3 · line · devourer
    "Can you hear me? I can hear you.": "", // 3 · line · devourer
    "Go on.": "", // 3 · line · answer
    "I can hear you.": "", // 3 · line · answer
    "Depends. What comes next?": "", // 3 · line · answer
    "Yeah, I can hear you, man. Where are you?": "", // 3 · line · answer
    "I'm not charging.": "", // 3 · line · devourer
    "You hang up.": "", // 3 · line · devourer
    "Echoes don't choose.": "", // 3 · line · juno
    "FREIGHTER PROSPERITY. ALL AWAKE. DO NOT RESCUE US TWICE.": "", // 3 · ahead · prosperity
    "It is the first one that says \"awake.\"": "", // 3 · ahead · fourteen
    "Twice?": "", // 3 · ahead · juno
    "Maybe the first time went really badly.": "", // 3 · ahead · kai
    "Two twenty-seven.": "", // 3 · back1 · kai
    "How many is that?": "", // 3 · back2 · juno
    "Would you like the number, or shall I say \"a few\"?": "", // 3 · back2 · fourteen
    "Oh. Was that dying? I've had worse winters.": "", // 3 · backbloomstrider · linden
    "I want it noted that I paid for the whole trip.": "", // 3 · backvalerius · odile
    "I need a word with whoever wrote this.": "", // 3 · backjoric · bram
    "You all screamed at once. I don't know which scream was mine.": "", // 3 · backcelestiari · caelis
    "He follows you at {min} minutes. In there it will not matter, because the minutes in there keep their own hours.": "", // 4 · storm · contact
    "What do you mean, their own?": "", // 4 · storm · juno
    "I do not know. I am telling you for free because I do not know.": "", // 4 · storm · contact
    "Both of Contact's ears turn to the left. First one, and then the other.": "", // 4 · storm · note
    "Nothing.": "", // 4 · storm · juno
    "They moved.": "", // 4 · storm · juno
    "What did?": "", // 4 · storm · kai
    "The ears. They turned toward the thunder.": "", // 4 · storm · juno
    "There's a motor in them. Not in mine, mine were eight credits, but they had some for forty with a motor.": "", // 4 · storm · kai
    "And who pays forty credits to have their ears move?": "", // 4 · storm · juno
    "Oh, man. There was a line.": "", // 4 · storm · kai
    "It's so you don't have to say things. You put them down, and people already know it's been a bad day.": "", // 4 · storm · kai
    "It's moving.": "", // 4 · d1six · kai
    "Don't touch it.": "", // 4 · d1six · juno
    "I haven't touched it.": "", // 4 · d1six · kai
    "Two minutes past six. Three minutes past six.": "", // 4 · d1six · fourteen
    "I had forgotten that they did that.": "", // 4 · d1six · fourteen
    "Is that a ship, up ahead?": "", // 4 · d1six · kai
    "With all its lights on.": "", // 4 · d1six · juno
    "Short and long. Six times. And then again from the start.": "", // 4 · d1six · fourteen
    "You're two minutes late. Today you went to look at the buoy on the left.": "", // 4 · d1lisa · lisa
    "I know you two. Lisa Park. Now you say \"nice to meet you,\" and she asks what's nice about it.": "", // 4 · d1lisa · lisa
    "Nice to…": "", // 4 · d1lisa · kai
    "What's nice about it?": "", // 4 · d1lisa · juno
    "How many times have we been here?": "", // 4 · d1lisa · juno
    "{times}. That I know of.": "", // 4 · d1lisa · lisa
    "What do you mean, \"that you know of\"?": "", // 4 · d1lisa · juno
    "We'll get to that. Open up, I've got coffee. And watch the elbow.": "", // 4 · d1lisa · lisa
    "What elbow?": "", // 4 · d1lisa · kai
    "She brings a mug with a chipped rim. She puts it on the table, looks at it, and moves it a hand to the right. {K}'s elbow goes through where the mug was.": "", // 4 · d1lisa · note
    "Nothing. Go on.": "", // 4 · d1lisa · lisa
    "It's always Tuesday here.": "", // 4 · d1pay · lisa
    "And does the bread come?": "", // 4 · d1pay · kai
    "…The same one does.": "", // 4 · d1pay · lisa
    "At midnight the day ends and starts over. Not another one: that one. At first you say, all right, one more Tuesday. And then you just know things. At a quarter past seven an egg falls in the galley. It took me eleven days to learn to catch it.": "", // 4 · d1pay · lisa
    "Hey! And what happened?": "", // 4 · d1pay · kai
    "The next day it fell.": "", // 4 · d1pay · lisa
    "What makes me sick is the pay.": "", // 4 · d1pay · lisa
    "What pay?": "", // 4 · d1pay · juno
    "They pay us by the day. Sixty credits, and there are nine of us. We're a hundred and seventy-eight Tuesdays in.": "", // 4 · d1pay · lisa
    "Ninety-six thousand one hundred and twenty.": "", // 4 · d1pay · fourteen
    "That's what I say. But the contract says that a day is when the clock goes past midnight, and here it doesn't. So they owe us five hundred and forty.": "", // 4 · d1pay · lisa
    "For half a year?": "", // 4 · d1pay · kai
    "For today.": "", // 4 · d1pay · lisa
    "Then the company has a crew that works every day, eats no food, gets no older and is paid once.": "", // 4 · d1pay · fourteen
    "Don't say that too loud.": "", // 4 · d1pay · lisa
    "Odile has taken out a notebook.": "", // 4 · d1pay · note
    "And you say that the eggs come back? The same eggs?": "", // 4 · d1pay · odile
    "She writes. She stops. She tears the page out and puts it in her pocket.": "", // 4 · d1pay · note
    "Forgive me. It's a habit.": "", // 4 · d1pay · odile
    "Don't let Accounting hear about this.": "", // 4 · d1pay · bram
    "And you haven't tried planting anything?": "", // 4 · d1pay · linden
    "Tomatoes. Every morning.": "", // 4 · d1pay · lisa
    "And how do they do?": "", // 4 · d1pay · linden
    "I'm wonderful at the first day.": "", // 4 · d1pay · lisa
    "Nobody's afraid in there. Nobody's anything. It's like a waiting room once the magazines have run out.": "", // 4 · d1pay · caelis
    "You are welcome.": "", // 4 · d1pay · thread
    "Thank you.": "", // 4 · d1pay · lisa
    "Nobody else has understood the conversation.": "", // 4 · d1pay · note
    "You said nine. The registry says eleven.": "", // 4 · d1cups · juno
    "There were eleven of us.": "", // 4 · d1cups · lisa
    "She turns the mug around on the table.": "", // 4 · d1cups · note
    "Two of them didn't want another Tuesday. In the morning there they were again, sitting at the table, and so angry… And one day they weren't.": "", // 4 · d1cups · lisa
    "The day didn't give them back?": "", // 4 · d1cups · kai
    "There are things it doesn't fix, I guess. But it does the mugs. Every morning there are eleven on the table.": "", // 4 · d1cups · lisa
    "And what do you do with the other two?": "", // 4 · d1cups · juno
    "I wash them.": "", // 4 · d1cups · lisa
    "Even if nobody's used them?": "", // 4 · d1cups · kai
    "Those most of all.": "", // 4 · d1cups · lisa
    "A plate is heard in the galley. Nothing else.": "", // 4 · d1cups · note
    "14:26. Nobody says a word. They have all found somewhere to see it from.": "", // 4 · d1noon · note
    "14:27.": "", // 4 · d1noon · note
    "Somebody swallows.": "", // 4 · d1noon · note
    "14:28.": "", // 4 · d1noon · note
    "Hey! Hey, look at that! And twenty-eight!": "", // 4 · d1noon · kai
    "That was all it was.": "", // 4 · d1noon · juno
    "You always do the same. I never knew why.": "", // 4 · d1noon · lisa
    "It is an hour that had got stuck.": "", // 4 · d1noon · fourteen
    "And yours, what's inside it?": "", // 4 · d1paid · lisa
    "My what?": "", // 4 · d1paid · kai
    "The box. I heard it from outside. We've got a cousin of it down in the hold.": "", // 4 · d1paid · lisa
    "We don't know.": "", // 4 · d1paid · answer
    "No idea. But it purrs.": "", // 4 · d1paid · answer
    "And yours?": "", // 4 · d1paid · answer
    "You first.": "", // 4 · d1paid · answer
    "They brought it on Monday. It wasn't on the manifest. No sender, and a label written by hand, in the most beautiful writing. I was paid up front.": "", // 4 · d1paid · lisa
    "…How nice of them.": "", // 4 · d1paid · kai
    "That's what I said.": "", // 4 · d1paid · lisa
    "I've had a hundred and seventy-eight Tuesdays to be sorry, and not one Monday. If this started a day earlier, I'd tell him no and that'd be it.": "", // 4 · d1paid · lisa
    "One day. It starts one day late.": "", // 4 · d1paid · lisa
    "The two of them look toward the hold. They say nothing.": "", // 4 · d1paid · note
    "You haven't seen half a freighter, have you? About this big, without the other part.": "", // 4 · d1page · kai
    "It's written down. Page eleven.": "", // 4 · d1page · lisa
    "There is no page eleven. It goes from ten to twelve.": "", // 4 · d1page · fourteen
    "It has been taken out very neatly. Then somebody ran a cloth over it.": "", // 4 · d1page · fourteen
    "That can't be. In a hundred and seventy-eight days, nothing has ever gone missing here.": "", // 4 · d1page · lisa
    "Tikka is cleaning a wrench that was already clean.": "", // 4 · d1page · note
    "Racing buoys, I've seen one. It's written down, on page eleven. It says the same silly thing over and over.": "", // 4 · d1page · lisa
    "What silly thing?": "", // 4 · d1page · ivo
    "\"I'm following you.\"": "", // 4 · d1page · lisa
    "Ha.": "", // 4 · d1page · ivo
    "The shuttle is missing. And Ivo is missing. He has left a note: \"Ten credits says I'm back before dinner.\"": "", // 4 · d1gone · fourteen
    "I'm off to my bunk. At twelve everybody has to be in their place.": "", // 4 · d1night · lisa
    "And if not?": "", // 4 · d1night · juno
    "Tomorrow.": "", // 4 · d1night · lisa
    "She hurries down. She leaves the mug on the table.": "", // 4 · d1night · note
    "These ten minutes are the best of the day. It's going to be wiped, so people say whatever they like. The cook and the captain have made up a hundred and forty times.": "", // 4 · d1night · lisa
    "The ones from outside forget it too. Nearly always.": "", // 4 · d1night · lisa
    "23:58. There is nobody left in the galley but the two of them.": "", // 4 · d1night · note
    "Hey. Does it really get wiped?": "", // 4 · d1night · kai
    "Okay. So, that night, when it rang…": "", // 4 · d1night · kai
    "{K}. If this isn't going to count…": "", // 4 · d1night · juno
    "There's a paper I signed. The inspection. I put…": "", // 4 · d1night · juno
    "I haven't tou…": "", // 4 · d2six · kai
    "You already said that.": "", // 4 · d2six · juno
    "So did you.": "", // 4 · d2six · kai
    "Two minutes past six. Three minutes… No. I refuse.": "", // 4 · d2six · fourteen
    "On the galley table there is a mug with a chipped rim.": "", // 4 · d2six · note
    "Wasn't that supposed to get wiped?": "", // 4 · d2six · kai
    "The two of them look at each other. {K} starts looking for the sugar. {J} tells him where it is.": "", // 4 · d2six · note
    "There is a shuttle at the door. Ivo is inside. He has his seat belt on.": "", // 4 · d2six · fourteen
    "Ivo doesn't wear a seat belt.": "", // 4 · d2six · kai
    "That is why I mention it.": "", // 4 · d2six · fourteen
    "Something enormous brought me back. It buckled me in.": "", // 4 · d2six · ivo
    "It patted me on the head.": "", // 4 · d2six · ivo
    "That ship's just like ours.": "", // 4 · red · kai
    "It's older.": "", // 4 · red · juno
    "It's got the scratch from the garage door.": "", // 4 · red · kai
    "Don't look at it. Keep going.": "", // 4 · red · juno
    "You're two minutes late. Today you went…": "", // 4 · d2lisa · lisa
    "Nice to meet you. What's nice about it? Meeting you. Open up, you left your mug.": "", // 4 · d2lisa · kai
    "But I've got it here.": "", // 4 · d2lisa · lisa
    "She puts hers down next to the other one. They have the same chip.": "", // 4 · d2lisa · note
    "There are two mugs. And one.": "", // 4 · d2lisa · fourteen
    "It was in here when it struck twelve, and out there they needed eleven. So another one was put there.": "", // 4 · d2lisa · juno
    "Who put it there?": "", // 4 · d2lisa · kai
    "The one that tidies up. It comes by every night, and by morning everything's the way it was. It doesn't go into your ship. It must be the box.": "", // 4 · d2lisa · lisa
    "So, if at twelve you're in here…": "", // 4 · d2lisa · kai
    "Tomorrow there'll be another me out there.": "", // 4 · d2lisa · lisa
    "So we can get you out. All of you.": "", // 4 · d2lisa · kai
    "Get us out, yes. What you can't do is make us stop being there.": "", // 4 · d2lisa · lisa
    "That's why we put it on the beacon. If you rescue us twice, there are two of us.": "", // 4 · d2lisa · lisa
    "The captain says he'd rather have a bad Tuesday that he knows. The cook says one of him is plenty.": "", // 4 · d2lisa · lisa
    "Me, I never say yes. Because if I say yes, I'm not here anymore to remember it. So maybe I say it a lot.": "", // 4 · d2lisa · lisa
    "A quiet while. {OTHER} is in the galley, with {me:her|his} back turned.": "", // 4 · unsaid · note
    "What were you going to tell me last night?": "", // 4 · unsaid · answer
    "That I was hungry.": "", // 4 · unsaid · kai
    "He isn't hungry.": "", // 4 · unsaid · note
    "You were going to tell me something last night.": "", // 4 · unsaid · answer
    "That a filter needs changing.": "", // 4 · unsaid · juno
    "No filter needs changing.": "", // 4 · unsaid · note
    "Do you want some coffee?": "", // 4 · unsaid · answer
    "Yeah.": "", // 4 · unsaid · kai
    "Thanks.": "", // 4 · unsaid · kai
    "He has never said thanks for a coffee in his life.": "", // 4 · unsaid · note
    "Shall I make coffee?": "", // 4 · unsaid · answer
    "Two sugars.": "", // 4 · unsaid · juno
    "She takes it without sugar.": "", // 4 · unsaid · note
    "They both stand there looking at the coffee maker, which makes a lot of noise.": "", // 4 · unsaid · note
    "Look, look. Here it comes. And twenty-six…": "", // 4 · d2noon · kai
    "14:27. The visor comes on by itself.": "", // 4 · d2noon · note
    "To whom? What did I say?": "", // 4 · d2noon · answer
    "You remember yesterday too?": "", // 4 · d2noon · answer
    "I know you two.": "", // 4 · d2noon · devourer
    "Who was that?": "", // 4 · d2noon · lisa
    "You don't know him?": "", // 4 · d2noon · juno
    "No, and that means he wasn't here yesterday.": "", // 4 · d2noon · lisa
    "By the time anybody remembers to look at the clock, it is 14:31. They have missed it.": "", // 4 · d2noon · note
    "She says it along with {ME}, at the same time, word for word. Then she shrugs.": "", // 4 · d2paid · note
    "Sorry. I know that one.": "", // 4 · d2paid · lisa
    "You never gave me that one before.": "", // 4 · d2paid · lisa
    "She stays there a moment with her mouth open.": "", // 4 · d2paid · note
    "There is a page eleven.": "", // 4 · d2page · fourteen
    "But I already…": "", // 4 · d2page · tikka
    "You already what?": "", // 4 · d2page · juno
    "…Eleven. I mean, there are eleven kinds of rust.": "", // 4 · d2page · tikka
    "\"Log of the Prosperity, day 1. Page eleven. Half a freighter, adrift, heading for the big light. That cut was not made by a saw. No answer.\"": "", // 4 · d2page · fourteen
    "It says nothing else.": "", // 4 · d2page · tikka
    "{J} looks at Tikka. Hask looks where the page points.": "", // 4 · d2page · note
    "It is close. I can smell the paint.": "", // 4 · d2page · hask
    "That's three hours out, Hask. And that thing's behind us.": "", // 4 · d2page · juno
    "I know it is a hundred and three. I want to tell them myself.": "", // 4 · d2page · hask
    "They had to be home on Tuesday.": "", // 4 · d2page · hask
    "Today is Tuesday.": "", // 4 · d2page · hask
    "I don't mind them being late. As long as they get there.": "", // 4 · d2page · hask
    "How was yesterday?": "", // 4 · d2page · kai
    "I flew in a straight line for two hours. Then I noticed I didn't know what I was going to say to her.": "", // 4 · d2page · ivo
    "You took the shuttle.": "", // 4 · d2page · juno
    "Since it didn't count…": "", // 4 · d2page · ivo
    "It counted.": "", // 4 · d2page · juno
    "Right.": "", // 4 · d2page · ivo
    "Will you take me?": "", // 4 · d2page · ivo
    "She jumped right behind me. I told her it was… I told her it could be done.": "", // 4 · d2page · ivo
    "Let's go. How could we not go? Look at his face.": "", // 4 · d2page · kai
    "If we go, it gets sooner to wherever the next ones are. And we haven't seen their faces, but they've got them.": "", // 4 · d2page · juno
    "Half a freighter, whole and clean. A table, seven chairs, and seven capsules that are not there: the bolts are in a little bag, tidily. On the table there is a piece of paper.": "", // 4 · went · note
    "A buoy, and a place where there was a ship. On the buoy there is a piece of paper.": "", // 4 · went · note
    "I'M FOLLOWING YOU. I'M FOLLOWING YOU. LAST ONE THROUGH PAYS.": "", // 4 · went · buoy
    "\"Received: half a freighter, in fair condition. Seven guests, in very good condition. To be returned against this receipt. Kindly do not lose it. C.\"": "", // 4 · went · fourteen
    "\"Received: one racing ship, in fair condition. One guest, in very good condition. To be returned against this receipt. Kindly do not lose it. C.\"": "", // 4 · went · fourteen
    "He left a *receipt*?": "", // 4 · went · kai
    "He took seven people and he left a receipt.": "", // 4 · went · juno
    "Hask smells the paper.": "", // 4 · went · note
    "They are alive.": "", // 4 · went · hask
    "You can smell that?": "", // 4 · went · kai
    "You can read that. Nobody writes \"very good\" about a dead man.": "", // 4 · went · hask
    "He folds it in four and puts it away in the handkerchief. Tikka is looking at the cut. She does not touch it. She says nothing to anything.": "", // 4 · went · note
    "He took somebody and he left a receipt.": "", // 4 · went · juno
    "Last one through pays.": "", // 4 · went · ivo
    "He reads the paper again.": "", // 4 · went · note
    "Well, she paid.": "", // 4 · went · ivo
    "He wipes his hands on the apron. They are clean.": "", // 4 · stayed · note
    "No, no, you're right. It was just for the ride.": "", // 4 · stayed · ivo
    "The hold of the Prosperity. Lisa's box is bigger than theirs, and it beats slowly: short, long.": "", // 4 · cousin · note
    "It thinks it's taking care of us.": "", // 4 · cousin · lisa
    "Who does?": "", // 4 · cousin · kai
    "That. It came on in the storm, with the ship breaking up. And it found a day when all eleven of us were alive and nothing was happening, and it said: this one.": "", // 4 · cousin · lisa
    "It's a good Tuesday, if you look at it. Nothing breaks. Just the egg.": "", // 4 · cousin · lisa
    "You can hear yours coughing from outside. There's enough here for both. You plug it in and that's that, it takes two minutes.": "", // 4 · cousin · lisa
    "Eleven thirty-one. At thirty-three I start saying goodbye. You have time for one question. You always have time for one.": "", // 4 · cousin · lisa
    "How much power does it give?": "", // 4 · cousin · answer
    "Will that get us there?": "", // 4 · cousin · answer
    "What happens to you if we plug it in?": "", // 4 · cousin · answer
    "What about you? Are you left with nothing?": "", // 4 · cousin · answer
    "Plenty. I don't know where you're going, but you always say it's far.": "", // 4 · cousin · lisa
    "And they're giving it to us for free. How nice of them, huh?": "", // 4 · cousin · kai
    "…I don't like it.": "", // 4 · cousin · juno
    "You're not asking anything?": "", // 4 · cousin · lisa
    "…Okay. Then I'll tell you.": "", // 4 · cousin · lisa
    "You don't ask that one much.": "", // 4 · cousin · lisa
    "Your box takes the time off you, right? Well, it has to go somewhere. It's carrying all of it inside, and that's why it coughs. If you plug it in, it lets go of it there.": "", // 4 · cousin · lisa
    "How much is it carrying?": "", // 4 · cousin · juno
    "One hundred and three years.": "", // 4 · cousin · fourteen
    "In Tuesdays.": "", // 4 · cousin · lisa
    "Thirty-seven thousand six hundred and twenty. Depending on the leap years.": "", // 4 · cousin · fourteen
    "And would they notice?": "", // 4 · cousin · kai
    "At a quarter past seven. Every day.": "", // 4 · cousin · lisa
    "From outside you can't tell. Anybody who comes by next month will see a ship that's been lost for half a year.": "", // 4 · cousin · lisa
    "It's only on the inside.": "", // 4 · cousin · lisa
    "There are nine of them, {J}. I've seen their mugs.": "", // 4 · cousin · kai
    "There are nine. And the ones asleep out there are thousands, and if the box goes out, none of them wakes up.": "", // 4 · cousin · juno
    "I'm not saying it because I like it.": "", // 4 · cousin · juno
    "Okay.": "", // 4 · plugged · lisa
    "She goes to the galley.": "", // 4 · plugged · note
    "The water is running. She is washing the mugs.": "", // 4 · plugged · note
    "The lights were going short and long six times. Now they do not stop.": "", // 4 · plugged · fourteen
    "No. They don't stop now.": "", // 4 · plugged · lisa
    "What have we done?": "", // 4 · plugged · juno
    "Given them time. A hundred and three years, more or less.": "", // 4 · plugged · lisa
    "Why didn't you tell us?": "", // 4 · plugged · kai
    "Other times I did.": "", // 4 · plugged · lisa
    "And you did it just the same. Today I wanted to see if you'd ask.": "", // 4 · plugged · lisa
    "No?": "", // 4 · unplugged · lisa
    "…So what do I do now with the two minutes?": "", // 4 · unplugged · lisa
    "Lisa has written something in her notebook, and she tears out the page.": "", // 4 · goodbye · note
    "I'm leaving it for the other one. She'll need it more. I know it by now.": "", // 4 · goodbye · lisa
    "And that page?": "", // 4 · goodbye · juno
    "It says that I left. I don't want her to find out like that.": "", // 4 · goodbye · lisa
    "She won't remember?": "", // 4 · goodbye · kai
    "Not today. She'll get up, she'll see the notebook says a hundred and seventy-seven, and she'll write down a hundred and seventy-eight.": "", // 4 · goodbye · lisa
    "Maybe that's why she never gets to a hundred and seventy-nine.": "", // 4 · goodbye · lisa
    "Because somebody always leaves?": "", // 4 · goodbye · fourteen
    "Because it's always the one who knows that leaves.": "", // 4 · goodbye · lisa
    "Are you leaving her anything? The other one.": "", // 4 · goodbye · kai
    "I left the mugs washed. All eleven.": "", // 4 · goodbye · lisa
    "That's the one. It isn't bad. It's just missing one.": "", // 4 · before · lisa
    "Is that it? Did it break? Doesn't it repeat anymore?": "", // 4 · over · kai
    "No. Tomorrow it'll be there again. The first thing it tidies up is itself.": "", // 4 · over · lisa
    "Then what was the point?": "", // 4 · over · juno
    "Today isn't going by.": "", // 4 · over · lisa
    "00:00. Nobody breathes. 00:01.": "", // 4 · over · note
    "She looks at her hands. She looks at the table. The two mugs are still there.": "", // 4 · over · note
    "What time is it?": "", // 4 · out · lisa
    "Okay. And after that?": "", // 4 · out · lisa
    "After that, too.": "", // 4 · out · juno
    "What do you mean, too?": "", // 4 · out · lisa
    "There is no day here. There is an hour. It is quite roomy.": "", // 4 · out · fourteen
    "Lisa has taken out a new notebook. She has written \"Day\" and is still holding the pencil up.": "", // 4 · out · note
    "When does a hundred and seventy-nine start?": "", // 4 · out · lisa
    "I leave that one blank. It is very restful.": "", // 4 · out · fourteen
    "Has anybody mentioned the years yet? Because other times I put my foot in it.": "", // 4 · out · lisa
    "They have.": "", // 4 · out · fourteen
    "Phew. Thank goodness.": "", // 4 · out · lisa
    "Hey, that thing about the hundred years, how are you all tak…": "", // 4 · out · lisa
    "{J} looks at her. {K} looks at her.": "", // 4 · out · note
    "…The hundred tears. In the seat covers. I was wondering how you were getting on with them.": "", // 4 · out · lisa
    "Badly.": "", // 4 · out · kai
    "I thought so.": "", // 4 · out · lisa
    "It isn't the first time I've covered this up for you.": "", // 4 · out · lisa
    "Sometimes it goes well.": "", // 4 · out · lisa
    "She stops in front of the log, looks at the gap, looks at all of them, and closes it.": "", // 4 · out · note
    "Okay. So you're the kind that keeps quiet.": "", // 4 · out · lisa
    "The galley is cold. The note is still there: \"There is bread.\"": "", // 4 · table · note
    "What's for dinner?": "", // 4 · table · lisa
    "I don't know. It's been days since…": "", // 4 · table · kai
    "You don't know? *Nobody* knows?": "", // 4 · table · lisa
    "It has not been decided.": "", // 4 · table · fourteen
    "It hasn't been decided!": "", // 4 · table · lisa
    "A door opens in the hall. Hask stays in the doorway.": "", // 4 · table · note
    "How long since you ate something different?": "", // 4 · table · hask
    "A hundred and seventy-eight days.": "", // 4 · table · lisa
    "He looks her up and down. He rolls up his sleeves.": "", // 4 · table · note
    "Sit.": "", // 4 · table · hask
    "The door of a bunk opens.": "", // 4 · table · note
    "Who's that happy? You can hear it from here. It's…": "", // 4 · table · caelis
    "It's all lukewarm.": "", // 4 · table · caelis
    "Sorry. It's just that I'd never seen this hallway before.": "", // 4 · table · lisa
    "Ivo is still in the shuttle, with the helmet on.": "", // 4 · table · note
    "Ten credits if you know what I'm going to do now.": "", // 4 · table · lisa
    "…What are you going to do?": "", // 4 · table · ivo
    "How should I know! How should I know!": "", // 4 · table · lisa
    "He takes the helmet off to see her better.": "", // 4 · table · note
    "There are two mugs on the table, both the same. {K} is telling a story with both hands. Without looking, Lisa moves one of them a hand to the right.": "", // 4 · table · note
    "And {J}, who has never broken a plate in her life, gets up for the salt and knocks over the other one.": "", // 4 · table · note
    "Sorry. I didn't… Sorry.": "", // 4 · table · juno
    "Lisa has crouched down. She is looking at the pieces from very close, without touching them.": "", // 4 · table · note
    "I didn't have that one.": "", // 4 · table · lisa
    "I'll pay for it.": "", // 4 · table · juno
    "Is it still going to be broken tomorrow?": "", // 4 · table · lisa
    "Well… yeah. Sure.": "", // 4 · table · kai
    "And the day after?": "", // 4 · table · lisa
    "Broken mugs stay broken. I have not read anything against it.": "", // 4 · table · fourteen
    "It starts quietly, and she can't stop. She has to sit down on the floor. By the end nobody knows quite what it is.": "", // 4 · table · note
    "Hask puts a plate in front of her, on the floor, and gives her a fork.": "", // 4 · table · note
    "{times}.": "", // 4 · back1 · lisa
    "What's that?": "", // 4 · back1 · kai
    "Nothing. Next time, go right.": "", // 4 · back1 · lisa
    "At least here you die on a Tuesday too.": "", // 4 · back2 · juno
    "I died before breakfast. I do not know whether it counts as a shift.": "", // 4 · back3 · fourteen
    "It buckled me in again!": "", // 4 · backpilot · ivo
    "I already told you this one tomorrow.": "", // 4 · backrift · thread
    "Twenty past seven. Here comes the one that hit you. From above.": "", // 4 · hit · lisa
    "That rock's got your paint on it.": "", // 4 · rock · lisa
    "Not here. Turn around. Trust me, not this way.": "", // 4 · fell · lisa
    "There was a room there?": "", // 4 · room · lisa
    "I've been here half a year, and there was a room?": "", // 4 · room · lisa
    "Well, I've got nothing to tell you today. It feels so strange.": "", // 4 · clean · lisa
    "He follows you at {min} minutes.": "", // 5 · bulb · contact
    "Say it again.": "", // 5 · bulb · juno
    "He follows you at…": "", // 5 · bulb · contact
    "Stop. When I clap, say \"now.\"": "", // 5 · bulb · juno
    "{J} claps, once.": "", // 5 · bulb · note
    "Now.": "", // 5 · bulb · contact
    "There's no delay on this line.": "", // 5 · bulb · juno
    "And is that bad? Maybe it's a good line today.": "", // 5 · bulb · kai
    "In the storm there was thunder. Only once. It was here, and at that very moment you turned your head.": "", // 5 · bulb · juno
    "Well, it was a very loud…": "", // 5 · bulb · kai
    "You're right next to us.": "", // 5 · bulb · juno
    "…That one was free as well.": "", // 5 · bulb · contact
    "How right next to us?": "", // 5 · bulb · kai
    "You have a navigation light burned out. The one on the left.": "", // 5 · bulb · contact
    "Since the dock.": "", // 5 · bulb · contact
    "And why didn't you say anything?": "", // 5 · bulb · kai
    "Because you were going to ask how I knew.": "", // 5 · bulb · contact
    "You have a ship. All this time, you've had a ship. You could have picked us up.": "", // 5 · bulb · juno
    "So why didn't you?": "", // 5 · bulb · juno
    "That one costs.": "", // 5 · bulb · contact
    "How much?": "", // 5 · bulb · kai
    "I do not know. I have never had it for sale.": "", // 5 · bulb · contact
    "And when we hang up? Do you hear us when we hang up?": "", // 5 · bulb · juno
    "I hear you.": "", // 5 · bulb · contact
    "You shout a lot.": "", // 5 · bulb · contact
    "{K} gets up, goes off down the corridor and comes back with a bulb. Nobody says anything while he changes it.": "", // 5 · bulb · note
    "WELCOME. SILENCE, PLEASE.": "", // 5 · archive · archive
    "They're the ones shooting at us!": "", // 5 · archive · kai
    "NOISE MADE BY STAFF DOES NOT COUNT.": "", // 5 · archive · archive
    "Everything that was known at 14:27 is here. In alphabetical order.": "", // 5 · archive · fourteen
    "*Everything* everything?": "", // 5 · archive · juno
    "There is an entire shelf about how to fold a sheet.": "", // 5 · archive · fourteen
    "So how do you fold it?": "", // 5 · archive · kai
    "They do not agree.": "", // 5 · archive · fourteen
    "IDENTIFY YOURSELVES FOR YOUR CARD.": "", // 5 · cards · archive
    "Marrow. {K} Marrow.": "", // 5 · cards · kai
    "ALREADY EXISTS. LOAN OVERDUE.": "", // 5 · cards · archive
    "Overdue on what?": "", // 5 · cards · kai
    "\"HOW TO DRAW BOATS.\" ILLUSTRATED. AGES SIX TO NINE.": "", // 5 · cards · archive
    "You never gave it back?": "", // 5 · cards · juno
    "It was missing a page.": "", // 5 · cards · kai
    "ONE CREDIT FOR EACH DAY LATE.": "", // 5 · cards · archive
    "Twenty years, and then a hundred and three. Forty-four thousand nine hundred and twenty-five.": "", // 5 · cards · fourteen
    "UNTIL THEN YOU MAY NOT TAKE OUT ANOTHER.": "", // 5 · cards · archive
    "He took it out for me. They wouldn't lend him any more. He had three he hadn't given back.": "", // 5 · cards · kai
    "{J} has stopped laughing.": "", // 5 · cards · note
    "MARROW, {J}. ALREADY EXISTS. NO LOANS. THREE COMPLAINTS.": "", // 5 · cards · archive
    "Three?": "", // 5 · cards · kai
    "There were typos.": "", // 5 · cards · juno
    "And me?": "", // 5 · cards · fourteen
    "RESCUE UNIT. SEE \"OFFICE SUPPLIES.\"": "", // 5 · cards · archive
    "Fourteen says nothing. He looks toward the shelf with the O.": "", // 5 · cards · note
    "Open a card for him.": "", // 5 · cards · kai
    "NAME?": "", // 5 · cards · archive
    "THAT IS A NUMBER.": "", // 5 · cards · archive
    "OPEN.": "", // 5 · cards · archive
    "A little card comes out. Fourteen takes it with both hands.": "", // 5 · cards · note
    "There are two asleep, at the same table. One has her finger on a line, so as not to lose her place. The other one has taken her lamp apart.": "", // 5 · foundA · fourteen
    "…and therefore it cannot have been in the spring.": "", // 5 · awakeA · vashti
    "She looks up.": "", // 5 · awakeA · note
    "Who has turned off my lamp?": "", // 5 · awakeA · vashti
    "Nobody touch it. I'm using it.": "", // 5 · awakeA · setsu
    "I was using it.": "", // 5 · awakeA · vashti
    "You'd been on the same page for four years.": "", // 5 · awakeA · setsu
    "It's a difficult page.": "", // 5 · awakeA · vashti
    "Four *years*?": "", // 5 · awakeA · kai
    "I got here in a hundred and one. She was already here. She didn't ask questions. Good company.": "", // 5 · awakeA · setsu
    "I wake up, and I already have a review.": "", // 5 · awakeA · vashti
    "Pilot. The one who checks things. Unit. Who put those staples in you?": "", // 5 · awakeA · setsu
    "I do not know.": "", // 5 · awakeA · fourteen
    "It's badly done.": "", // 5 · awakeA · setsu
    "She looks at them again.": "", // 5 · awakeA · note
    "Very carefully. But badly.": "", // 5 · awakeA · setsu
    "She stops in front of the box.": "", // 5 · awakeA · note
    "Nobody touch it.": "", // 5 · awakeA · setsu
    "Nobody's touching it.": "", // 5 · awakeA · kai
    "Good. Me neither.": "", // 5 · awakeA · setsu
    "…I touched it.": "", // 5 · awakeA · setsu
    "Linden sees the badge on Setsu's coat. She picks up her lantern and goes somewhere else. Setsu goes on looking at the floor where she was.": "", // 5 · awakeA · note
    "Bram what else?": "", // 5 · awakeA · vashti
    "Bram.": "", // 5 · awakeA · bram
    "It's just that I have a feeling I've read it.": "", // 5 · awakeA · vashti
    "It's a very common name, ma'am.": "", // 5 · awakeA · bram
    "And in your time, how do you call somebody?": "", // 5 · seat · kai
    "You don't. You go to the temple. There are two hundred of them, in the whole galaxy. One line in each temple. You queue.": "", // 5 · seat · setsu
    "Long?": "", // 5 · seat · kai
    "Three days. You pay by the word. A month's wages a word.": "", // 5 · seat · setsu
    "A *word*?": "", // 5 · seat · juno
    "People take words out. First the small ones. Then the name, because they already know who it is.": "", // 5 · seat · setsu
    "The most sent message of the century is \"fine.\" It's published. The second one is \"fine?\"": "", // 5 · seat · vashti
    "There's a bench in the hall. People used to sleep on it, so as not to lose their place, and it looked bad. They ordered a new one from me.": "", // 5 · seat · setsu
    "You made it?": "", // 5 · seat · kai
    "Eleven degrees. Forward. You don't fall off. But you don't fall asleep.": "", // 5 · seat · setsu
    "Why eleven?": "", // 5 · seat · juno
    "Because at ten the old women fell asleep.": "", // 5 · seat · setsu
    "And how do you know that?": "", // 5 · seat · kai
    "At ten *I* fell asleep. I tried it for three nights.": "", // 5 · seat · setsu
    "She looks at her hands. They are covered in cuts.": "", // 5 · seat · note
    "It won a prize.": "", // 5 · seat · setsu
    "Everything that was written down about that minute is here. Some stations say that the network burned. Others, that it was turned off in order, the way one closes a shop. For thirty years I have been saying that it is cycles.": "", // 5 · record · vashti
    "Cycles of what?": "", // 5 · record · kai
    "Of everything. It happens every few thousand years, like the tides, and it is nobody's fault.": "", // 5 · record · vashti
    "How convenient.": "", // 5 · record · setsu
    "It is rigorous.": "", // 5 · record · vashti
    "It can be both.": "", // 5 · record · setsu
    "How is it written?": "", // 5 · record · contact
    "Can't you see it? You're right next to us.": "", // 5 · record · kai
    "I see that there is light. What light?": "", // 5 · record · contact
    "Amber.": "", // 5 · record · juno
    "Except the last line. The last one's red.": "", // 5 · record · juno
    "Amber is what the machines do by themselves. Red is what somebody signs by hand.": "", // 5 · record · vashti
    "In my copy it is all the same.": "", // 5 · record · contact
    "You have a copy?": "", // 5 · record · juno
    "I have had it for years. It is all the same.": "", // 5 · record · contact
    "Vashti has put on her glasses. She is following the line with her finger.": "", // 5 · record · note
    "\"Fourteen twenty-six. Order for general shutdown. Authorized by…\"": "", // 5 · record · vashti
    "It doesn't match any post. It isn't anybody from the Network, or from Emergencies, or anybody with an office. It says \"the captain.\"": "", // 5 · record · vashti
    "What captain?": "", // 5 · record · kai
    "There are forty thousand. Underneath there is a signature.": "", // 5 · record · vashti
    "Whose?": "", // 5 · record · juno
    "Vashti moves closer. She looks at the line. She looks at the two of them. She closes the book.": "", // 5 · record · note
    "Illegible.": "", // 5 · record · vashti
    "Illegible according to whom?": "", // 5 · record · setsu
    "According to me. Source: myself.": "", // 5 · record · vashti
    "The others have gone out. Fourteen is beside you, because he forgot to leave. In red, very small:": "", // 5 · under · note
    "There is a boat drawn inside the box.": "", // 5 · under · note
    "Marrow, with two Rs. The second one gone over again, so that it is quite clear that there are two.": "", // 5 · under · note
    "There is no signature. Only two words, in very square handwriting.": "", // 5 · under · note
    "That handwriting is mine.": "", // 5 · under · fourteen
    "SEE ALSO: THRESHOLD STATION. DOCK NINE. CARGO FORM. 14:02.": "", // 5 · under · archive
    "It slipped in with theirs.": "", // 5 · under · kai
    "Our piece of paper. It'd be on top of the desk. Everything went off at once, and when they tidied up it got mixed in with the rest.": "", // 5 · under · kai
    "It got misfiled.": "", // 5 · under · kai
    "…Of course. That happens.": "", // 5 · under · juno
    "I do not misfile.": "", // 5 · under · fourteen
    "Today you do, Fourteen.": "", // 5 · under · kai
    "Somebody is going to ask whose signature it is. What do I say?": "", // 5 · under · fourteen
    "That it's {K}'s. I didn't put anything.": "", // 5 · under · answer
    "That it's {J}'s. I didn't put anything.": "", // 5 · under · answer
    "That I signed, because all my brother wanted was to blow the horn.": "", // 5 · under · answer
    "That I signed, because my sister was going to take an hour to read it.": "", // 5 · under · answer
    "That my brother laughed, and that's why nobody put a name.": "", // 5 · under · answer
    "That my sister said that was nobody. Well, look.": "", // 5 · under · answer
    "Say it's ours.": "", // 5 · under · answer
    "Say it belongs to both of us.": "", // 5 · under · answer
    "Both of you? It does not fit.": "", // 5 · under · fourteen
    "Then I will say that I am looking for it.": "", // 5 · under · fourteen
    "It is not a lie. I do not like it.": "", // 5 · under · fourteen
    "On shelf nine are the navigation charts. In the first year four thousand ships were lost looking for routes that are *there*. On shelf nine.": "", // 5 · index · vashti
    "Those charts will save thousands. I know it. I buried the ones who didn't have them. They took notes on everything.": "", // 5 · index · vashti
    "Burn it.": "", // 5 · index · contact
    "That one I cannot sell you.": "", // 5 · index · contact
    "What else is in that index?": "", // 5 · index · setsu
    "Everything. Every place where somebody lives.": "", // 5 · index · vashti
    "There are forty-one that asked not to be in it.": "", // 5 · index · vashti
    "Well, then they won't be.": "", // 5 · index · kai
    "They're on a separate list. The one of those who don't want to be on the list.": "", // 5 · index · vashti
    "…It gives the address.": "", // 5 · index · vashti
    "Those people asked to be left in peace. It was the only thing they asked for.": "", // 5 · index · kai
    "Four thousand ships, {K}. At six people a ship. And that's just the *first* year.": "", // 5 · index · juno
    "SILENCE, PL… SILENCE, PL…": "", // 5 · burned · archive
    "I saved the A.": "", // 5 · burned · vashti
    "All of it?": "", // 5 · burned · kai
    "Up to \"abacus.\"": "", // 5 · burned · vashti
    "How much does that one cost?": "", // 5 · burned · kai
    "I do not know. I had never said it.": "", // 5 · burned · contact
    "Thank you. You won't regret it.": "", // 5 · whole · vashti
    "Understood.": "", // 5 · whole · contact
    "Something large has turned on. It is what winds the clocks here.": "", // 5 · beforeA · fourteen
    "It has been running since before there were hours. Please don't touch it. It's heritage.": "", // 5 · beforeA · vashti
    "Nobody's going to…": "", // 5 · beforeA · setsu
    "Touch it.": "", // 5 · beforeA · setsu
    "IT IS FOURTEEN TWENTY-SEVEN. THE LIBRARY IS ABOUT TO CLOSE.": "", // 5 · afterA · archive
    "Close until when?": "", // 5 · afterA · kai
    "SILENCE, PLEASE.": "", // 5 · afterA · archive
    "It says to close it.": "", // 5 · gate · kai
    "Then close it.": "", // 5 · gate · juno
    "There are some marks on the door.": "", // 5 · gate · fourteen
    "What of?": "", // 5 · gate · juno
    "Knuckles.": "", // 5 · gate · fourteen
    "On the outside.": "", // 5 · gate · fourteen
    "You come in late and you come in crooked. Close.": "", // 5 · gate · sorrel
    "It's closed already, ma'am.": "", // 5 · gate · kai
    "Close it properly. Noise gets in.": "", // 5 · gate · sorrel
    "What noise?": "", // 5 · gate · kai
    "There are two capsules. The first one has told me it is sorry. I have not opened it yet.": "", // 5 · foundB · fourteen
    "For the foot.": "", // 5 · awakeB · eventide
    "Ow!": "", // 5 · awakeB · kai
    "How did you know?": "", // 5 · awakeB · juno
    "I didn't. It was the most likely one.": "", // 5 · awakeB · eventide
    "It's nearly always the foot.": "", // 5 · awakeB · eventide
    "On what day?": "", // 5 · awakeB · imani
    "What you're telling me is that I'm late.": "", // 5 · awakeB · imani
    "Where for?": "", // 5 · awakeB · juno
    "A place that I can't mention, to deliver a piece of paper that says that they are protected.": "", // 5 · awakeB · imani
    "And does that work?": "", // 5 · awakeB · kai
    "It's a wonderful piece of paper. It's in triplicate: one copy for them, another for us, and another for whoever is going to hurt them.": "", // 5 · awakeB · imani
    "She looks at the folder.": "", // 5 · awakeB · note
    "The third one has to be delivered by hand. You need an appointment for that.": "", // 5 · awakeB · imani
    "Eventide sits down in the galley, through the table. He tells the table he is sorry.": "", // 5 · awakeB · note
    "I haven't asked you anything yet.": "", // 5 · awakeB · kai
    "Whether I want coffee.": "", // 5 · awakeB · eventide
    "…Do you want coffee?": "", // 5 · awakeB · kai
    "Delighted. Odile.": "", // 5 · awakeB · odile
    "I know. You and I have a fight next month.": "", // 5 · awakeB · eventide
    "House Joric, at your service.": "", // 5 · awakeB · bram
    "We've already met, in a way. I write asking for help, and you people answer.": "", // 5 · awakeB · imani
    "And how do we answer?": "", // 5 · awakeB · bram
    "In very clear handwriting.": "", // 5 · awakeB · imani
    "He sees Imani, and stops. Imani has seen him. One second. Then she looks down at the floor.": "", // 5 · form · note
    "Do you two know each other?": "", // 5 · form · kai
    "I can't answer that.": "", // 5 · form · imani
    "Is that a yes?": "", // 5 · form · kai
    "That's an \"I can't answer that.\"": "", // 5 · form · imani
    "Who's stopping you?": "", // 5 · form · juno
    "Me. There's a form. You sign it before you know what it is that you won't be able to say.": "", // 5 · form · imani
    "I do not have that one.": "", // 5 · form · fourteen
    "Of course you don't. I can't tell you it exists.": "", // 5 · form · imani
    "…He follows you at {min} minutes.": "", // 5 · form · contact
    "You sow five where one fits.": "", // 5 · five · sorrel
    "What about the other four?": "", // 5 · five · kai
    "You pull them up.": "", // 5 · five · sorrel
    "Which ones?": "", // 5 · five · kai
    "Whichever four it takes for one to be left.": "", // 5 · five · sorrel
    "That's not an answer.": "", // 5 · five · kai
    "With all five, there is earth for three weeks. With one, there is a tree. A tree gives shade to a thousand. You always ask about the four. Nobody asks about the thousand.": "", // 5 · five · sorrel
    "And if more earth is brought?": "", // 5 · five · fourteen
    "…It does not get there in time.": "", // 5 · five · sorrel
    "There's something following us. Do you know what it is?": "", // 5 · five · juno
    "How many times a day do you people talk?": "", // 5 · five · sorrel
    "On the network? Forty billion calls.": "", // 5 · five · juno
    "And what do you say?": "", // 5 · five · sorrel
    "Well… to get bread. That you'll be late. How are you doing.": "", // 5 · five · kai
    "From near, it is a woman asking for bread. From far, it is a scream. The one who hears it does not tell them apart. It is hungry, and it comes.": "", // 5 · five · sorrel
    "Before you there are others. They talk the same way. They sing, as well. It comes, and they close the door from the inside. They all go quiet at once. It goes by.": "", // 5 · five · sorrel
    "All of them? Was there time for everybody to get in?": "", // 5 · five · kai
    "The ones inside go on.": "", // 5 · five · sorrel
    "And the ones outside?": "", // 5 · five · kai
    "They stay outside.": "", // 5 · five · sorrel
    "How long ago was that?": "", // 5 · five · juno
    "They are still knocking.": "", // 5 · five · sorrel
    "The network. It didn't break. They closed it.": "", // 5 · five · juno
    "Somebody closes. They do well.": "", // 5 · five · sorrel
    "Who?": "", // 5 · five · kai
    "The name does not matter to me. They have cold hands tonight. That I know.": "", // 5 · five · sorrel
    "Good afternoon. Do you mind if I look? It's been a long time since I saw a garden of ours.": "", // 5 · five · linden
    "Those seeds are not from here.": "", // 5 · five · sorrel
    "My teacher gave them to me. And hers gave them to her. The first one, they say, picked them off a fence. On the outside.": "", // 5 · five · linden
    "Sorrel says nothing. One of the two buds trembles. It does not open.": "", // 5 · five · note
    "Are you all right?": "", // 5 · five · linden
    "Close it on your way out.": "", // 5 · five · sorrel
    "You reach a door. Not yet. When you do, close it. Promise me, and I open the way there.": "", // 5 · promise · sorrel
    "Close it with who inside?": "", // 5 · promise · kai
    "With whoever is there.": "", // 5 · promise · sorrel
    "Don't promise anything about a door we haven't seen.": "", // 5 · promise · kai
    "She's the only one who's seen this happen. Maybe we should listen to her.": "", // 5 · promise · juno
    "I promise.": "", // 5 · promise · answer
    "Okay. We'll close it.": "", // 5 · promise · answer
    "I'm not closing the door on anybody.": "", // 5 · promise · answer
    "Ma'am, me and doors, I open them.": "", // 5 · promise · answer
    "Then you stay outside.": "", // 5 · promise · sorrel
    "The noise is learning.": "", // 5 · promise · sorrel
    "Look at that. She's given us a plant. On the left wing.": "", // 5 · twig · kai
    "It is facing inward.": "", // 5 · twig · fourteen
    "The four.": "", // 5 · beforeB · sorrel
    "What four?": "", // 5 · beforeB · kai
    "The ones you pull up.": "", // 5 · beforeB · kai
    "They are thrown there. Not all of them die.": "", // 5 · beforeB · sorrel
    "It comes up again.": "", // 5 · afterB · sorrel
    "Well, of course it does. It only wanted a place.": "", // 5 · afterB · kai
    "What she said is that she's sorry.": "", // 5 · afterB · imani
    "She didn't say that.": "", // 5 · afterB · kai
    "That's why she hung up.": "", // 5 · afterB · imani
    "So when do you sleep?": "", // 5 · waiting · juno
    "When you sleep. In pieces.": "", // 5 · waiting · contact
    "And what do you have for dinner?": "", // 5 · waiting · kai
    "What the cook sends me. I send him the invoice. He does not understand it and he sends me more.": "", // 5 · waiting · contact
    "I eat alone.": "", // 5 · waiting · contact
    "Is anybody waiting for you?": "", // 5 · waiting · juno
    "That one is expensive.": "", // 5 · waiting · contact
    "His ears have dropped. Not back, the way they go when he is afraid. They have folded down, slowly, first one and then the other, without his doing anything.": "", // 5 · waiting · note
    "{K} opens his mouth to say something funny. He stays with it open. He closes it.": "", // 5 · waiting · note
    "Costumes don't do that.": "", // 5 · waiting · juno
    "They don't.": "", // 5 · waiting · kai
    "Do I write it down?": "", // 5 · waiting · fourteen
    "He is still there, with his head down. He owes you a question, and he knows which one it is.": "", // 5 · waiting · note
    "What are you?": "", // 5 · waiting · answer
    "Who are you? Really.": "", // 5 · waiting · answer
    "I have a question about you. I've decided not to ask it.": "", // 5 · waiting · answer
    "Hey. That costume really suits you.": "", // 5 · waiting · answer
    "Imani gets up from the table and leaves the galley before he answers.": "", // 5 · waiting · note
    "My name is Kel. It is not a costume.": "", // 5 · waiting · contact
    "…I know.": "", // 5 · waiting · kai
    "We are not in your calendar. There are a hundred years to go before we are found.": "", // 5 · waiting · contact
    "And if somebody finds you sooner?": "", // 5 · waiting · juno
    "They make a list.": "", // 5 · waiting · contact
    "He straightens up. He fixes the clasp of his cloak. The ears go back to their place, and it shows what it costs.": "", // 5 · waiting · note
    "With this we are even. You owe me nothing, and I owe you nothing.": "", // 5 · waiting · contact
    "I do not know how that is written down.": "", // 5 · waiting · contact
    "Then don't write it down.": "", // 5 · waiting · me
    "Then I owe you one.": "", // 5 · waiting · contact
    "Keep it.": "", // 5 · waiting · me
    "He had already said so.": "", // 5 · waiting · note
    "Step one, we turn off the engines. Step two, nobody talks.": "", // 5 · plan · juno
    "Step three?": "", // 5 · plan · kai
    "You just ruined step two.": "", // 5 · plan · juno
    "I put the odds at one in nine.": "", // 5 · plan · odile
    "First, eat. Then, odds.": "", // 5 · plan · hask
    "Ten credits says the one who talks is {K}.": "", // 5 · plan · ivo
    "It went very well. Congratulations, everyone.": "", // 5 · plan · thread
    "Except for the kettle.": "", // 5 · plan · thread
    "What kettle?": "", // 5 · plan · bram
    "I have a question about step one.": "", // 5 · plan · fourteen
    "What did you do?": "", // 5 · plan · juno
    "It is more about step zero.": "", // 5 · plan · fourteen
    "It was for afterward. I thought that you would like some.": "", // 5 · kettle · fourteen
    "…Okay. That was a good one.": "", // 5 · above · kai
    "*{K}!*": "", // 5 · above · juno
    "Good evening. I'll go up to fourteen thousand.": "", // 5 · mixA · corvane
    "Everybody looks at the radio. The radio in Odile's bunk.": "", // 5 · mixA · note
    "Fourteen thousand *what*?": "", // 5 · mixA · juno
    "For the box. The ad said \"precursor, good condition, purrs.\" If it's still available, I'd like to see it up close.": "", // 5 · mixA · corvane
    "What ad?": "", // 5 · mixA · kai
    "I was going to tell you as soon as there was a serious offer.": "", // 5 · mixA · odile
    "And is fourteen thousand serious?": "", // 5 · mixA · kai
    "It's an insult.": "", // 5 · mixA · odile
    "No. That isn't it.": "", // 5 · mixA · odile
    "To leave my House there is a fee. They set it. I've been saving all my life, and every year they raise it.": "", // 5 · mixA · odile
    "You told Corvane where we are.": "", // 5 · mixA · juno
    "I told him what we have.": "", // 5 · mixA · odile
    "It's the same thing.": "", // 5 · mixA · juno
    "Odile picks up the radio.": "", // 5 · mixA · note
    "The item has been withdrawn.": "", // 5 · mixA · odile
    "What a pity. Was there another offer?": "", // 5 · mixA · corvane
    "It's that it wasn't mine.": "", // 5 · mixA · odile
    "Every door on the ship has closed at the same time.": "", // 5 · mixB · note
    "Nobody leaves until I know who turned it off.": "", // 5 · mixB · caelis
    "Caelis, now?": "", // 5 · mixB · kai
    "*Now*, with all of us quiet, one can hear very well.": "", // 5 · mixB · caelis
    "When you came out of that room, something stopped in you. In both of you. At the same time.": "", // 5 · mixB · caelis
    "When you came out of that garden, something stopped in you. In both of you. At the same time.": "", // 5 · mixB · caelis
    "Was it you?": "", // 5 · mixB · caelis
    "That's true.": "", // 5 · mixB · caelis
    "You think it wasn't.": "", // 5 · mixB · caelis
    "Isn't that the same thing?": "", // 5 · mixB · juno
    "There are some very polite little knocks on the other side.": "", // 5 · mixB · note
    "Caelis laughs without meaning to, and opens them.": "", // 5 · mixB · note
    "Sorry. It's just that it had to be somebody. And if it was nobody, I don't know what to do with this.": "", // 5 · mixB · caelis
    "That one's mine.": "", // 5 · line · juno
    "…No. Not anymore.": "", // 5 · line · juno
    "{K} is at the door, with a glass of water in his hand.": "", // 5 · line · note
    "{J}. No. {J}. *No.*": "", // 5 · line · kai
    "Just no.": "", // 5 · line · kai
    "Me? Yeah. Right here, snoring.": "", // 5 · line · kai
    "…Right, right. I can imagine.": "", // 5 · line · kai
    "It looks until the very last second. It goes dark.": "", // 5 · line · note
    "Minutes of the previous session. \"Mr. Marrow maintains that a sheet is folded in four. Ms. Marrow maintains that it is in three. Mr. Fourteen contributes a shelf.\"": "", // 5 · tableA · vashti
    "Did you write it all down?": "", // 5 · tableA · kai
    "Everything that has been said.": "", // 5 · tableA · vashti
    "Setsu is taking the faucet apart. Nobody asked her to.": "", // 5 · tableA · note
    "Somebody has spilled a little salt. {K}, while he talks about something else, draws a tiny boat in it with his finger. He does it without looking.": "", // 5 · tableA · note
    "{J}, while she talks about something else, goes over an R again on the shopping list, so that it is quite clear.": "", // 5 · tableA · note
    "Fourteen has left his new card on the table, with his name in very square handwriting.": "", // 5 · tableA · note
    "Vashti is looking at it. She closes the book very slowly.": "", // 5 · tableA · note
    "Is something wrong?": "", // 5 · tableA · kai
    "I have to check a source.": "", // 5 · tableA · vashti
    "The hearing is open. Subject: the last dessert. Who wants to speak first?": "", // 5 · tableB · imani
    "I do not eat dessert.": "", // 5 · tableB · fourteen
    "Then you're the perfect witness.": "", // 5 · tableB · imani
    "You what?": "", // 5 · tableB · imani
    "I ate it.": "", // 5 · tableB · hask
    "Eventide passes {J} the salt. {J} hasn't asked for it yet.": "", // 5 · tableB · note
    "Eventide. Do we get home?": "", // 5 · tableB · kai
    "Is that a no?": "", // 5 · tableB · kai
    "That's a \"your soup is getting cold.\"": "", // 5 · tableB · eventide
    "Later there is light through the crack of the door. Imani is writing. At the top of the page it says \"{K} Marrow,\" and underneath there is a list.": "", // 5 · tableB · note
    "ECLIPSE TEMPLE. TWO ASLEEP. ONE OF THEM IS HIS EXCELLENCY.": "", // 5 · ahead · beacon
    "There is a capsule. At the bottom of the reef.": "", // 5 · ahead · contact
    "There's no beacon.": "", // 5 · ahead · juno
    "It does not have one.": "", // 5 · ahead · contact
    "So how do you know it's there?": "", // 5 · ahead · kai
    "I offer you a deal. You bring it, and you do not open it. I pay.": "", // 5 · ahead · contact
    "Whatever you say.": "", // 5 · ahead · contact
    "I am asking you a favor. Bring it. And do not open it.": "", // 5 · ahead · contact
    "What's inside?": "", // 5 · ahead · juno
    "That is what I am asking you. Not to know.": "", // 5 · ahead · contact
    "He's the one who asked. Come on, how many times has he asked us for anything?": "", // 5 · ahead · kai
    "There are two people in the temple. In that capsule we don't know what there is.": "", // 5 · ahead · juno
    "We died. Source: everyone present.": "", // 5 · backvashti · vashti
    "Cause: the pilot. Solution: the pilot. Again.": "", // 5 · backsetsu · setsu
    "Sorry. I saw that one. I didn't know which of the four it was.": "", // 5 · backeventide · eventide
    "How did that make you feel?": "", // 5 · backimani · imani
    "Dead!": "", // 5 · backimani · kai
    "Thank you for sharing that.": "", // 5 · backimani · imani
    "14:27. I still have a card.": "", // 5 · backcard · fourteen
    "Next to the airlock there is a clean cup, upside down, with a folded piece of paper inside.": "", // 6 · coffee · note
    "What's this?": "", // 6 · coffee · juno
    "I left him a coffee outside last night. Since he's right next to us…": "", // 6 · coffee · kai
    "You left him a coffee *in space*?": "", // 6 · coffee · juno
    "With a lid.": "", // 6 · coffee · kai
    "{J} unfolds the paper.": "", // 6 · coffee · note
    "\"Not applicable.\"": "", // 6 · coffee · juno
    "The cup is not empty. It has come back full, cold and with the lid on.": "", // 6 · coffee · note
    "He takes it out again, just as full. He leaves it a little closer.": "", // 6 · coffee · note
    "\"One coffee. Received, 14:27. Returning cup. I owe you a coffee.\"": "", // 6 · coffee · juno
    "See? He liked it.": "", // 6 · coffee · kai
    "It's an invoice backwards.": "", // 6 · coffee · juno
    "{K} picks up a pencil. Under \"one coffee\" he writes *and another*, fills the cup and takes it outside.": "", // 6 · coffee · note
    "WELCOME. WHOM DO I HAVE THE PLEASURE OF ANNOUNCING?": "", // 6 · cloak · chamberlain
    "{K}.": "", // 6 · cloak · kai
    "OF?": "", // 6 · cloak · chamberlain
    "Of… nothing. {K}.": "", // 6 · cloak · kai
    "{K} OF NOTHING. WOULD YOU BE SO KIND AS TO LEAVE YOUR COATS.": "", // 6 · cloak · chamberlain
    "By the entrance there is a wall of bronze hooks. A lot of them, in very straight rows, each one with its number.": "", // 6 · cloak · note
    "Two hundred and fourteen.": "", // 6 · cloak · juno
    "Why are they so low?": "", // 6 · cloak · kai
    "He bends down to hang up his jacket. The hook is at the height of his waist.": "", // 6 · cloak · note
    "They must have had very short guests.": "", // 6 · cloak · kai
    "They were all hung up on the same day. Nobody has collected.": "", // 6 · cloak · fourteen
    "There is a scarf left on seventy-one. It is very short. {K} touches it, and leaves it the way it was.": "", // 6 · cloak · note
    "Well, his neck must have got cold.": "", // 6 · cloak · kai
    "There are two, side by side. One is fine.": "", // 6 · foundA · fourteen
    "And the other one?": "", // 6 · foundA · juno
    "The other one has been giving power to the one that is fine.": "", // 6 · foundA · fourteen
    "Who has the honor of waking me?": "", // 6 · awakeA · leandro
    "OF NOTHING.": "", // 6 · awakeA · chamberlain
    "That jacket. Is it from *before*?": "", // 6 · awakeA · leandro
    "Before what?": "", // 6 · awakeA · kai
    "Before! When people talked! I have read everything that was ever written about you. The dinners. The night trains. How you telephoned to say that you were not going to be late.": "", // 6 · awakeA · leandro
    "You are missing a button.": "", // 6 · awakeA · leandro
    "Yeah, it's just that…": "", // 6 · awakeA · kai
    "Say no more. It was worn that way.": "", // 6 · awakeA · leandro
    "Fourteen is looking at the other capsule. The light is flickering.": "", // 6 · awakeA · note
    "Who's that?": "", // 6 · awakeA · juno
    "It says \"Guard. House Volkov.\" And underneath, \"Deposit. One hundred and twelve.\"": "", // 6 · awakeA · fourteen
    "Leandro stops smiling. He looks at the wall of hooks. He looks at the capsule.": "", // 6 · awakeA · note
    "The court is beautiful.": "", // 6 · awakeA · leandro
    "Huh?": "", // 6 · awakeA · kai
    "The court is beautiful. The court is very beautiful.": "", // 6 · awakeA · leandro
    "He is going out. He needs a source that does not run dry. We have one.": "", // 6 · deposit · fourteen
    "{BEST}. If I take it out, I cannot put it back. The capsule keeps it.": "", // 6 · deposit · fourteen
    "And how long does he have?": "", // 6 · deposit · kai
    "As long as it takes you to decide. I did not want to say it like that. It is just that it is like that.": "", // 6 · deposit · fourteen
    "He's right there. I can see him breathing.": "", // 6 · deposit · kai
    "That thing has saved five people, and it would save the next ones. Somebody has to say it. I don't like it always being me.": "", // 6 · deposit · juno
    "Leandro says nothing. He opens his mouth twice.": "", // 6 · deposit · note
    "The piece leaves your ship, and the second capsule opens. A black wolf, with a scar from one side to the other and an armor that has seen things.": "", // 6 · paid · note
    "Permission to get up.": "", // 6 · paid · varga
    "Permission from who?": "", // 6 · paid · juno
    "From whoever is in command.": "", // 6 · paid · varga
    "Varga looks at one. Looks at the other. Stays sitting.": "", // 6 · paid · note
    "We have been like this from the beginning. You can get up while they discuss it.": "", // 6 · paid · fourteen
    "The light goes out. It makes no noise.": "", // 6 · kept · note
    "…I should have asked you to.": "", // 6 · kept · leandro
    "Asked us to what?": "", // 6 · kept · kai
    "To do it. I said nothing. I have been standing here, very well dressed.": "", // 6 · kept · leandro
    "What does that say?": "", // 6 · lamp · kai
    "IT ANNOUNCES THAT SOMEBODY IS HOME. ONCE AN HOUR.": "", // 6 · lamp · chamberlain
    "SINCE 14:27. NINE HUNDRED AND TWO THOUSAND EIGHT HUNDRED TIMES.": "", // 6 · lamp · chamberlain
    "And has anybody come?": "", // 6 · lamp · kai
    "THREE. ONE HAD THE WRONG ADDRESS.": "", // 6 · lamp · chamberlain
    "And every hour it tells that thing that follows us where there are people.": "", // 6 · lamp · juno
    "I MAKE NO DISTINCTION BETWEEN VISITORS, MISS. IT WOULD NOT BE PROPER.": "", // 6 · lamp · chamberlain
    "Three. {J}, *three* came. And one of them wasn't even coming here.": "", // 6 · lamp · kai
    "Nine hundred thousand times, shouting into the dark that somebody's home. Would you do it? With that out there?": "", // 6 · lamp · juno
    "DO I SAY THEN THAT THERE IS NOBODY?": "", // 6 · beamoff · chamberlain
    "Don't say anything.": "", // 6 · beamoff · juno
    "…I DO NOT KNOW THAT I WILL KNOW HOW.": "", // 6 · beamoff · chamberlain
    "SOMEBODY IS HOME.": "", // 6 · beamon · chamberlain
    "That's right, sir. Go get 'em.": "", // 6 · beamon · kai
    "HIS EXCELLENCY WILL RECEIVE YOU NOW.": "", // 6 · beforeA · chamberlain
    "What excellency?": "", // 6 · beforeA · kai
    "It is from the *good period*! I did not remember it having hands.": "", // 6 · beforeA · leandro
    "WHOM DO I ANNOUNCE AS LEAVING?": "", // 6 · afterA · chamberlain
    "Nobody.": "", // 6 · afterA · kai
    "NOBODY IS LEAVING.": "", // 6 · afterA · chamberlain
    "IT HAS BEEN A PLEASURE HAVING YOU.": "", // 6 · afterA · chamberlain
    "Leandro has dressed for dinner, and one of his epaulettes has come loose. He is sewing it on himself, with his head very low.": "", // 6 · deposited · note
    "Varga is standing behind the chair.": "", // 6 · deposited · note
    "Permission to eat.": "", // 6 · deposited · varga
    "Nobody gives permission here. Sit down.": "", // 6 · deposited · hask
    "It has my name on it.": "", // 6 · deposited · varga
    "It's got fur on it too. That's how you know it's yours.": "", // 6 · deposited · kai
    "I have set a plate for you. I have written your name on it. I did not know if it was with a V or with a W.": "", // 6 · deposited · fourteen
    "I had never seen it written.": "", // 6 · deposited · varga
    "No sitting down yet. Varga is looking at the crest that Leandro wears on his chest.": "", // 6 · deposited · note
    "House Solari.": "", // 6 · deposited · varga
    "At your service.": "", // 6 · deposited · leandro
    "I'm looking for a name. There was a war, and a treaty. Eleven years of war. The treaty was signed in one afternoon.": "", // 6 · deposited · varga
    "Leandro cuts the thread with his teeth. He puts down the jacket. He stands up and holds himself very straight, which is how he does everything.": "", // 6 · deposited · note
    "Forty thousand were dying a month. In eleven years that is five million and something. Of both sides; they were counted together, so that it would come out a round number.": "", // 6 · deposited · leandro
    "And one afternoon they brought us a paper that stopped it *that very night*. It had ninety articles. All ninety were beautiful.": "", // 6 · deposited · leandro
    "The name.": "", // 6 · deposited · varga
    "Article forty had some small print. \"Each pack shall hand over one cub, on deposit.\"": "", // 6 · deposited · leandro
    "Nobody chews.": "", // 6 · deposited · note
    "On deposit? Like a coat?": "", // 6 · deposited · kai
    "That is what I asked. I asked until when. They told me that would go in the regulations.": "", // 6 · deposited · leandro
    "And the regulations?": "", // 6 · deposited · juno
    "They were never written.": "", // 6 · deposited · leandro
    "There were two hundred and fourteen packs. Two hundred and fourteen, against five million. Do the sum. It comes out. I have done it every night, and it always comes out.": "", // 6 · deposited · leandro
    "I read it. That is what I want on the record. Nobody hid it from me. I read it twice.": "", // 6 · deposited · leandro
    "And then I asked where I had to sign.": "", // 6 · deposited · leandro
    "Varga looks at him. Reaches in through the neck of the armor, takes out a little bronze tag with a number on it, and leaves it on the table.": "", // 6 · deposited · note
    "I thought it was the number of my unit.": "", // 6 · deposited · varga
    "Permission to…": "", // 6 · deposited · varga
    "It doesn't get finished. Varga looks at the chair, and sits down without asking. Beside Leandro, because it is the one that was free.": "", // 6 · deposited · note
    "Pass me the salt.": "", // 6 · deposited · varga
    "…Yes. Yes, of course.": "", // 6 · deposited · leandro
    "Before you jump, he asks for the line to the temple to be opened.": "", // 6 · deposited · note
    "Is anybody there?": "", // 6 · deposited · leandro
    "ONE HUNDRED AND TWELVE, EXCELLENCY. NOT IN A CONDITION TO RECEIVE.": "", // 6 · deposited · chamberlain
    "Read this out. \"Article forty. Each pack shall hand over one cub, on deposit.\" It was signed by Leandro Solari. Read it slowly.": "", // 6 · deposited · leandro
    "DO YOU EXPECT AN ANSWER?": "", // 6 · deposited · chamberlain
    "No, it is late for that now.": "", // 6 · deposited · leandro
    "He goes back to the table. He leaves room on the bench, and nobody sits there.": "", // 6 · deposited · note
    "Follow the light.": "", // 6 · follow · contact
    "Follow the light. Please.": "", // 6 · follow · contact
    "Which way?": "", // 6 · follow · juno
    "What light?": "", // 6 · follow · kai
    "Ahead, far away, a navigation light comes on. Only one, the left one. It waits.": "", // 6 · follow · note
    "Hey! You're tiny!": "", // 6 · follow · kai
    "It seats one.": "", // 6 · follow · contact
    "Your right one's burned out.": "", // 6 · follow · juno
    "It is not burned out. It is off. With both of them on, I can be seen.": "", // 6 · follow · contact
    "There! Tied to that rock.": "", // 6 · foundB · kai
    "With old rope. Somebody has hung a label on it.": "", // 6 · foundB · fourteen
    "\"It is not for you.\"": "", // 6 · foundB · fourteen
    "For *me*?": "", // 6 · foundB · kai
    "For whoever reads it.": "", // 6 · foundB · fourteen
    "They haul it up. Contact has not turned off the light.": "", // 6 · hold · note
    "Leave it in the hold. Please, do not open it.": "", // 6 · hold · contact
    "Leave it in the hold. Do not open it.": "", // 6 · hold · contact
    "He had never said \"please\" before. Fourteen writes it down, and then rubs it out.": "", // 6 · hold · note
    "The hold. The two of them, sitting on the floor in front of the capsule. The button that opens it is lit. It is green, and quite big.": "", // 6 · kilos · note
    "It could be furniture.": "", // 6 · kilos · kai
    "It weighs forty-one kilos, not counting the machine.": "", // 6 · kilos · juno
    "Small furniture.": "", // 6 · kilos · kai
    "It's four foot eleven. It's at a hundred and one point three. It uses air sixteen times a minute.": "", // 6 · kilos · juno
    "It isn't furniture.": "", // 6 · kilos · kai
    "So he already knows that we know there's somebody.": "", // 6 · kilos · kai
    "He didn't ask us not to know. He asked us not to *look*.": "", // 6 · kilos · juno
    "And what's the difference?": "", // 6 · kilos · kai
    "That they're asleep. They can't say no.": "", // 6 · kilos · juno
    "{K} looks at the button. He sits on his hands.": "", // 6 · kilos · note
    "The capsule is losing strength. There are two ways of fixing it. One is to open it. It does not cost anything.": "", // 6 · kilos · fourteen
    "Giving it {BEST}. It keeps it forever.": "", // 6 · kilos · fourteen
    "So it costs us the best thing we've got, and it's for *not* doing something.": "", // 6 · kilos · kai
    "Yes. I checked, because I also thought it was strange.": "", // 6 · kilos · fourteen
    "He's asked us for *one* thing.": "", // 6 · kilos · kai
    "He's asked us to carry somebody without knowing who. If they die in there because we were too embarrassed to look, what do we say to them?": "", // 6 · kilos · juno
    "He follows you at seven minutes.": "", // 6 · call1 · contact
    "He follows you at seven minutes and eleven seconds.": "", // 6 · call2 · contact
    "Since when do you do seconds?": "", // 6 · call2 · kai
    "Seven minutes and four seconds.": "", // 6 · call3 · contact
    "Three.": "", // 6 · call3 · contact
    "Do you want to ask us something?": "", // 6 · call3 · juno
    "No. Two.": "", // 6 · call3 · contact
    "It opens slowly. White hair with black flecks, green eyes, a gold ring and a scarf the color of rust. And two very long ears that end in a point.": "", // 6 · opened · note
    "A yawn, with a lot of teeth in it. And a look at {K}, who has his mouth open.": "", // 6 · opened · note
    "The…": "", // 6 · opened · kai
    "He points at his own head.": "", // 6 · opened · note
    "And are yours real?": "", // 6 · opened · nyx
    "Poor thing. Can you hear anything with those?": "", // 6 · opened · nyx
    "Nyx, of the Closed Hand. Deliveries. I don't look, I don't ask and I don't run late. What time is it?": "", // 6 · opened · nyx
    "Then I'm right on time.": "", // 6 · opened · nyx
    "The visor turns on by itself.": "", // 6 · opened · note
    "His ears are so flat that they hardly show. Nyx looks at him, first with curiosity, and then in a different way.": "", // 6 · opened · note
    "And who's that one, so stiff? He's got his clasp on backwards.": "", // 6 · opened · nyx
    "Honey, that clasp goes on *the other side*.": "", // 6 · opened · nyx
    "Contact's hand goes up to his cloak. It stays there.": "", // 6 · opened · note
    "In my house it is worn like this.": "", // 6 · opened · contact
    "Since always.": "", // 6 · opened · contact
    "Since always, it's been worn the way I wear it.": "", // 6 · opened · nyx
    "I asked you for one thing.": "", // 6 · opened · contact
    "They were dying.": "", // 6 · opened · kai
    "There was another way. It was expensive.": "", // 6 · opened · contact
    "The piece leaves your ship, and the green light on the panel goes out. Inside, somebody turns over and goes on sleeping.": "", // 6 · shut · note
    "It is done. Nothing has changed. I say so because it has cost us a lot, and it does not show.": "", // 6 · shut · fourteen
    "The visor turns on.": "", // 6 · shut · note
    "You did not look.": "", // 6 · shut · contact
    "Not even a little.": "", // 6 · shut · contact
    "I looked at the button. For a good while.": "", // 6 · shut · kai
    "He lowers his head. His ears too, but in a different way.": "", // 6 · shut · note
    "In my house there is a chair that nobody sits in. My grandmother varnished it every year. I asked her whose it was. She said, \"It belongs to the one who went out to deliver a box.\"": "", // 6 · shut · contact
    "And never came back?": "", // 6 · shut · kai
    "It is a very well varnished chair.": "", // 6 · shut · contact
    "Nobody has paid him to tell it. He doesn't seem to have noticed.": "", // 6 · shut · note
    "Are you taking them with you?": "", // 6 · shut · juno
    "I have no room. Mine seats one.": "", // 6 · shut · contact
    "Can they stay?": "", // 6 · shut · contact
    "Of course they can stay.": "", // 6 · shut · kai
    "Then I owe you…": "", // 6 · shut · contact
    "Never mind. I cannot count that high.": "", // 6 · shut · contact
    "The next morning, if there is such a thing, there is a clean cup in the airlock. Inside it there is a button. It is another color, and a little bigger than the ones on {K}'s jacket.": "", // 6 · cup · note
    "It isn't mine.": "", // 6 · cup · kai
    "No. He's looked for one like it.": "", // 6 · cup · juno
    "He sews it on that same night. It looks awful. He doesn't take it off again.": "", // 6 · cup · note
    "There is a very pretty light down there.": "", // 6 · beforeB · fourteen
    "Is that Contact?": "", // 6 · beforeB · kai
    "{K}, *back*.": "", // 6 · beforeB · juno
    "It had spent nine years fishing with that light. Almost always small ships. They seat one.": "", // 6 · afterB · contact
    "Is that why you keep one of yours off?": "", // 6 · afterB · juno
    "At first I had both of them on.": "", // 6 · afterB · contact
    "Dinner. Nyx is sitting on top of the table. Nobody saw it happen.": "", // 6 · warm · note
    "The door was closed.": "", // 6 · warm · juno
    "It was open.": "", // 6 · warm · nyx
    "I closed it.": "", // 6 · warm · fourteen
    "Then you left it very nicely closed.": "", // 6 · warm · nyx
    "{K} gets his watch back.": "", // 6 · warm · note
    "This was on the floor.": "", // 6 · warm · nyx
    "Then, through the door, at the back of the hold, the box can be seen. Nyx's feet stop swinging.": "", // 6 · warm · note
    "Oh. You still have it.": "", // 6 · warm · nyx
    "You know it?": "", // 6 · warm · juno
    "I delivered it. From… I didn't ask. To dock nine. I signed here, I left, and that was that. Nice weather, isn't it?": "", // 6 · warm · nyx
    "Do you know what's inside?": "", // 6 · warm · kai
    "I don't look. It's what I'm known for. Three years delivering boxes and I haven't opened a single one.": "", // 6 · warm · nyx
    "But.": "", // 6 · warm · juno
    "But I don't need to open them. I see heat. It's not my fault, it just shows.": "", // 6 · warm · nyx
    "Almost every box is cold. There are people who send the saddest things.": "", // 6 · warm · nyx
    "And this one?": "", // 6 · warm · juno
    "Nyx puts both hands together, the way you do to hold water.": "", // 6 · warm · note
    "Like this. More or less. And it turned over.": "", // 6 · warm · nyx
    "What do you mean, it *turned over*?": "", // 6 · warm · kai
    "Like when you're woken up and it's still early.": "", // 6 · warm · nyx
    "I signed the delivery. I didn't say anything. It wasn't my box.": "", // 6 · warm · nyx
    "Everybody looks at the box. The box purrs.": "", // 6 · warm · note
    "What's for dessert?": "", // 6 · warm · nyx
    "Is that you?": "", // 6 · hum · kai
    "I don't hum.": "", // 6 · hum · juno
    "There is a launch adrift. With curtains. Inside there is somebody who sleeps and sings.": "", // 6 · hum · fourteen
    "At the same time?": "", // 6 · hum · kai
    "Quite in tune.": "", // 6 · hum · fourteen
    "That note.": "", // 6 · hum · caelis
    "What about it?": "", // 6 · hum · kai
    "…Nothing. It can't be.": "", // 6 · hum · caelis
    "Fourteen wakes her without anybody having to get off. Silver hair up in a braid, skin crossed with veins of gold, and a purple cape without a single crease. She is sitting very straight, with a cardboard box on her lap.": "", // 6 · curtains · note
    "…and everything else.": "", // 6 · curtains · celestia
    "Forgive me. Did I finish the sentence?": "", // 6 · curtains · celestia
    "We didn't hear it start.": "", // 6 · curtains · kai
    "So much the better. It was a long one.": "", // 6 · curtains · celestia
    "What have you got in the box?": "", // 6 · curtains · juno
    "Mail. What I haven't sent.": "", // 6 · curtains · celestia
    "Is it a lot?": "", // 6 · curtains · kai
    "One letter a year. The first one has fourteen pages. The second, nine. The one for year twenty already fits on one sheet. The one for year forty says, \"It has rained.\"": "", // 6 · curtains · celestia
    "She looks for it. She has them in order.": "", // 6 · curtains · note
    "Year sixty: \"It has rained again.\"": "", // 6 · curtains · celestia
    "And the last one?": "", // 6 · curtains · juno
    "\"Still here.\"": "", // 6 · curtains · celestia
    "She folds the box shut, carefully.": "", // 6 · curtains · note
    "Who are they for?": "", // 6 · curtains · kai
    "For my brother. One morning he closed, and I never heard him again. I have thought for a hundred and three years that it was because he died, and that the last thing I said to him was something rude.": "", // 6 · curtains · celestia
    "What did you say?": "", // 6 · curtains · kai
    "To turn the music down.": "", // 6 · curtains · celestia
    "Are you at a party?": "", // 6 · party · devourer
    "That's mine. I said that.": "", // 6 · party · kai
    "It isn't mocking you.": "", // 6 · party · celestia
    "It liked it. Of everything it has heard, that is what it liked best, and it has kept it to one side. It is…": "", // 6 · party · celestia
    "Waiting. The way you wait for somebody to laugh.": "", // 6 · party · celestia
    "A trap waits too.": "", // 6 · party · juno
    "From outside it feels just the same. I'm sorry. That is what there is.": "", // 6 · party · celestia
    "Somebody has answered it. It remembers. That had never happened to it before.": "", // 6 · party · celestia
    "That metal on your head. What's the cable made of?": "", // 6 · row · linden
    "Fiber.": "", // 6 · row · setsu
    "Fiber of what, sprout?": "", // 6 · row · linden
    "Live. Grade one. One meter does the work of six of copper. It doesn't break. If it breaks, it grows.": "", // 6 · row · setsu
    "It grows if you water it.": "", // 6 · row · linden
    "And who were you people watering?": "", // 6 · row · linden
    "The order said \"live fiber.\" I asked what grade.": "", // 6 · row · setsu
    "And *nothing else*?": "", // 6 · row · linden
    "I asked what grade, cook.": "", // 6 · row · setsu
    "I didn't ask anything else, because they were going to tell me.": "", // 6 · row · setsu
    "Now I know where I read it. Year eighty-eight. \"The vessel *Good Hour* did not answer the order to stop. Fire was opened at 06:10. Four hundred and twelve people.\"": "", // 6 · row · vashti
    "Four hundred and eleven.": "", // 6 · row · bram
    "The archive says…": "", // 6 · row · vashti
    "One girl never got on. She had a fever. I checked.": "", // 6 · row · bram
    "\"Order confirmed by sentinel B.\"": "", // 6 · row · vashti
    "B.": "", // 6 · row · vashti
    "I asked for it twice. I said, \"Repeat the order.\" They repeated it. In good handwriting.": "", // 6 · row · bram
    "And you fired!": "", // 6 · row · vashti
    "Yes, ma'am. They had already repeated it.": "", // 6 · row · bram
    "Is it next month already?": "", // 6 · row · odile
    "A little early. Sorry.": "", // 6 · row · eventide
    "Then let's begin. A ship asked me for a pearl. I said nine thousand. They said four. I said eight. Eleven minutes like that. It's a good time; it's almost a record. They accepted at seven. I said \"done,\" and by then nobody was answering.": "", // 6 · row · odile
    "Eleven minutes.": "", // 6 · row · odile
    "It wasn't the eleven minutes.": "", // 6 · row · eventide
    "Of course it was the eleven minutes.": "", // 6 · row · odile
    "They called me. While you were wondering about eight. They asked me whether they were going to make it home.": "", // 6 · row · eventide
    "And what did you tell them?": "", // 6 · row · odile
    "It's just that I always answer.": "", // 6 · row · eventide
    "I would have *given* it to them! At minute twelve, I would have…!": "", // 6 · row · odile
    "I asked House Joric for help on a Monday. There were sixty people, in a place that I can't say. You answered: \"Received. We leave on Tuesday.\"": "", // 6 · row · imani
    "I remember the report.": "", // 6 · row · bram
    "On Wednesday you answered: \"We leave on Tuesday.\"": "", // 6 · row · imani
    "The supplies had to be counted. There's a form. You can't leave without the form.": "", // 6 · row · bram
    "How many supplies were there?": "", // 6 · row · imani
    "…The same as on Monday.": "", // 6 · row · bram
    "You got there on Thursday. With food for sixty. You had me sign for it. I have the receipt. It says \"delivered.\"": "", // 6 · row · imani
    "You are flying, and they can all hear you.": "", // 6 · answer · note
    "I signed a paper once. I knew what it didn't say. I signed it anyway.": "", // 6 · answer · answer
    "An alarm went off on me once, and I switched it off. I always say I didn't hear it. I heard it.": "", // 6 · answer · answer
    "Not here. Not now. Everybody to their stations.": "", // 6 · answer · answer
    "Hey, hey. Who wants dinner?": "", // 6 · answer · answer
    "Does it hurt when it's cold?": "", // 6 · truth · linden
    "What was the girl's name?": "", // 6 · truth · vashti
    "Did they say anything else?": "", // 6 · truth · odile
    "Did you eat anything yourself, that Thursday?": "", // 6 · truth · imani
    "Two doors have closed. In two different corridors.": "", // 6 · cover · fourteen
    "It has worked.": "", // 6 · cover · fourteen
    "They have run out of things to say. It is not the same as finishing.": "", // 6 · goon · fourteen
    "{K} has gone to bed. {J} stays in the seat, in the dark, with the line open.": "", // 6 · alone · note
    "Are you still there?": "", // 6 · alone · juno
    "Forty meters away. On the left.": "", // 6 · alone · contact
    "{K} snores.": "", // 6 · alone · juno
    "I know. The first night I thought it was the engine. I was going to warn you.": "", // 6 · alone · contact
    "She laughs. She covers her mouth, so as not to wake him.": "", // 6 · alone · note
    "If we get out of here, where are you going?": "", // 6 · alone · juno
    "I have been behind you for so long that I had not thought about it.": "", // 6 · alone · contact
    "You're beside us.": "", // 6 · alone · juno
    "…Yes. Now I go beside you.": "", // 6 · alone · contact
    "{J} has gone to bed. {K} stays in the seat, in the dark, with the line open.": "", // 6 · alone · note
    "Do you have any brothers or sisters?": "", // 6 · alone · kai
    "I had a house with sixty people. In the morning there was a line for the bathroom.": "", // 6 · alone · contact
    "And what number were you?": "", // 6 · alone · kai
    "Fifty-eight.": "", // 6 · alone · contact
    "Cold water, always!": "", // 6 · alone · kai
    "Always.": "", // 6 · alone · contact
    "Today I would give it to anybody. The hot water.": "", // 6 · alone · contact
    "{K} looks at the shower, at the end of the corridor. He says nothing. The next day there is a towel in the airlock, beside the cup.": "", // 6 · alone · note
    "Night. Setsu is kneeling in front of the box, with a screwdriver. The lid has moved by the width of a finger. There is light coming out of the crack.": "", // 6 · mess · note
    "My House is building a machine. It eats. I know what it eats. I thought this was the same thing, and that it was better if I was the one who opened it.": "", // 6 · mess · setsu
    "And is it the same?": "", // 6 · mess · juno
    "She puts one eye to the crack. She stays like that for a very, very long time.": "", // 6 · mess · note
    "No. There's a door.": "", // 6 · mess · setsu
    "Inside the box there's a *door*?": "", // 6 · mess · kai
    "A small one. Closed.": "", // 6 · mess · setsu
    "It's closed from the inside.": "", // 6 · mess · setsu
    "She puts the lid back. She tightens the screws one by one, and the last one gets half a turn less.": "", // 6 · mess · note
    "That one's loose.": "", // 6 · mess · kai
    "In case somebody wants to come out.": "", // 6 · mess · setsu
    "{K} is looking for a napkin. He finds a folder.": "", // 6 · mess · note
    "\"Bram. Has slept with his back to the door since day eight.\" \"Lisa Park. Asks twice about what she already knows, to see if they give her the same answer.\" \"{J} Marrow. Corrects out of fear.\"": "", // 6 · mess · kai
    "\"{K} Marrow. Always answers. Leaves the corridor light on and says that he forgot.\"": "", // 6 · mess · kai
    "Imani is in the doorway.": "", // 6 · mess · note
    "Who do you send this to?": "", // 6 · mess · kai
    "To my office. It's what we do. You write down what people are like, so that you can look after them.": "", // 6 · mess · imani
    "And who else reads it?": "", // 6 · mess · juno
    "She takes the folder. She closes it. She opens it. She closes it again.": "", // 6 · mess · note
    "I wrote one like this once. About some very private neighbors. How they lined up for the bathroom. What day they took the rugs out.": "", // 6 · mess · imani
    "It's the best one I've ever written. You could see them. You could see them *perfectly*.": "", // 6 · mess · imani
    "The line was open. On the visor, Contact doesn't move.": "", // 6 · mess · note
    "Imani tears out the pages, one by one, and drops them in the soup.": "", // 6 · mess · note
    "It's rice paper. They taught me to do it like this.": "", // 6 · mess · imani
    "I don't know why I didn't find that strange.": "", // 6 · mess · imani
    "In the morning Vashti leaves a napkin in front of the two of them, and goes away without a word. There is something drawn on it.": "", // 6 · morning · note
    "She knows.": "", // 6 · morning · juno
    "I do not quote until I have two sources.": "", // 6 · morning · vashti
    "She leaves a napkin on the table.": "", // 6 · morning · note
    "Somebody has drawn a boat on it with a finger, in salt.": "", // 6 · morning · note
    "Somebody has corrected an R on it.": "", // 6 · morning · note
    "Somebody has written something on it in very square handwriting.": "", // 6 · morning · note
    "Now I have two.": "", // 6 · morning · vashti
    "Have you told anybody?": "", // 6 · morning · juno
    "Once I waited until I was sure, and twenty-six students left without some letters that I had in a drawer. I promised myself that I would never wait again.": "", // 6 · morning · vashti
    "I am sure. And I am waiting. I do not know what is wrong with me.": "", // 6 · morning · vashti
    "It got misfiled on us.": "", // 6 · morning · kai
    "You must be the ones to say it, children. If a book says it, it does not count.": "", // 6 · morning · vashti
    "We're two degrees off.": "", // 6 · morning · juno
    "Did you change the heading? *You*?": "", // 6 · morning · juno
    "The other way went well for you. In almost all of them.": "", // 6 · morning · eventide
    "But you didn't go by the launch with the curtains, and she went on singing.": "", // 6 · morning · eventide
    "Dinner. They are all there, for once. Celestia, who has been given a seat, folds her napkin in four. The visor in the galley turns on.": "", // 6 · dinner · note
    "It had never called at dinner time before.": "", // 6 · dinner · note
    "We've known for five minutes, and we're already deciding who else gets to.": "", // 6 · dinner · devourer
    "It'll still be a hundred and three tomorrow.": "", // 6 · dinner · devourer
    "Nobody moves. One by one, they look at the two of them.": "", // 6 · dinner · note
    "You knew?": "", // 6 · dinner · odile
    "Since before dinner.": "", // 6 · dinner · kai
    "A spoon is put down beside a plate, very straight. It makes no noise.": "", // 6 · dinner · note
    "I left the gap blank. You have all seen it. Nobody asked.": "", // 6 · dinner · fourteen
    "They are right, and so are the others, and it shows.": "", // 6 · dinner · note
    "I don't want them reading it alone.": "", // 6 · dinner · devourer
    "Every digit.": "", // 6 · dinner · devourer
    "Right. We've already been told that.": "", // 6 · dinner · odile
    "Yes. We've already been told that.": "", // 6 · dinner · bram
    "And dinner goes on. On the visor it seems a little lost for words. Or it looks that way.": "", // 6 · dinner · note
    "It doesn't hang up. In front of everybody, it says its own one, the one it likes best.": "", // 6 · dinner · note
    "…Sort of. There's soup.": "", // 6 · dinner · kai
    "Nobody knows what to say. Whoever cooked looks at the pot. Looks at how much is left.": "", // 6 · dinner · note
    "It's really asking.": "", // 6 · dinner · celestia
    "Hang up, {K}.": "", // 6 · dinner · juno
    "It isn't a party. It's dinner.": "", // 6 · dinner · juno
    "They're *all* here. Don't ask me that with everybody here.": "", // 6 · dinner · juno
    "{K} stops chewing. He looks at the visor. He looks at his sister.": "", // 6 · dinner · note
    "What do you mean, \"don't ask me that\"? How many *times* has it asked you?": "", // 6 · dinner · kai
    "The whole table listens to the soup boil. After a while, it goes dark.": "", // 6 · dinner · note
    "They meet in the corridor. Both of them stand very straight.": "", // 6 · brother · note
    "Brother.": "", // 6 · brother · celestia
    "Sister. You look well.": "", // 6 · brother · caelis
    "Thank you. You look the same.": "", // 6 · brother · celestia
    "For me it's been a month.": "", // 6 · brother · caelis
    "For me, somewhat longer.": "", // 6 · brother · celestia
    "They shake hands. They shake *hands*.": "", // 6 · brother · note
    "I think that's a hug.": "", // 6 · brother · kai
    "That's the signing of a contract.": "", // 6 · brother · juno
    "Would you pass me the bread, if you'd be so kind?": "", // 6 · brother · celestia
    "With great pleasure.": "", // 6 · brother · caelis
    "Thank you so very much.": "", // 6 · brother · celestia
    "Not at all.": "", // 6 · brother · caelis
    "Always so…": "", // 6 · brother · celestia
    "She drops the bread. The gold on her face has lit up.": "", // 6 · brother · note
    "YOU CLOSED!": "", // 6 · brother · celestia
    "I asked you to turn the music down and you *closed*! In my face! A hundred and three YEARS! I have buried forty-one ambassadors thinking that I had killed you with something RUDE!": "", // 6 · brother · celestia
    "IT WAS MY SONG!": "", // 6 · brother · caelis
    "IT WAS AWFUL!": "", // 6 · brother · celestia
    "I KNOW!": "", // 6 · brother · caelis
    "They are both on their feet, crying, and breathing at the same time.": "", // 6 · brother · note
    "…How did it go?": "", // 6 · brother · celestia
    "Caelis hums it. It is the note from the launch. She had been falling asleep with it for a century.": "", // 6 · brother · note
    "Has nobody here heard a note like this one?": "", // 6 · others · celestia
    "Nobody has. She goes to bed, and she can be heard singing all over the ship.": "", // 6 · others · note
    "Do I tell her that we can hear her?": "", // 6 · others · fourteen
    "In year thirty there was no winter. It is documented.": "", // 6 · others · vashti
    "We burned the chairs.": "", // 6 · others · celestia
    "The archive says that it was mild.": "", // 6 · others · vashti
    "That would be somebody who had chairs.": "", // 6 · others · celestia
    "Where's my key?": "", // 6 · others · odile
    "It's round your neck.": "", // 6 · others · nyx
    "*Now.*": "", // 6 · others · odile
    "Is it true that in your day people used to embrace on station platforms?": "", // 6 · others · leandro
    "Yeah. And then you'd miss the train.": "", // 6 · others · lisa
    "That was not in there.": "", // 6 · others · leandro
    "THIS IS THE THRESHOLD EMERGENCY ROOM. I AM STILL ON DUTY. REQUESTING RELIEF.": "", // 6 · threshold · emergency
    "Threshold? That's *home*!": "", // 6 · threshold · kai
    "It was. The signal comes from inside what is following us.": "", // 6 · threshold · fourteen
    "It swallowed it a long time ago. The whole room, with the light on.": "", // 6 · threshold · contact
    "Is she alive?": "", // 6 · threshold · juno
    "She is standing. She has not sat down in all this time.": "", // 6 · threshold · contact
    "Fourteen raises a hand to the staples.": "", // 6 · threshold · note
    "I know that voice. I do not know what from. I do not like not knowing what from.": "", // 6 · threshold · fourteen
    "A dignified ending. Does it happen often?": "", // 6 · backleandro · leandro
    "One down. Own ship. Permission to repeat.": "", // 6 · backvarga · varga
    "Well, it wasn't that way. I'm not saying anything.": "", // 6 · backnyx · nyx
    "Easy. Breathe. Next time, a little to the left.": "", // 6 · backcelestia · celestia
    "14:27. There are the same number of us. I counted again, for fun.": "", // 6 · backfourteen · fourteen
    "Flesh, ribs, a red light that beats. And in the middle of it all, wedged in sideways, a room. With its door, its doormat and a sign.": "", // 7 · room · note
    "\"In case of emergency, please notify the emergency room.\"": "", // 7 · room · kai
    "It *is* the emergency room.": "", // 7 · room · juno
    "And if the emergency is the room's?": "", // 7 · room · kai
    "There is a telephone.": "", // 7 · room · fourteen
    "He picks it up.": "", // 7 · room · note
    "Busy.": "", // 7 · room · fourteen
    "The light is on. Inside there are six desks with six cups, a wall clock stopped at 14:27, and a large leather chair with a cushion on it. Nobody has ever sat in it.": "", // 7 · room · note
    "Standing at the panel, with her hands behind her back, there is a woman. Very short gray hair, a small scar on her chin, a blue coat with gold braid. Her eyes are closed.": "", // 7 · room · note
    "She isn't in any capsule. The Veil caught her working.": "", // 7 · room · note
    "She is asleep. Standing up.": "", // 7 · room · fourteen
    "How long has she been like that?": "", // 7 · room · kai
    "One shift.": "", // 7 · room · fourteen
    "She opens her eyes before anybody touches her.": "", // 7 · room · note
    "Report.": "", // 7 · room · okoro
    "Uh… Hi. We've come to…": "", // 7 · room · kai
    "Are you my relief?": "", // 7 · room · okoro
    "Then good afternoon. I have six hundred ships on the line.": "", // 7 · room · okoro
    "She looks at the panel. She touches it.": "", // 7 · room · note
    "Had. How many are left?": "", // 7 · room · okoro
    "One.": "", // 7 · room · juno
    "In people?": "", // 7 · room · okoro
    "{J} counts them.": "", // 7 · room · note
    "…As many as we had time for.": "", // 7 · room · juno
    "Okoro nods, as if it were a normal answer. She straightens the collar of her coat.": "", // 7 · room · note
    "Ma'am, sit down for a minute.": "", // 7 · room · kai
    "I'm on duty.": "", // 7 · room · okoro
    "There's a chair.": "", // 7 · room · kai
    "That's the captain's.": "", // 7 · room · okoro
    "And who's the captain?": "", // 7 · room · juno
    "I am.": "", // 7 · room · okoro
    "She picks up her cup and comes aboard.": "", // 7 · room · note
    "In all this time I haven't let anybody have it. Me neither.": "", // 7 · room · okoro
    "I know that voice.": "", // 7 · room · okoro
    "She is looking at {ME}.": "", // 7 · room · note
    "Somebody held a repeater, at 14:19. Thanks to that repeater, six hundred of them heard me. Was that you?": "", // 7 · room · okoro
    "At 14:21 I lost six hundred ships in one go. A repeater went down.": "", // 7 · room · okoro
    "And a shuttle got away. Forty-one people. I wrote it down in the column for good news. It was the only thing in it.": "", // 7 · room · okoro
    "Fourteen has stayed in the doorway. He hasn't come in to count. It is the first time.": "", // 7 · tenths · note
    "Rescue unit. Your complement?": "", // 7 · tenths · okoro
    "Who sewed up your head?": "", // 7 · tenths · okoro
    "They are staples.": "", // 7 · tenths · fourteen
    "They're very badly put in.": "", // 7 · tenths · okoro
    "Yes. With great care.": "", // 7 · tenths · fourteen
    "Setsu raises her head. That is exactly what she said.": "", // 7 · tenths · note
    "I fell on a ramp. There was a woman with an office stapler. She said, \"Don't move, honey.\" I was not moving. She put in nine. Her hand was shaking, and all nine of them hold.": "", // 7 · tenths · fourteen
    "Then there was an evacuation. I was at the door of the boat. One, two, three. At fourteen, the door closes. The protocol says so.": "", // 7 · tenths · fourteen
    "I know what the protocol says.": "", // 7 · tenths · okoro
    "She was next.": "", // 7 · tenths · fourteen
    "Nobody moves. Okoro puts her cup down on a desk, very slowly, on top of a sheet of paper, so as not to leave a ring.": "", // 7 · tenths · note
    "A class nine boat carries air for fourteen people and three tenths. Three tenths of a person don't exist. So you take them off.": "", // 7 · tenths · okoro
    "She is talking to the wall.": "", // 7 · tenths · note
    "I worked it out in an office. It was a Tuesday. I had a heater at my feet. It took me one morning, and it came out very clean.": "", // 7 · tenths · okoro
    "There are four thousand class nine boats in service. Four thousand times three tenths is twelve hundred people. Whole ones.": "", // 7 · tenths · okoro
    "I did that sum later. It isn't hard either. It took me another morning.": "", // 7 · tenths · okoro
    "Somebody could have told you.": "", // 7 · tenths · juno
    "They gave me a medal. That was how they told me.": "", // 7 · tenths · okoro
    "How many were left outside your boat?": "", // 7 · tenths · okoro
    "Okoro looks at the staples. She raises a hand, as if she were going to touch them, and doesn't finish raising it.": "", // 7 · tenths · note
    "What was her name?": "", // 7 · tenths · okoro
    "No. I took it out. It was quicker.": "", // 7 · tenths · okoro
    "It is quieter here. Okoro takes a small roll of paper out of her inside pocket. It has been folded a great many times.": "", // 7 · strip · note
    "The last thing that came out of my printer. At 14:26 and fifty-eight seconds. Ever since then I've been looking for whoever signed it.": "", // 7 · strip · okoro
    "She smooths it out on the table.": "", // 7 · strip · note
    "SHUTDOWN ORDER. ENTIRE NETWORK. ORIGIN: SMALL SHIP, RED. ON BOARD, ONE PRECURSOR BOX. AUTHORIZED BY: THE CAPTAIN.": "", // 7 · strip · note
    "Underneath there is a signature.": "", // 7 · strip · note
    "With a little boat inside it.": "", // 7 · strip · note
    "A very clear name, with both its Rs.": "", // 7 · strip · note
    "Two words, in square handwriting. \"The captain.\"": "", // 7 · strip · note
    "Nobody says anything. {K} has put his hands in his pockets. {J} is reading the time. She reads it again.": "", // 7 · strip · note
    "You have a small red ship.": "", // 7 · strip · okoro
    "There are lots of them.": "", // 7 · strip · kai
    "And a box.": "", // 7 · strip · okoro
    "The box purrs in the hold. It could not have picked a worse moment.": "", // 7 · strip · note
    "Which one of you is the captain?": "", // 7 · strip · okoro
    "She is.": "", // 7 · strip · kai
    "He is.": "", // 7 · strip · juno
    "They have said it at the same time. They look at each other. They have been fighting over it this whole time, and it is the first time that neither of them wants it.": "", // 7 · strip · note
    "We didn't do it.": "", // 7 · yet · juno
    "It's signed.": "", // 7 · yet · okoro
    "I know what I've signed and what I haven't. It says 14:26 here. At 14:26 we were on a dock that was blowing up.": "", // 7 · yet · juno
    "Both things are on record.": "", // 7 · yet · fourteen
    "Then it wasn't us.": "", // 7 · yet · kai
    "Or it has not been us *yet*.": "", // 7 · yet · fourteen
    "He looks at his clock.": "", // 7 · yet · note
    "The last door comes out one minute before. It is 14:27.": "", // 7 · yet · fourteen
    "You can hear the wall beat.": "", // 7 · yet · note
    "What do you mean, \"yet\"?": "", // 7 · yet · kai
    "What nobody has explained to me is the reason. One minute before, the stations out on the edge started to go quiet. One, then the one next to it. In a straight line. Inward.": "", // 7 · yet · okoro
    "She puts a finger on the table, and moves it.": "", // 7 · yet · note
    "At 14:26 there were two billion people talking at once. And something was heading for wherever it was loudest.": "", // 7 · yet · okoro
    "A cycle. It's a *cycle*. It had happened before, to others.": "", // 7 · yet · vashti
    "And somebody told them to be quiet.": "", // 7 · yet · juno
    "\"Somebody closes it. They do well.\" She said that. The one with the thorns.": "", // 7 · yet · kai
    "\"Your hands are cold tonight.\"": "", // 7 · yet · juno
    "{K} takes his sister's hand, without asking permission. It is freezing.": "", // 7 · yet · note
    "I'll repeat the question. Who signs for this ship?": "", // 7 · whose · okoro
    "I let her have the pen for a minute.": "", // 7 · whose · answer
    "I let him have the pen for a minute.": "", // 7 · whose · answer
    "It wasn't me. There's her name.": "", // 7 · whose · answer
    "It wasn't me. There's his boat.": "", // 7 · whose · answer
    "The robot put that.": "", // 7 · whose · answer
    "Both of us. Even if it doesn't fit.": "", // 7 · whose · answer
    "Both of us. I let her have it.": "", // 7 · whose · answer
    "Both of us. I let him have it.": "", // 7 · whose · answer
    "Both of us. Neither of us said anything.": "", // 7 · whose · answer
    "Okoro reads it out loud, in front of everybody. All of it.": "", // 7 · whose · note
    "Who signs for this ship?": "", // 7 · whose · okoro
    "Ask {ME}. {me:He's|She's} very sure about it.": "", // 7 · whose · other
    "Both of us. Write small.": "", // 7 · whose · other
    "Nobody answers. Vashti reads it, in the voice of somebody who would rather not read it.": "", // 7 · whose · note
    "Nobody answers. Okoro reads it out loud, in front of everybody. All of it.": "", // 7 · whose · note
    "I came to arrest somebody.": "", // 7 · whose · okoro
    "She rolls up the strip.": "", // 7 · whose · note
    "You can't arrest anybody for what they're going to do. I looked it up in the regulations once. It was about something else.": "", // 7 · whose · okoro
    "The bridge. Four walls, two chairs, and the box, that they have brought up to have a look at it. The others are behind the door. All of them.": "", // 7 · fight · note
    "It starts with a plate.": "", // 7 · fight · note
    "Did you do the dishes?": "", // 7 · fight · kai
    "It was your turn.": "", // 7 · fight · juno
    "I've been saving people.": "", // 7 · fight · kai
    "So have I, and I did the dishes. Never mind. Leave it.": "", // 7 · fight · juno
    "That box opens the last door. On the other side it's 14:26, and then it's 14:28, and we're *home*. We're going home, {J}.": "", // 7 · fight · kai
    "It's right behind us.": "", // 7 · fight · juno
    "So we close it fast.": "", // 7 · fight · kai
    "It goes toward whatever makes a noise. On the other side there are two billion people talking about dinner. We're going to open the kitchen door for it.": "", // 7 · fight · juno
    "Well, then let them be quiet!": "", // 7 · fight · kai
    "He hears himself. He looks at the strip of paper, still there on the table.": "", // 7 · fight · note
    "No. No, no, no. Don't say it.": "", // 7 · fight · kai
    "You said it.": "", // 7 · fight · juno
    "How many people stay in the Veil if you shut it down?": "", // 7 · fight · kai
    "You do know. You always know. You're rounding it.": "", // 7 · fight · kai
    "Millions.": "", // 7 · fight · juno
    "And then one of the two says the sentence that cannot be said.": "", // 7 · fight · note
    "And of course, it was *somebody else*. It's always somebody else.": "", // 7 · fight · other
    "That was in your voice, and very well done.": "", // 7 · fight · note
    "Well, write it down, then! You're terrific at it! \"Minor.\" Go on. \"Minor fault in the entire network.\" It's your word.": "", // 7 · fight · kai
    "I read it, {J}. I read it six years ago. It says \"minor,\" and underneath it says…": "", // 7 · fight · kai
    "He stops. You can hear him swallow the rest. It does almost the same damage.": "", // 7 · fight · note
    "I read it, {J}. I read it six years ago. It says \"minor,\" and underneath it says your name, with both its Rs. It's written *beautifully*.": "", // 7 · fight · kai
    "You don't hear things until it's too late.": "", // 7 · fight · juno
    "She doesn't shout. It is worse.": "", // 7 · fight · note
    "It went off, {K}. It went off at ten past four. It went off for…": "", // 7 · fight · juno
    "She stops. You can hear her swallow the rest. It does almost the same damage.": "", // 7 · fight · note
    "It went off, {K}. It went off at ten past four. It went off for forty seconds, and you switched it off with your own hand. It's in the log. I looked six years ago. I looked twice.": "", // 7 · fight · juno
    "On the other side of the door, somebody has stopped breathing.": "", // 7 · fight · note
    "And you switched it off. It called you for forty seconds.": "", // 7 · fight · answer
    "You signed that it could fly. All I did was fall asleep.": "", // 7 · fight · answer
    "You take the ship.": "", // 7 · fight · answer
    "It is true. Both things are true.": "", // 7 · fight · note
    "{OTHER} doesn't answer. Takes a cup from the shelf. Looks for somewhere to put it, and carries it off.": "", // 7 · fight · note
    "You get up from the chair.": "", // 7 · fight · note
    "The chair goes on turning, slowly. Neither of the two stops it.": "", // 7 · fight · note
    "Say something.": "", // 7 · fight · other
    "Say *something*.": "", // 7 · fight · other
    "You don't want to go home. You never have. What you wanted was a ship with a chair!": "", // 7 · fight · juno
    "{K} opens his mouth. He closes it. He looks at the floor of the bridge, where there are four new bolts next to four old ones.": "", // 7 · fight · note
    "There are two chairs.": "", // 7 · fight · kai
    "I know there are…": "", // 7 · fight · juno
    "She came with one. I put in the second one.": "", // 7 · fight · kai
    "Before you asked me to come.": "", // 7 · fight · kai
    "{J} looks at the bolts. She has swept them a thousand times. She had never asked why they were different.": "", // 7 · fight · note
    "She doesn't say anything. There is nothing written for this.": "", // 7 · fight · note
    "Behind the door.": "", // 7 · behind · note
    "Nobody listen.": "", // 7 · behind · hask
    "You're listening.": "", // 7 · behind · tikka
    "I am *cooking*.": "", // 7 · behind · hask
    "There is nothing on the stove.": "", // 7 · behind · note
    "You are listening.": "", // 7 · behind · fourteen
    "Linden has a hand on the lantern, closed very tight.": "", // 7 · behind · note
    "If I let a little of this out, they'll both calm down.": "", // 7 · behind · linden
    "And why do you not let it out?": "", // 7 · behind · fourteen
    "Because this one was needed, sprout.": "", // 7 · behind · linden
    "Vashti is holding her pen. She looks at it. She puts it away.": "", // 7 · behind · note
    "This isn't on record.": "", // 7 · behind · vashti
    "…I believe that this one is not mine to hear.": "", // 7 · behind · contact
    "He had never hung up out of politeness before.": "", // 7 · behind · note
    "The ship lurches. Something enormous has just wedged itself into her side.": "", // 7 · board · note
    "Good afternoon. Am I interrupting?": "", // 7 · board · corvane
    "YES!": "", // 7 · board · kai
    "I am so very sorry. May I board you?": "", // 7 · board · corvane
    "No!": "", // 7 · board · juno
    "It's just that I've already begun.": "", // 7 · board · corvane
    "A man in a red coat, with a careful mustache and a gold anchor. Behind him, through the window, his ship. It has grown. It has pieces stuck to it from every place that you have been through.": "", // 7 · board · note
    "That is a girder from the belt.": "", // 7 · board · fourteen
    "That is a shelf from the archive.": "", // 7 · board · fourteen
    "That is the gate of the garden.": "", // 7 · board · fourteen
    "That is our mailbox.": "", // 7 · board · fourteen
    "He stole our *mailbox*!": "", // 7 · board · kai
    "I picked it up. It was loose.": "", // 7 · board · corvane
    "I've come for the box. You told me the truth, and you have no idea how much that obliges a man. With that box, and a sufficiently large ship, a door can be held. *Open*. So that everybody gets through.": "", // 7 · board · corvane
    "I built your engine. I followed the drawing. I tried it on a hull that I believed was empty, and I crossed.": "", // 7 · board · corvane
    "He adjusts a glove.": "", // 7 · board · note
    "It wasn't empty. His name was Perrin. He was a stoker. I don't know what time it is for him now. I wanted you to know. It seemed good manners to tell you in person.": "", // 7 · board · corvane
    "Ivo has been told once that a passage was clear. He looks at the two of you, one after the other.": "", // 7 · board · note
    "They have all heard it.": "", // 7 · board · note
    "You told me nothing, and I have thought about you a great deal. The people who don't answer me, I remember every one of them.": "", // 7 · board · corvane
    "An airlock gives way, and a chair goes out through it. Not yours. The other one. It catches on the girder, outside, and stays there, spinning.": "", // 7 · board · note
    "The chair.": "", // 7 · board · kai
    "Hold on!": "", // 7 · board · juno
    "You get it back. It is the first thing that they do together after the fight, and neither of them mentions it.": "", // 7 · board · note
    "Forgive me. I shall go out the way I came in.": "", // 7 · board · corvane
    "{OTHER} has gone aft. Ivo has sat down in the second seat before anybody could offer it.": "", // 7 · seatA · note
    "Finally! Where's the turbo?": "", // 7 · seatA · ivo
    "There is no turbo.": "", // 7 · seatA · fourteen
    "Then what do you *go fast* with?": "", // 7 · seatA · ivo
    "Yes!": "", // 7 · seatA · me
    "…I was going to say \"to keep quiet.\" I have the flank.": "", // 7 · seatA · varga
    "The second seat is empty. I am only reporting it.": "", // 7 · seatA · fourteen
    "PASSAGE CLEAR! LAST ONE THROUGH PAYS!": "", // 7 · passage · lighthouse
    "It is a young voice, and very sure of itself. Ivo has gone white. His mouth moves at the same time as the voice.": "", // 7 · passage · note
    "That's me.": "", // 7 · passage · ivo
    "Is it clear?": "", // 7 · passage · me
    "I said it to win. I said it, and there was somebody behind me.": "", // 7 · passage · ivo
    "It wasn't… It wasn't…": "", // 7 · passage · ivo
    "The passage is getting closer. There are marks on the walls, left by others. Ivo takes the ship's microphone. He opens the line to everybody.": "", // 7 · clear · note
    "This is Ivo. Passage *not* clear. I repeat. It's not clear. It wasn't clear then. DON'T FOLLOW MY VOICE!": "", // 7 · clear · ivo
    "His own voice gave out on the \"not.\" His hands are shaking, and he hasn't noticed.": "", // 7 · clear · note
    "…Ah. It was you.": "", // 7 · clear · corvane
    "He doesn't light any more beacons. And for a good while he doesn't fire.": "", // 7 · clear · note
    "Left.": "", // 7 · aft · other
    "Now up.": "", // 7 · aft · other
    "More.": "", // 7 · aft · other
    "Only directions. Nothing else is said. The intercom stays open the whole time.": "", // 7 · aft · note
    "Corvane's hold opens. They don't fall: he lets them go one by one, with a light on in every capsule, so that they can be seen.": "", // 7 · receipt · note
    "Hask unfolds the paper. He reads it on the open line, very slowly, because he doesn't want to skip anything.": "", // 7 · receipt · note
    "\"Received: half a freighter, in fair condition. Seven guests, in very good condition.\"": "", // 7 · receipt · hask
    "You kept it?": "", // 7 · receipt · corvane
    "It said \"kindly do not lose it.\"": "", // 7 · receipt · hask
    "Ivo unfolds the paper. He reads it on the open line, very slowly, which is not how he does things.": "", // 7 · receipt · note
    "\"Received: one racing ship, in fair condition. One guest, in very good condition.\"": "", // 7 · receipt · ivo
    "The enormous ship stops firing.": "", // 7 · receipt · note
    "A receipt is a receipt.": "", // 7 · receipt · corvane
    "Seven capsules come out of the hold, slowly, in a line. Somebody has put a blanket on each one.": "", // 7 · receipt · note
    "One, two…": "", // 7 · receipt · hask
    "He doesn't go on counting. He is smelling them.": "", // 7 · receipt · note
    "They are all here.": "", // 7 · receipt · hask
    "There have been seven plates on the table since the day he came aboard. Tonight they get used.": "", // 7 · receipt · note
    "One capsule comes out of the hold, slowly. Somebody has put a blanket on it.": "", // 7 · receipt · note
    "Ivo presses his face against the glass.": "", // 7 · receipt · note
    "Hey. Hey, you came in last.": "", // 7 · receipt · ivo
    "He laughs. It isn't laughter.": "", // 7 · receipt · note
    "I'm paying.": "", // 7 · receipt · ivo
    "Then he lets the others go. The ones that nobody has asked for.": "", // 7 · release · note
    "I'm carrying rather too much. I beg you to excuse me.": "", // 7 · release · corvane
    "They go one way. He goes the other.": "", // 7 · release · note
    "They've got the light on! He left them with the light *on*!": "", // 7 · release · kai
    "If he gets away, tomorrow he cuts another one. And the day after, another. We don't see those either, {K}. We never see those.": "", // 7 · release · juno
    "Thank you. They weighed a great deal.": "", // 7 · picked · corvane
    "Perhaps he was talking about something else. He is gone.": "", // 7 · picked · note
    "One of the capsules opens from the inside. Lilac crystal, and more eyes than you would expect. They look at every light on the panel, one at a time.": "", // 7 · picked · note
    "Thank you for coming back for us.": "", // 7 · picked · thread
    "We haven't gone anywhere yet.": "", // 7 · picked · kai
    "Ah. You will have.": "", // 7 · picked · thread
    "One of the capsules opens from the inside. Two long antennae, and a lens over one eye. She goes past everybody without saying hello.": "", // 7 · picked · note
    "Ooh, look at you. Who did this to you, eh?": "", // 7 · picked · tikka
    "She was asking the engine.": "", // 7 · picked · note
    "Eleven.": "", // 7 · picked · fourteen
    "Then eleven more plates.": "", // 7 · picked · hask
    "The capsules stay behind. They go out, very far away, one by one.": "", // 7 · chased · note
    "Nobody had asked.": "", // 7 · chased · note
    "Hask takes off his apron. He folds it, and he puts it away.": "", // 7 · chased · note
    "May I defend myself?": "", // 7 · defend · corvane
    "Corvane's bridge. Wood, bronze, and a table laid for thirty-two, with its napkins. Nobody has used it. On the wall, thirty-two names of ships, by date.": "", // 7 · tea · note
    "I would offer you something. I have nothing but tea.": "", // 7 · tea · corvane
    "Who were they?": "", // 7 · tea · juno
    "My fleet. They followed a voice.": "", // 7 · tea · corvane
    "He sets out the cups.": "", // 7 · tea · note
    "I arrived the next day. I looked through a porthole. They were all very still. I made out the report. I wrote \"no survivors,\" I signed it, and I started picking up, because somebody has to pick up.": "", // 7 · tea · corvane
    "The tea runs over the edge of the cup. He goes on pouring.": "", // 7 · tea · note
    "I was on the ninth hull when one of them moved.": "", // 7 · tea · corvane
    "Nobody says anything. He puts the lid back on the teapot.": "", // 7 · tea · note
    "And why don't you wake them up?": "", // 7 · tea · kai
    "And what do I tell them?": "", // 7 · tea · corvane
    "{J} doesn't look up from the table.": "", // 7 · tea · note
    "He can't stay here on his own, with the table laid.": "", // 7 · tea · kai
    "There are people on board who lost their own because of this. Who explains it to them? You?": "", // 7 · tea · juno
    "Get your coat. You're going to have to talk to them.": "", // 7 · tea · answer
    "Come with us. And bring the cups.": "", // 7 · tea · answer
    "Stay with them. Wake them up.": "", // 7 · tea · answer
    "They're yours. You wake them up.": "", // 7 · tea · answer
    "He is carrying the report, folded. At the table, {OTHER} reads it out loud. Name by name. Thirty-two.": "", // 7 · tea · note
    "Present.": "", // 7 · tea · corvane
    "He says it himself, for each of them. By the twentieth nobody can hear him.": "", // 7 · tea · note
    "\"*Constancy*.\"": "", // 7 · tea · juno
    "Afterwards he does the dishes. The plates, the glasses and everybody's cups. He counts them twice.": "", // 7 · tea · note
    "How many do you make it?": "", // 7 · tea · fourteen
    "Thirty-two.": "", // 7 · tea · corvane
    "There are not thirty-two of us.": "", // 7 · tea · fourteen
    "In the morning, perhaps. When I've cleared up.": "", // 7 · tea · corvane
    "You can see him through the window as you leave. He is standing in front of the first capsule, with his hand on the catch. He doesn't move it. He doesn't take it away either.": "", // 7 · tea · note
    "The way out is all the way down. Somebody has got here before us.": "", // 7 · thorns · fourteen
    "Thorns, from wall to wall. They draw aside before you reach them. They brush the left wing, where one of them already is, like somebody checking something.": "", // 7 · thorns · note
    "Thorns, from wall to wall.": "", // 7 · thorns · note
    "The noise goes to the door.": "", // 7 · thorns · sorrel
    "Are you helping us or getting in our way?": "", // 7 · thorns · kai
    "I close it. It's what I do.": "", // 7 · thorns · sorrel
    "Thorns, from wall to wall, with a gap in the middle. It looks as if somebody had stopped halfway.": "", // 7 · thorns · note
    "It is closed from this side. Whoever closed it is *in here*.": "", // 7 · thorns · fourteen
    "What is that noise?": "", // 7 · near · okoro
    "A heart. Seventy-two beats a minute.": "", // 7 · near · fourteen
    "The one we are in.": "", // 7 · near · fourteen
    "Listen. It swallowed us. It hasn't *done* anything to us.": "", // 7 · heart · kai
    "It swallowed a station.": "", // 7 · heart · juno
    "Yeah. With the light on.": "", // 7 · heart · kai
    "It lets you go. On your way out, it coughs. Three more capsules come out. They have no name on them.": "", // 7 · spared · note
    "Three. In very good condition.": "", // 7 · spared · fourteen
    "It stops. The red light stops with it. The silence is much larger than the room was.": "", // 7 · killed · note
    "It has stopped, behind us.": "", // 7 · killed · celestia
    "Who has?": "", // 7 · killed · me
    "The other one. It is with her. I don't know if it's eating.": "", // 7 · killed · celestia
    "She closes her eyes.": "", // 7 · killed · note
    "Nobody has laid the table for a meal, and yet the galley is empty and there are sixteen plates on it, because somebody has put them out anyway. Everybody has had dinner wherever they were.": "", // 7 · plates · note
    "Dinner was ready at 14:27. I wish to report that it is still ready.": "", // 7 · plates · fourteen
    "Okoro goes through the ship with the strip in her hand. She doesn't ask anything. She stops at the door of the bridge.": "", // 7 · letters · note
    "There is a boat drawn in the mist on a window.": "", // 7 · letters · note
    "There is the shower schedule, with \"Marrow\" written twice and corrected once.": "", // 7 · letters · note
    "There is Fourteen, writing the log in square letters.": "", // 7 · letters · note
    "She compares them. It doesn't take her any time at all.": "", // 7 · letters · note
    "I've been looking for this for a shift a hundred years long.": "", // 7 · letters · okoro
    "So now what?": "", // 7 · letters · kai
    "And now what?": "", // 7 · letters · fourteen
    "Now I'd like to know whether they did the right thing.": "", // 7 · letters · okoro
    "She stays on her feet, next to the empty chair.": "", // 7 · letters · note
    "I closed a door once, and I was told I'd done the right thing. It was no use to me. I was told by people who weren't there.": "", // 7 · letters · okoro
    "What would you do?": "", // 7 · letters · kai
    "Count them.": "", // 7 · letters · okoro
    "She hands over the strip.": "", // 7 · letters · note
    "Before. Not after.": "", // 7 · letters · okoro
    "The ship, with the lights off. You are on the bridge. {OTHER} is in the hold, with the box.": "", // 7 · line · note
    "Yeah. I know. I know.": "", // 7 · line · kai
    "He runs a hand over his face.": "", // 7 · line · note
    "Tell her.": "", // 7 · line · kai
    "It changes faces. Now it is wearing {J}'s. She is embarrassed.": "", // 7 · line · note
    "{K}, about before. No.": "", // 7 · line · devourer
    "{K}. About before. No.": "", // 7 · line · devourer
    "{K} looks at the visor. He looks at the door.": "", // 7 · line · note
    "Fourteen. When did she say that?": "", // 7 · line · kai
    "Nine minutes ago. In the hold. To the wall. She is on her fourth version.": "", // 7 · line · fourteen
    "One of them is his.": "", // 7 · line · juno
    "It changes faces. Now it is wearing {K}'s, and he isn't smiling.": "", // 7 · line · note
    "Old girl, you tell her. It comes out wrong when I do it.": "", // 7 · line · devourer
    "And then its own, that isn't anybody's. It takes a little longer than usual to go dark.": "", // 7 · line · note
    "{J} goes on looking at the visor until it goes dark.": "", // 7 · line · note
    "Fourteen. Who did he say that to?": "", // 7 · line · juno
    "To the engine. Nine minutes ago. The engine has not said anything.": "", // 7 · line · fourteen
    "I was going to tell you myself.": "", // 7 · line · fourteen
    "It stays there for the whole twenty seconds. It goes dark.": "", // 7 · line · note
    "Celestia is in the corridor, sitting on the floor next to the intercom. Nobody has seen her.": "", // 7 · goodnight · note
    "Good night.": "", // 7 · goodnight · celestia
    "The intercom makes a very small noise.": "", // 7 · goodnight · note
    "Fourteen was at the corner.": "", // 7 · goodnight · note
    "It is answering you.": "", // 7 · goodnight · fourteen
    "When it hangs up, it doesn't hang up right away. It stays for a moment, waiting, just in case.": "", // 7 · goodnight · celestia
    "She gets up, and smooths her cape.": "", // 7 · goodnight · note
    "I have written one letter a year, and I haven't sent any. I know what that moment is.": "", // 7 · goodnight · celestia
    "Does it make a noise?": "", // 7 · goodnight · fourteen
    "Very little.": "", // 7 · goodnight · celestia
    "Are you going to write it down?": "", // 7 · goodnight · celestia
    "Fourteen looks at the notebook. He closes it.": "", // 7 · goodnight · note
    "There is no next call. The red ship reaches the bottom. Ahead is the last door. It has no lock and no sign, and it doesn't ask for anything. It is ajar, and light is coming through the crack.": "", // 7 · door · note
    "Something can be heard.": "", // 7 · door · note
    "At first it sounds like rain. It isn't rain. It is voices. Thousands, millions. Somebody laughs. Somebody asks where the keys are. Somebody says to buy bread.": "", // 7 · door · note
    "They haven't heard so many people talking at once since all this began.": "", // 7 · door · note
    "They don't know anything.": "", // 7 · door · juno
    "It is 14:26.": "", // 7 · door · fourteen
    "14:27. How many?": "", // 7 · backokoro · okoro
    "Good. All of them. Again.": "", // 7 · backokoro · okoro
    "That was a very dignified ending. I speak as a professional.": "", // 7 · backcorvane · corvane
    "That one doesn't count. We were winning.": "", // 7 · backivo · ivo
    "It is 14:27. You are still angry. That has not gone back.": "", // 7 · backfourteen · fourteen
    "It is 14:27. We are in a place that is called a place, period.": "", // 7 · backany · fourteen
    "The inside of a mouth. This is where all the roads fold up: above there is a sea, below, a piece of the belt, and to one side, very far away, a dock with its lights on.": "", // 8 · minute · note
    "And voices. The entire network, out loud.": "", // 8 · minute · note
    "It's 14:26.": "", // 8 · minute · juno
    "And how long have we got?": "", // 8 · minute · kai
    "One minute.": "", // 8 · minute · fourteen
    "One *minute*?!": "", // 8 · minute · kai
    "It has been like that since we came in. It is very long in here.": "", // 8 · minute · fourteen
    "Fine?": "", // 8 · minute · network
    "Fine. You?": "", // 8 · minute · network
    "Fine.": "", // 8 · minute · network
    "No, the key's under the flowerpot. The *other* flowerpot.": "", // 8 · minute · network
    "And buy bread.": "", // 8 · minute · network
    "I told them that the most sent message in the galaxy was \"fine.\"": "", // 8 · minute · vashti
    "She doesn't look for the book.": "", // 8 · minute · note
    "I had never heard anybody say it.": "", // 8 · minute · vashti
    "Was it always like this?": "", // 8 · minute · linden
    "Was what?": "", // 8 · minute · kai
    "The noise.": "", // 8 · minute · linden
    "{K} doesn't know what to answer. He had never noticed that there was any noise.": "", // 8 · minute · note
    "One of the voices is familiar.": "", // 8 · dated · note
    "The two of them go very still.": "", // 8 · dated · note
    "That's us.": "", // 8 · dated · kai
    "We're on the dock. We're about to go in.": "", // 8 · dated · juno
    "Don't go in!": "", // 8 · dated · kai
    "He grabs the microphone. He grabs it upside down.": "", // 8 · dated · note
    "Hey! You two! Don't go into the gate! Into *any* gate!": "", // 8 · dated · kai
    "For a general warning, a report has to be filled in.": "", // 8 · dated · fourteen
    "Then fill it in!": "", // 8 · dated · kai
    "\"Fault in the gates. The entire network.\"": "", // 8 · dated · fourteen
    "He writes fast. He sends it.": "", // 8 · dated · note
    "It has arrived.": "", // 8 · dated · fourteen
    "It is on file as rejected.": "", // 8 · dated · fourteen
    "Because of the date.": "", // 8 · dated · juno
    "A fault cannot be reported before it happens.": "", // 8 · dated · fourteen
    "Okoro has come out of the galley. She has the cup in her hand.": "", // 8 · dated · note
    "I received that report.": "", // 8 · dated · okoro
    "At 14:19. It had no sender. The gates were logging faults that hadn't happened yet.": "", // 8 · dated · okoro
    "Her voice is the one she had that day.": "", // 8 · dated · note
    "I read it out loud to the whole sector.": "", // 8 · dated · okoro
    "And did it do any good?": "", // 8 · dated · juno
    "Six hundred ships didn't go in.": "", // 8 · dated · okoro
    "Six hundred ships heard half of it.": "", // 8 · dated · okoro
    "{ME} looks at the floor.": "", // 8 · dated · note
    "And us?": "", // 8 · dated · kai
    "You two were on an exploding dock.": "", // 8 · dated · okoro
    "In the corner of the visor there is a notice that has been there since the first day. Nobody has taken it down.": "", // 8 · callback · note
    "HASK. \"CALL ME AFTER THE GATE.\"": "", // 8 · callback · note
    "1 MISSED CALL. HASK.": "", // 8 · callback · note
    "{K} lowers his voice.": "", // 8 · callback · note
    "{J}. There's a network.": "", // 8 · callback · kai
    "It rings. Once. Twice.": "", // 8 · callback · note
    "Hask is in the doorway, with his apron on. Nobody has ever moved so slowly on this ship.": "", // 8 · callback · note
    "He's next to the radio.": "", // 8 · callback · hask
    "How do you…? Right.": "", // 8 · callback · kai
    "He's just put out two plates. He's wiped his hands. He's going to say you're late.": "", // 8 · callback · hask
    "Does he pick up?": "", // 8 · callback · juno
    "Hask looks at his right hand. He opens it, and he closes it.": "", // 8 · callback · note
    "I woke up with my hand on the receiver. I thought it was from waiting.": "", // 8 · callback · hask
    "I was picking it up.": "", // 8 · callback · hask
    "He always picks up.": "", // 8 · callback · kai
    "It goes on ringing, very low, under everything else.": "", // 8 · callback · note
    "The notice stays in the corner.": "", // 8 · callback · note
    "Leave it. What were we going to say to him?": "", // 8 · callback · me
    "The bridge. The two chairs. They both sit down, because somebody has to fly.": "", // 8 · together · note
    "How long had you known?": "", // 8 · together · kai
    "Since the first day.": "", // 8 · together · juno
    "Me too.": "", // 8 · together · kai
    "You can hear the network. Somebody, somewhere, is laughing at a very bad joke.": "", // 8 · together · note
    "And why didn't you tell me?": "", // 8 · together · kai
    "Because you were going to tell me it was nothing. Why didn't you?": "", // 8 · together · juno
    "Because you were going to ask me how much.": "", // 8 · together · kai
    "{K} opens his jacket. Between the lining and the cloth, behind the button that is a different color, there is a piece of paper folded in eight. The folds have nearly worn through.": "", // 8 · together · note
    "{K} opens his jacket. Between the lining and the cloth, where the button is missing, there is a piece of paper folded in eight. The folds have nearly worn through.": "", // 8 · together · note
    "I tore it out of the file. Before anybody else could read it.": "", // 8 · together · kai
    "INSPECTION. FAULT: MINOR. — {J} Marrow.": "", // 8 · together · note
    "{J} looks at it. She looks at her brother. She gets up, opens the chart drawer, takes the bottom out of the drawer and, from underneath it, a strip of paper.": "", // 8 · together · note
    "04:10. ALARM. 40 SECONDS. SILENCED BY HAND.": "", // 8 · together · note
    "I wiped it from the log. I kept the copy.": "", // 8 · together · juno
    "I don't know why I kept the copy.": "", // 8 · together · juno
    "You put down that it never went off.": "", // 8 · together · kai
    "I put down that it wasn't on file.": "", // 8 · together · juno
    "The two pieces of paper, side by side, on top of the panel.": "", // 8 · together · note
    "That's been in my jacket for six years.": "", // 8 · together · kai
    "I've washed it for you. Twelve times.": "", // 8 · together · juno
    "…And what did you think it was?": "", // 8 · together · kai
    "I knew what it was.": "", // 8 · together · juno
    "She dries her face with her sleeve.": "", // 8 · together · note
    "I washed it carefully.": "", // 8 · together · juno
    "Fourteen has been in the doorway for a while. He has something in his hand.": "", // 8 · together · note
    "May I?": "", // 8 · together · fourteen
    "He puts the two sheets together, lines up the edges with great care, and staples them.": "", // 8 · together · note
    "There. It is a form with two signatures.": "", // 8 · together · fourteen
    "He looks at it.": "", // 8 · together · note
    "Number twelve. It was withdrawn because, when something went wrong, nobody knew which of the two to call.": "", // 8 · together · fourteen
    "And which one were they supposed to call?": "", // 8 · together · juno
    "I would have called both.": "", // 8 · together · fourteen
    "They fly. They tell each other what is needed.": "", // 8 · apart · note
    "Got it.": "", // 8 · apart · me
    "You get up to make coffee, and when you come back there is a folded piece of paper on your chair. {OTHER} isn't there.": "", // 8 · apart · note
    "And underneath, in pencil: it wasn't on file anywhere. you can throw it away now.": "", // 8 · apart · note
    "And underneath, in pencil: nobody's read it. only me. sorry.": "", // 8 · apart · note
    "Fourteen is in the doorway, with the stapler. He looks at the empty chair. He puts it away.": "", // 8 · apart · note
    "I am next door.": "", // 8 · nextdoor · contact
    "We know.": "", // 8 · nextdoor · me
    "I have spent years looking for whoever signed that. I followed that signature through every archive I found. It cost me…": "", // 8 · nextdoor · contact
    "He doesn't say how much.": "", // 8 · nextdoor · note
    "I wanted to ask them why they did it.": "", // 8 · nextdoor · contact
    "You have not signed yet. I cannot ask you.": "", // 8 · nextdoor · contact
    "His ears go down.": "", // 8 · nextdoor · note
    "And I have realized that I do not need to anymore.": "", // 8 · nextdoor · contact
    "You can open it. I looked the other way for a while, so that you would not say that I do not trust you.": "", // 8 · nextdoor · contact
    "Her name is Nyx. Tell her that we have varnished the chair.": "", // 8 · nextdoor · contact
    "It opens. She yawns, with a great many teeth. She looks at the visor.": "", // 8 · nextdoor · note
    "And who's that, all stiff? He's got the clasp on backward.": "", // 8 · nextdoor · nyx
    "Yes. I know.": "", // 8 · nextdoor · contact
    "Nobody has ever seen him so sad, or so happy.": "", // 8 · nextdoor · note
    "Fourteen has the notebook open at the first page. He picks up the intercom of the whole ship.": "", // 8 · roll · note
    "Crew list. It is not to count you. It is that I want to hear you.": "", // 8 · roll · fourteen
    "Before that. Is there something you two want to tell us?": "", // 8 · roll · hask
    "It will be in the log. In the gap.": "", // 8 · roll · fourteen
    "I've left the soup on low. Don't be long.": "", // 8 · roll · hask
    "Hask. …I said it louder.": "", // 8 · roll · fourteen
    "To the engine.": "", // 8 · roll · note
    "*Now*, honey. All of it.": "", // 8 · roll · tikka
    "She realizes that they can hear her.": "", // 8 · roll · note
    "…The whole inventory, I mean.": "", // 8 · roll · tikka
    "Tikka. …I said it louder.": "", // 8 · roll · fourteen
    "I'm going in front. And this time I'm looking back.": "", // 8 · roll · ivo
    "Ivo.": "", // 8 · roll · fourteen
    "Ivo. …I said it louder.": "", // 8 · roll · fourteen
    "Congratulations.": "", // 8 · roll · thread
    "Sorry. Good luck.": "", // 8 · roll · thread
    "Seventh Thread.": "", // 8 · roll · fourteen
    "Seventh Thread. …I said it louder.": "", // 8 · roll · fourteen
    "I've opened the lantern. One seed. Breathe.": "", // 8 · roll · linden
    "Linden.": "", // 8 · roll · fourteen
    "Linden. …I said it louder.": "", // 8 · roll · fourteen
    "It's on the house. Don't make me say it twice.": "", // 8 · roll · odile
    "Odile.": "", // 8 · roll · fourteen
    "Odile. …I said it louder.": "", // 8 · roll · fourteen
    "Behind me.": "", // 8 · roll · bram
    "Bram. …I said it louder.": "", // 8 · roll · fourteen
    "I'm afraid. Half of it is yours. It's bearable.": "", // 8 · roll · caelis
    "Caelis.": "", // 8 · roll · fourteen
    "Caelis. …I said it louder.": "", // 8 · roll · fourteen
    "I don't know what's going to happen.": "", // 8 · roll · lisa
    "I have no *idea*!": "", // 8 · roll · lisa
    "Lisa Park.": "", // 8 · roll · fourteen
    "Lisa Park. …I said it louder.": "", // 8 · roll · fourteen
    "I have no source for this. I say it all the same: you can do it.": "", // 8 · roll · vashti
    "Vashti.": "", // 8 · roll · fourteen
    "Vashti. …I said it louder.": "", // 8 · roll · fourteen
    "I'll touch it.": "", // 8 · roll · setsu
    "Setsu.": "", // 8 · roll · fourteen
    "Setsu. …I said it louder.": "", // 8 · roll · fourteen
    "You are going to get out of here.": "", // 8 · roll · eventide
    "He doesn't add \"probably.\"": "", // 8 · roll · note
    "Eventide.": "", // 8 · roll · fourteen
    "Eventide. …I said it louder.": "", // 8 · roll · fourteen
    "Protection granted. No form.": "", // 8 · roll · imani
    "Imani.": "", // 8 · roll · fourteen
    "Imani. …I said it louder.": "", // 8 · roll · fourteen
    "Excellencies, no! *Friends!* I am scared to death.": "", // 8 · roll · leandro
    "Leandro.": "", // 8 · roll · fourteen
    "Leandro. …I said it louder.": "", // 8 · roll · fourteen
    "Going.": "", // 8 · roll · varga
    "Varga.": "", // 8 · roll · fourteen
    "Varga. …I said it louder.": "", // 8 · roll · fourteen
    "I've opened a box. *One.* I'll tell you later.": "", // 8 · roll · nyx
    "Nyx.": "", // 8 · roll · fourteen
    "Nyx. …I said it louder.": "", // 8 · roll · fourteen
    "Could we all be quiet for a moment, please? It's listening.": "", // 8 · roll · celestia
    "Celestia.": "", // 8 · roll · fourteen
    "Celestia. …I said it louder.": "", // 8 · roll · fourteen
    "She looks at them, one by one.": "", // 8 · roll · note
    "Captain Okoro.": "", // 8 · roll · fourteen
    "Captain Okoro. …I said it louder.": "", // 8 · roll · fourteen
    "Linden and Setsu have gone down to the same deck. Neither of them says that they are going together.": "", // 8 · roll · note
    "Bram and Vashti have gone down to the same deck. Neither of them says that they are going together.": "", // 8 · roll · note
    "Odile and Eventide have gone down to the same deck. Neither of them says that they are going together.": "", // 8 · roll · note
    "Bram and Imani have gone down to the same deck. Neither of them says that they are going together.": "", // 8 · roll · note
    "Setsu? …Setsu.": "", // 8 · roll · linden
    "Ma'am? …Ma'am.": "", // 8 · roll · bram
    "Eventide? …Sit down where I can see you, at least.": "", // 8 · roll · odile
    "Miss Imani? …Miss.": "", // 8 · roll · bram
    "You can hear it all the way down the corridor. Nobody answers.": "", // 8 · roll · note
    "The last name is his own.": "", // 8 · roll · note
    "The airlock beeps. There is a capsule stuck to the hull. The last one, the one they have been dragging along without knowing it since the throat. The ship has air for the ones it carries.": "", // 8 · airlock · note
    "FULL CAPACITY. CLOSING.": "", // 8 · airlock · airlock
    "Fourteen is next to the door. Exactly where he was the other time.": "", // 8 · airlock · note
    "Okoro's hand stops the door. The door pushes. Okoro pushes harder.": "", // 8 · airlock · note
    "On whose authority is this being closed?": "", // 8 · airlock · okoro
    "PROTOCOL FOUR. CAPTAIN OKORO.": "", // 8 · airlock · airlock
    "It is repealed.": "", // 8 · airlock · okoro
    "Her sleeve has torn.": "", // 8 · airlock · note
    "Let them in.": "", // 8 · airlock · okoro
    "Fourteen pulls the capsule inside. There is no room. There is room.": "", // 8 · airlock · note
    "How many are we now?": "", // 8 · airlock · okoro
    "He thinks about it.": "", // 8 · airlock · note
    "I do not know. I was not counting them.": "", // 8 · airlock · fourteen
    "Nobody says who is in it. It isn't her. Fourteen looks, just in case, and tucks the blanket in well.": "", // 8 · airlock · note
    "Don't hurt it.": "", // 8 · record · celestia
    "Forgive me. I know it can't be helped. I wanted it on record.": "", // 8 · record · celestia
    "It doesn't burst. It stops.": "", // 8 · still · note
    "And so does the network. Half a second, the way a lot of people who are talking go quiet at the same time without having agreed on it.": "", // 8 · still · note
    "Did we kill it?": "", // 8 · still · kai
    "It is holding its breath.": "", // 8 · still · fourteen
    "Red scales, a crown of spines and yellow eyes. In color. It had never come out in color.": "", // 8 · color · note
    "It's *on board*.": "", // 8 · color · juno
    "Nobody turns around. There is one plate too many in the galley. Hask puts it out every night. Nobody has ever asked who it is for.": "", // 8 · color · note
    "Nobody turns around. There is one plate too many in the galley. {K} puts it out every night. Nobody has ever asked who it is for.": "", // 8 · color · note
    "It takes a long time to speak. It isn't wearing anybody's face.": "", // 8 · color · note
    "Can it be interrupted safely?": "", // 8 · color · devourer
    "{K} hardly moves his lips.": "", // 8 · color · note
    "Nobody's ever said that.": "", // 8 · color · kai
    "No. It is not on file.": "", // 8 · color · fourteen
    "And then, on the emergency channel, a voice. No picture. It is elderly, it is tired, and it asks for things politely.": "", // 8 · color · note
    "This is Aurelius Magnus. Whoever you may be: can it be interrupted safely?": "", // 8 · color · aurelius
    "{J} answers very low.": "", // 8 · color · note
    "{J}.": "", // 8 · color · kai
    "Give me a second.": "", // 8 · color · juno
    "She puts her hand on the glass of the visor. On the other side, slowly, a claw appears. They don't quite touch. What there is in between is a very thin piece of glass.": "", // 8 · color · note
    "It isn't lying. It has no words of its own to lie with.": "", // 8 · color · celestia
    "The visor goes dark.": "", // 8 · color · note
    "The last door is two doors. One next to the other. Behind one of them you can hear everybody. Behind the other you can't hear anything.": "", // 8 · waiting · note
    "There are people waiting.": "", // 8 · waiting · note
    "You have arrived. Close it.": "", // 8 · waiting · sorrel
    "What was the fence of your garden like?": "", // 8 · waiting · linden
    "High. Of thorn.": "", // 8 · waiting · sorrel
    "My daughter plants it.": "", // 8 · waiting · sorrel
    "My teacher used to say that there was a gap at the bottom, on the outside. That the roots came out that way. That somebody watered them from inside, at night, without anybody seeing.": "", // 8 · waiting · linden
    "Sorrel doesn't answer.": "", // 8 · waiting · note
    "They took.": "", // 8 · waiting · linden
    "She holds up the lantern. There is an open seed inside.": "", // 8 · waiting · note
    "It wasn't many of them. They left on foot. Those are my people.": "", // 8 · waiting · linden
    "…I have to…": "", // 8 · waiting · sorrel
    "Her hands are no use to her.": "", // 8 · waiting · note
    "There is a garden. Outside.": "", // 8 · waiting · sorrel
    "There are a lot of them.": "", // 8 · waiting · linden
    "One of the two buds opens. It is red on the outside and white on the inside. Sorrel doesn't notice. Everybody else does.": "", // 8 · waiting · note
    "There was another way.": "", // 8 · waiting · sorrel
    "No, sprout. There wasn't.": "", // 8 · waiting · linden
    "But she left a gap.": "", // 8 · waiting · linden
    "There is also the biggest ship that Corvane has ever built. It is missing a piece, right in the middle.": "", // 8 · waiting · note
    "Good afternoon. It is to hold it. Open, naturally.": "", // 8 · waiting · corvane
    "He points at the hole.": "", // 8 · waiting · note
    "Your box was going to go there. I am not asking you for it anymore.": "", // 8 · waiting · corvane
    "And what are you going to put in?": "", // 8 · waiting · juno
    "Myself. It doesn't close as well, but it is only for a while.": "", // 8 · waiting · corvane
    "There is also the biggest ship that Corvane has ever built. It has followed him here with nobody on board. It is missing a piece, right in the middle.": "", // 8 · waiting · note
    "I should like to go at the anchor. I am on the list there.": "", // 8 · waiting · corvane
    "And there are more ships. Seven, twenty. With their lights on and their hulls patched. They have followed the light on the left.": "", // 8 · waiting · note
    "Who are they?": "", // 8 · waiting · kai
    "They are not on file. They came along behind.": "", // 8 · waiting · fourteen
    "Two portals. The last ones. Everybody is looking at the two of them.": "", // 8 · last · note
    "I'm hungry in both places.": "", // 8 · last · hask
    "For the first time I don't know what you're going to choose. I love it.": "", // 8 · last · lisa
    "Count them first.": "", // 8 · last · okoro
    "Give me one good order. Just the one.": "", // 8 · last · bram
    "…I'd rather not say.": "", // 8 · last · eventide
    "I want to take them home. These ones. The ones who've washed the dishes.": "", // 8 · last · juno
    "She counts them with her finger, and gets it wrong, and doesn't correct it.": "", // 8 · last · note
    "I don't care about the number. Open the door.": "", // 8 · last · juno
    "The ones in there, talking. The ones I can't see.": "", // 8 · last · kai
    "He swallows.": "", // 8 · last · note
    "There's a lot of them, right? Yours. The ones you always say.": "", // 8 · last · kai
    "Turn it off.": "", // 8 · last · kai
    "I'm staying.": "", // 8 · last · juno
    "I'm going home.": "", // 8 · last · kai
    "{OTHER} already has the helmet on.": "", // 8 · last · note
    "I'm on my way.": "", // 8 · murmur1 · network
    "You're still in the shower.": "", // 8 · murmur1 · network
    "Did you turn off the light?": "", // 8 · murmur2 · network
    "I think so.": "", // 8 · murmur2 · network
    "Happy birthday.": "", // 8 · murmur3 · network
    "That was yesterday.": "", // 8 · murmur3 · network
    "Happy yesterday.": "", // 8 · murmur3 · network
    "Can you hear me?": "", // 8 · murmur5 · network
    "Yes. Can you hear me?": "", // 8 · murmur5 · network
    "No, you hang up.": "", // 8 · murmur6 · network
    "14:26! Again! Great!": "", // 8 · backkai · kai
    "Again. All of them. Don't make me bring the number down.": "", // 8 · backokoro · okoro
    "You are going to get out. I've already said it. Don't make me repeat it, it cost me a lot.": "", // 8 · backeventide · eventide
    "I didn't see that coming either.": "", // 8 · backlisa · lisa
    "There is one minute left. There is always one minute left.": "", // 8 · backany · fourteen
    "There is a corridor of light, with a great many ways out, and a date over each one.": "", // 8 · open · note
    "Year 10. Year 60. Year 88. They are yours.": "", // 8 · open · fourteen
    "He says it to the others.": "", // 8 · open · note
    "I do not know how long it stays open.": "", // 8 · open · fourteen
    "Who's holding it?": "", // 8 · open · juno
    "I am, if you don't mind.": "", // 8 · open · corvane
    "He has put on his good gloves.": "", // 8 · open · note
    "Go through. Slowly, please. No pushing. There is enough for everybody.": "", // 8 · open · corvane
    "His ship fits into the frame. It creaks. He is saying names of ships under his breath, by date. He knows all of them.": "", // 8 · open · note
    "The red ship is. Sideways across the door, with the engines in reverse.": "", // 8 · open · note
    "Hold on, old girl. Hold on a bit longer. There's a lot of them.": "", // 8 · open · kai
    "Each one goes to their own year. Nobody makes a speech.": "", // 8 · open · note
    "Water it when you remember to. And when you don't remember to, water it.": "", // 8 · byeone · linden
    "She leaves a cup with soil in it, and a very small leaf.": "", // 8 · byeone · note
    "Linden has already gone through, without saying anything.": "", // 8 · byeone · note
    "How much do I owe you?": "", // 8 · byeone · odile
    "Nobody answers.": "", // 8 · byeone · note
    "No. Don't tell me.": "", // 8 · byeone · odile
    "She leaves the key that wasn't for sale.": "", // 8 · byeone · note
    "Odile has already gone through, without saying anything.": "", // 8 · byeone · note
    "Give me an order, Captain.": "", // 8 · byeone · bram
    "Go home. And when they tell you to fire, sit down.": "", // 8 · byeone · me
    "At once.": "", // 8 · byeone · bram
    "He leaves the list.": "", // 8 · byeone · note
    "I know them by heart.": "", // 8 · byeone · bram
    "Bram has already gone through, without saying anything.": "", // 8 · byeone · note
    "This is a page that I tore out myself. Source: me. Publish it.": "", // 8 · byeone · vashti
    "She leaves the page that was missing from her book.": "", // 8 · byeone · note
    "Vashti has already gone through, without saying anything.": "", // 8 · byeone · note
    "Setsu looks at one of them.": "", // 8 · byeone · note
    "She looks at the other one.": "", // 8 · byeone · note
    "She doesn't say anything else. She had never called them by their names.": "", // 8 · byeone · note
    "She leaves a drawing in pencil: two chairs, to scale.": "", // 8 · byeone · note
    "Setsu has already gone through, without saying anything.": "", // 8 · byeone · note
    "Eventide has already said goodbye. This morning, at breakfast. Nobody understood why he was crying.": "", // 8 · byeone · note
    "He leaves a chair, with its back a little singed.": "", // 8 · byeone · note
    "Eventide has already gone through, without saying anything.": "", // 8 · byeone · note
    "I haven't written down where you live.": "", // 8 · byeone · imani
    "She leaves an empty folder.": "", // 8 · byeone · note
    "Imani has already gone through, without saying anything.": "", // 8 · byeone · note
    "It has been…": "", // 8 · byetwo · leandro
    "He looks for a beautiful word. He doesn't find one. He hugs the two of them. He does it terribly.": "", // 8 · byetwo · note
    "He leaves an epaulette. He has sewn it onto {K}'s jacket, crooked.": "", // 8 · byetwo · note
    "Leandro has already gone through, without saying anything.": "", // 8 · byetwo · note
    "I'm leaving.": "", // 8 · byetwo · varga
    "It wasn't a question. Varga realizes it at the door, and keeps walking.": "", // 8 · byetwo · note
    "On the hook in the shower there is a little tag, number one hundred and twelve.": "", // 8 · byetwo · note
    "Varga has already gone through, without saying anything.": "", // 8 · byetwo · note
    "Don't look at what's inside.": "", // 8 · byetwo · nyx
    "She leaves a small box, closed. It has a label on it. \"It is for you.\"": "", // 8 · byetwo · note
    "Nyx has already gone through, without saying anything.": "", // 8 · byetwo · note
    "I'll say all of it, for once. I am going to miss you both very much.": "", // 8 · byetwo · celestia
    "She leaves a letter. It is blank.": "", // 8 · byetwo · note
    "I'm coming with you.": "", // 8 · byetwo · caelis
    "It's a hundred and three years.": "", // 8 · byetwo · celestia
    "That way you don't have to spend them waiting for me.": "", // 8 · byetwo · caelis
    "I already spent them.": "", // 8 · byetwo · celestia
    "Then I won't tell you a thing.": "", // 8 · byetwo · caelis
    "He takes the box of letters from her.": "", // 8 · byetwo · note
    "I have a lot to read.": "", // 8 · byetwo · caelis
    "She leaves a hundred and three letters, and one that is blank.": "", // 8 · byetwo · note
    "Celestia has already gone through, without saying anything.": "", // 8 · byetwo · note
    "Goodbye!": "", // 8 · byetwo · lisa
    "She comes back in.": "", // 8 · byetwo · note
    "Sorry. It's just that I'd never said a real one.": "", // 8 · byetwo · lisa
    "She leaves the broken mug, glued back together.": "", // 8 · byetwo · note
    "Lisa has already gone through, without saying anything.": "", // 8 · byetwo · note
    "Last one through…": "", // 8 · byetwo · ivo
    "He stops. He laughs.": "", // 8 · byetwo · note
    "Never mind. You go. I'll watch.": "", // 8 · byetwo · ivo
    "He leaves what he owed. In a coin that still exists.": "", // 8 · byetwo · note
    "Ivo has already gone through, without saying anything.": "", // 8 · byetwo · note
    "Seventh Thread unties a thread from the first chair. Looks at it. Ties it to the second one.": "", // 8 · byetwo · note
    "This one holds.": "", // 8 · byetwo · thread
    "Seventh Thread has already gone through, without saying anything.": "", // 8 · byetwo · note
    "Contact doesn't go down the corridor. He is outside, forty meters away.": "", // 8 · forty · note
    "My door is the last one. I will close it myself on the way out.": "", // 8 · forty · contact
    "Will we see each other?": "", // 8 · forty · me
    "It is a hundred years from now.": "", // 8 · forty · contact
    "That isn't a no.": "", // 8 · forty · me
    "…No. It is not a no.": "", // 8 · forty · contact
    "He turns on the light on the right. For one second, both of them at once. Then he is gone.": "", // 8 · forty · note
    "The door begins to burn around the edges.": "", // 8 · burning · note
    "The network is holding it. The entire network. It is burning.": "", // 8 · burning · fourteen
    "I'm coming, I'm coming, I'm *coming*!": "", // 8 · burning · kai
    "The voices go on talking. They don't know anything.": "", // 8 · burning · note
    "The phone rings one more time. Somebody picks up. You can hear a kitchen. A chair.": "", // 8 · burning · note
    "You're l": "", // 8 · burning · kitchen
    "Fine. And y": "", // 8 · burning · network
    "All of it, at once, in the middle of a word.": "", // 8 · burning · note
    "Behind them, a long way off, in the noise, something goes from one voice to another. It doesn't find any that go on.": "", // 8 · burning · note
    "Farther away.": "", // 8 · burning · note
    "Are you…": "", // 8 · burning · devourer
    "Not anymore.": "", // 8 · burning · kai
    "The clock has made a noise as it moved. The three of them look at it. It is 14:28.": "", // 8 · dock · note
    "Dock nine, in the dark. There are people standing there with lights in their hands, looking up. An elderly woman has a phone pressed to her ear, although there is nothing to hear.": "", // 8 · dock · note
    "I was talking to my son. He's a long way away.": "", // 8 · dock · woman
    "She shows them the phone, as if there were something on it to see.": "", // 8 · dock · note
    "I asked him if he was fine, he said \"fine,\" and it went dead.": "", // 8 · dock · woman
    "The two of them look at each other. They are the only two people in the universe who know what has happened.": "", // 8 · dock · note
    "Did he have time to say \"fine\"?": "", // 8 · dock · kai
    "Then it's fine.": "", // 8 · dock · juno
    "The woman nods. She puts the phone away in her pocket, very carefully, so that it doesn't hang up.": "", // 8 · dock · note
    "And when is it coming back?": "", // 8 · dock · somebody
    "Tomorrow, for sure.": "", // 8 · dock · somebody
    "Nobody corrects them.": "", // 8 · dock · note
    "Fourteen has a form. He found it on the dock.": "", // 8 · captain · note
    "The arrival has to be registered. Name of the captain.": "", // 8 · captain · fourteen
    "They said it at the same time.": "", // 8 · captain · note
    "I will write small.": "", // 8 · captain · fourteen
    "There is a light at Hask's door. It is a candle. Inside, a table and two plates.": "", // 8 · supper · note
    "You're late.": "", // 8 · supper · hask
    "Both of you.": "", // 8 · supper · hask
    "He puts out another plate. And another one for Fourteen, who doesn't eat. And another one for Okoro, who stays on her feet until Hask points at a chair.": "", // 8 · supper · note
    "Whose is it?": "", // 8 · supper · okoro
    "Whoever sits in it.": "", // 8 · supper · hask
    "She sits down. She closes her eyes for a moment. It is the first time.": "", // 8 · supper · note
    "And Hask takes off his apron, looks at the table, pulls out the last chair, and sits down too.": "", // 8 · supper · note
    "I am missing one thing.": "", // 8 · missing · fourteen
    "He puts down the fork. He didn't know what to do with it.": "", // 8 · missing · note
    "At 14:27, the ones who were in the Veil fell asleep. Somebody put them to sleep so that they would not die.": "", // 8 · missing · fourteen
    "It was not us.": "", // 8 · missing · fourteen
    "Fourteen takes out Okoro's strip of paper and smooths it out next to the bread.": "", // 8 · missing · note
    "It is still signed.": "", // 8 · missing · fourteen
    "They look at the signature. It is a little boat.": "", // 8 · missing · note
    "They look at the signature. It is a name, with both its Rs.": "", // 8 · missing · note
    "They look at the signature. It is two words, in square handwriting.": "", // 8 · missing · note
    "Nobody says anything. In the hall, on top of the coats, is the box. It doesn't purr anymore. There is a screw on the floor beside it.": "", // 8 · missing · note
    "Nobody says anything. In the hall, on top of the coats, is the box. It doesn't purr anymore.": "", // 8 · missing · note
    "It's getting cold.": "", // 8 · missing · hask
    "And they eat.": "", // 8 · missing · note
    "On the other side there is a small room. You can't hear anything. There is a lamp, a panel with a lever, and an open channel.": "", // 8 · lever · note
    "Is this it?": "", // 8 · lever · kai
    "What were you expecting?": "", // 8 · lever · juno
    "I don't know. Something bigger.": "", // 8 · lever · kai
    "I am still here. Did you hear me? Can it be interrupted safely?": "", // 8 · lever · aurelius
    "No, sir.": "", // 8 · lever · juno
    "{K} looks at the lever. He looks at his sister.": "", // 8 · lever · note
    "But it can be done carefully.": "", // 8 · lever · kai
    "On whose authority?": "", // 8 · lever · aurelius
    "They look at each other. It has taken them the whole way here.": "", // 8 · lever · note
    "The captain's.": "", // 8 · lever · juno
    "Fourteen puts the paper on top of the panel. The two sheets, stapled. There is room underneath.": "", // 8 · print · note
    "Form number twelve. It can be written on the back.": "", // 8 · print · fourteen
    "Put that it's to be turned off.": "", // 8 · print · kai
    "\"To be turned off.\"": "", // 8 · print · fourteen
    "Put *in order*. The gates close first, and then the lights. So nobody gets caught in the middle.": "", // 8 · print · juno
    "\"In order.\"": "", // 8 · print · fourteen
    "Put that it mustn't hurt the ones who are inside.": "", // 8 · print · kai
    "The ones who are where?": "", // 8 · print · juno
    "In the Veil. The ones now, and the ones who get lost later. All the ones who fall in there, whatever year it is.": "", // 8 · print · kai
    "He is talking very fast.": "", // 8 · print · note
    "It's always 14:27 in there, right? So let them stay at 14:27. Just as they are. In the middle of the sentence. Until somebody goes and gets them.": "", // 8 · print · kai
    "He stops. He has heard himself.": "", // 8 · print · note
    "Hask. Asleep, next to the radio.": "", // 8 · print · juno
    "The miner with the patched hull.": "", // 8 · print · juno
    "The one with the seeds.": "", // 8 · print · juno
    "The one who sings. Who put them to sleep? We've been asking that the whole way.": "", // 8 · print · juno
    "The ones on board are in the doorway. None of them moves.": "", // 8 · print · note
    "Then put down that the blanket slips off a bit. I got a little cold.": "", // 8 · print · friend
    "Nobody knows whether to laugh. Everybody laughs.": "", // 8 · print · note
    "Write down the part about the blanket.": "", // 8 · print · kai
    "Leandro is reading over Fourteen's shoulder.": "", // 8 · print · note
    "This is small print.": "", // 8 · print · leandro
    "I didn't know that it was good for this too.": "", // 8 · print · leandro
    "I'm missing the number.": "", // 8 · people · okoro
    "The ones in the Veil fall asleep. The others… there are places that depend on other places. Without the network the food doesn't get there. Or the medicine. Or the heat.": "", // 8 · people · juno
    "{J} doesn't round it. She says the whole number, down to the last digit. It takes a while. You can't hear it: you can see her lips move.": "", // 8 · people · note
    "{K} listens to her to the end. It is the longest he has ever listened to anything without interrupting.": "", // 8 · people · note
    "Counted before. Not after.": "", // 8 · people · okoro
    "She stands to attention. She hadn't stood to attention for anybody.": "", // 8 · people · note
    "Captains.": "", // 8 · people · okoro
    "To be signed by whoever is in command.": "", // 8 · pen · fourteen
    "They both sign. On the same line, because there is no other. {K} draws the boat. {J} corrects one of the sails, and writes *Marrow* inside it, with both Rs.": "", // 8 · pen · note
    "Fourteen writes \"the captain\" on top, in square letters.": "", // 8 · pen · note
    "That is how it was.": "", // 8 · pen · fourteen
    "The lever is heavy. It takes the two of them.": "", // 8 · pen · note
    "Ready?": "", // 8 · pen · juno
    "Me neither.": "", // 8 · pen · juno
    "It isn't all at once. It goes out one neighborhood at a time, like a building when people are going to bed. The gates close first. Then the lights.": "", // 8 · goodnight · note
    "Well, I'll let you go, it looks like they're closing.": "", // 8 · goodnight · network
    "Okay. You hang up.": "", // 8 · goodnight · network
    "No, you.": "", // 8 · goodnight · network
    "This time they both hang up.": "", // 8 · goodnight · note
    "The voices aren't cut off. They finish. There are a thousand left. There are a hundred left. There is one left, reading somebody a story, and it gets to the end.": "", // 8 · goodnight · note
    "The phone rings one more time. Somebody picks up. You can hear a kitchen.": "", // 8 · goodnight · note
    "His voice breaks.": "", // 8 · goodnight · note
    "Yeah, a bit. Go lie down for a while, will you? We're on our way.": "", // 8 · goodnight · kai
    "Something very large goes by outside. It takes a very long time to go by. It stops. It listens.": "", // 8 · passing · note
    "Nobody breathes.": "", // 8 · passing · note
    "It is on the other side of the glass. {J}, half asleep, raises a hand.": "", // 8 · passing · note
    "It moves aside.": "", // 8 · passing · note
    "And it goes on its way.": "", // 8 · passing · note
    "There is no going back. The door that you could hear can't be heard anymore, and inside the Veil there is only one hour.": "", // 8 · relief · note
    "It is closing here too. We are going to fall asleep.": "", // 8 · relief · fourteen
    "He looks at everybody.": "", // 8 · relief · note
    "The box does not have any more than that in it.": "", // 8 · relief · fourteen
    "All of us?": "", // 8 · relief · kai
    "I do not need to. I am standing guard.": "", // 8 · relief · fourteen
    "For how long?": "", // 8 · relief · juno
    "Okoro is standing on the bridge, with her hands behind her back.": "", // 8 · relief · note
    "Requesting relief.": "", // 8 · relief · okoro
    "Relief granted.": "", // 8 · relief · fourteen
    "Okoro looks at the chair. She sits down. She is asleep before her head touches it.": "", // 8 · relief · note
    "Everybody, in their place.": "", // 8 · asleep · note
    "Seventh Thread, on the ceiling.": "", // 8 · asleep · note
    "Varga in a bed, lying down, for the first time.": "", // 8 · asleep · note
    "Celestia and Caelis in the same corridor, both of them humming the same song, which is awful.": "", // 8 · asleep · note
    "Corvane has left the plates in a row, and has fallen asleep with the cloth in his hand.": "", // 8 · asleep · note
    "It is time for me to go back to my year. It is on the other side of this.": "", // 8 · asleep · contact
    "You're going to leave us here?": "", // 8 · asleep · kai
    "I am going to come and get you.": "", // 8 · asleep · contact
    "I will take a hundred and three years. At my house that is eight minutes, if I do not stop on the way.": "", // 8 · asleep · contact
    "He turns on the light on the right. He doesn't turn it off.": "", // 8 · asleep · note
    "The two of them are the last. The two chairs. The light of the panel, going down.": "", // 8 · asleep · note
    "Nothing. Just that you're there.": "", // 8 · asleep · kai
    "Fourteen turns off the lamp. The hour stays on the wall. You can hear a stapler, very low: he has stapled the form to the first page of the log.": "", // 8 · asleep · note
    "Time: 14:27. Crew: everyone.": "", // 8 · asleep · fourteen
    "There is no need to count them.": "", // 8 · asleep · fourteen
    "Where are you going?": "", // 8 · split · me
    "You mind your own business.": "", // 8 · split · other
    "Fourteen is in the middle. He looks at one door. He looks at the other.": "", // 8 · split · note
    "He turns his head.": "", // 8 · split · note
    "No other number comes out.": "", // 8 · split · note
    "A box without names needs a witness.": "", // 8 · split · fourteen
    "He lowers his head.": "", // 8 · split · note
    "I am going with whoever signs.": "", // 8 · split · fourteen
    "The crew splits up. The ones from other years go home, by the door that you can hear. The ones from today go with whoever they like best.": "", // 8 · split · note
    "Hask is the last one, with a pot in his hands, and he doesn't know who to give it to.": "", // 8 · split · note
    "There is no goodbye. Both of them think that the other one is going to look back in.": "", // 8 · split · note
    "On one side, whoever is going home holds the door so that the others can get through, and it burns. On the other, whoever is staying stands in front of the lever, with a form that has only one box.": "", // 8 · halves · note
    "No, sir. But it can be done carefully.": "", // 8 · halves · kai
    "He looks at the chair next to him. It is empty.": "", // 8 · halves · note
    "He signs. Almost the whole box is left over.": "", // 8 · halves · note
    "The line between the two of them is still open. They can hear each other breathe. They have eight seconds left, and neither of them hangs up.": "", // 8 · halves · note
    "{K}. About before.": "", // 8 · halves · juno
    "She takes a breath. This time she doesn't say \"no.\"": "", // 8 · halves · note
    "About before, I…": "", // 8 · halves · juno
    "She looks at the chair next to her. It is empty.": "", // 8 · halves · note
    "She signs. Almost the whole box is left over.": "", // 8 · halves · note
    "Did you have dinner?": "", // 8 · halves · kai
    "There's…": "", // 8 · halves · kai
    "His voice goes.": "", // 8 · halves · note
    "Old girl, you tell her. When I do it, it…": "", // 8 · halves · kai
    "Half of the galaxy goes dark at once, in the middle of a word. The other half goes out in order, one neighborhood at a time. In the same second. Nobody will ever understand why.": "", // 8 · halves · note
    "And on the empty line, to nobody:": "", // 8 · halves · note
    "Year 103. Dock nine is not on file. There is a field.": "", // 8 · field · fourteen
    "What's that, over there?": "", // 8 · field · kai
    "In the middle of the field, rusted, with grass inside, there is a ship made out of pieces, so that it would look like the red one.": "", // 8 · cushion · note
    "In the middle of the field, rusted, with grass inside, there is the red ship.": "", // 8 · cushion · note
    "On the bridge, two chairs. One is worn out. The other one has a cushion, never used.": "", // 8 · cushion · note
    "The notebook is on top.": "", // 8 · cushion · note
    "{K} reads the first year standing up, and then he sits down. He reads all of it. You can't hear anything. You can see the pages turn.": "", // 8 · cushion · note
    "At the end he takes out a pencil. He looks for the first line, the one from year 1.": "", // 8 · cushion · note
    "Captain {J} Marrow.": "", // 8 · cushion · note
    "He crosses it out, and writes his own name on top.": "", // 8 · cushion · note
    "{J} reads the first year standing up, and then she sits down. She reads all of it. You can't hear anything. You can see the pages turn.": "", // 8 · cushion · note
    "At the end she takes out a pencil. She looks for the first line, the one from year 1.": "", // 8 · cushion · note
    "Captain {K} Marrow!": "", // 8 · cushion · note
    "She crosses it out, and writes her own name on top.": "", // 8 · cushion · note
    "Fourteen comes over and adds a footnote, very small.": "", // 8 · cushion · note
    "\"They both disagree.\"": "", // 8 · cushion · fourteen
    "Year 103. 14:27. A station with flowers in the windows. Everybody is minding their own business. Somebody is watering. A child is dragging a piece of rope.": "", // 8 · extra · note
    "In front of them, without a sound, a bit of sky opens. A ship comes out of it. Red, small, with the light on the left just changed.": "", // 8 · extra · note
    "The clocks of the station make a noise. It is 14:28.": "", // 8 · extra · note
    "The child lets go of the rope. Looks at the clock. Looks at the ship.": "", // 8 · extra · note
    "Are we there?": "", // 8 · extra · kai
    "You look, you're closer.": "", // 8 · extra · juno
    "Dock nine.": "", // 8 · extra · fourteen
    "He looks toward the dock.": "", // 8 · extra · note
    "There is somebody.": "", // 8 · extra · fourteen
    "There is somebody. On his feet, very straight, with his cape on right and the clasp on the other side. He has a cup in each hand.": "", // 8 · extra · note
    "It is the first time that they have seen him in color. All of him.": "", // 8 · extra · note
    "{K} looks at him. He looks him up and down. For a long time.": "", // 8 · extra · note
    "He looks behind him. People are coming out to look. Everybody's ears are very high.": "", // 8 · extra · note
    "…I believe so.": "", // 8 · extra · contact
    "He gives them the coffees.": "", // 8 · extra · note
    "I owed you two.": "", // 8 · extra · contact
    "So we're even?": "", // 8 · extra · juno
    "He thinks about it. It is the best answer that he has ever given.": "", // 8 · extra · note
    "No, not at all.": "", // 8 · extra · contact
    "Fourteen is the last one off. On the dock there is a small table and somebody very young, with a notebook, who doesn't know what to do. Nobody has ever arrived at that dock.": "", // 8 · extra · note
    "Um… Name of the captain, please.": "", // 8 · extra · clerk
    "The two of them open their mouths at the same time.": "", // 8 · extra · note
    "Do you hear that?": "", // 8 · callin · first
    "Hear what?": "", // 8 · callin · second
    "There's somebody calling for help.": "", // 8 · callin · first
    "*We're* calling for help.": "", // 8 · callin · second
    "They're closer.": "", // 8 · callin · first
    "…Who is it?": "", // 8 · callin · second
    "It just says \"{ME}.\"": "", // 8 · callin · first
    "How far?": "", // 8 · callin · second
    "Down.": "", // 8 · callin · first
    "It's all water.": "", // 8 · callin · second
    "Then we'll get wet.": "", // 8 · callin · first
    "There's nobody here. Just this.": "", // 8 · callin · first
    "We came all the way down here for a transistor?": "", // 8 · callin · second
    "Well, it said please.": "", // 8 · callin · first
    "Turn it off and come up.": "", // 8 · callin · second
    "Wait.": "", // 8 · callin · first
    "There's something shining.": "", // 8 · callin · first
    "…Nothing. I thought somebody was calling for help.": "", // 8 · passby · first
    "What's down there?": "", // 8 · passby · second
    "Water.": "", // 8 · passby · first
    "Write it down.": "", // 8 · passby · second
    "Write what down? \"Water\"?": "", // 8 · passby · first
    "…Never mind.": "", // 8 · passby · second
    "Hask puts out two plates. Then, one more. He has sat down.": "", // 8 · years · note
    "Hask puts out two plates. He has written our number on the wall, in case we forget that he has a phone.": "", // 8 · years · note
    "A historian maintains that the signature belongs to a nine-year-old child.": "", // 8 · years · note
    "A historian writes \"Marow.\" A letter arrives.": "", // 8 · years · note
    "A historian concludes that it was nobody. Fourteen requests a hearing.": "", // 8 · years · note
    "Forty-one people rent a restaurant. There is one chair too many. They don't know who to invite.": "", // 8 · years · note
    "Six hundred ships come back, pushing and shoving. They all say the same thing: \"We were warned.\"": "", // 8 · years · note
    "No assistance was rendered. *There was a box for this.*": "", // 8 · years · note
    "Somebody goes past a tower that has gone dark. Doesn't stop. Gets home.": "", // 8 · years · note
    "There is a town around a light. It is forty ships tied together with rope. They call it The Left.": "", // 8 · years · note
    "A drawing turns up: how to hold a door. It is very well done.": "", // 8 · years · note
    "Perrin, stoker, comes out of a door. He asks what time it is. He is given three different answers.": "", // 8 · years · note
    "Of the ones who got out, nine got somewhere. They write to each other.": "", // 8 · years · note
    "There are fourteen cells still full. Somebody goes on feeding them.": "", // 8 · years · note
    "In a barracks they read out a list every year. \"The one with the bread. The one who was out late. The one with you-hang-up. And the other one.\"": "", // 8 · years · note
    "Somebody hears in the ice that there's cake in the fridge. Goes to look. There isn't. Bakes one.": "", // 8 · years · note
    "\"They told us before dinner.\" It gets told with a laugh.": "", // 8 · years · note
    "\"It was a very quiet dinner.\" It doesn't get told with a laugh.": "", // 8 · years · note
    "Somebody walks up to the door of the *Prosperity*. Lisa opens it before they can knock. It isn't out of habit: she heard footsteps. *Day 179.*": "", // 8 · years · note
    "Somebody finds a notebook. It ends on day 178.": "", // 8 · years · note
    "Seven plates. Dirty.": "", // 8 · years · note
    "Two racers cross the line at the same time. They are still arguing about who pays.": "", // 8 · years · note
    "There is a receipt on a table, in an empty ship. \"Kindly do not lose it.\"": "", // 8 · years · note
    "A ship gets lost two days from home. Then another one.": "", // 8 · years · note
    "There are forty-one places that still don't appear anywhere.": "", // 8 · years · note
    "A ship finds its route on shelf nine. Then a thousand do.": "", // 8 · years · note
    "Somebody visits place thirty-two. *It is not on file whether they called first.*": "", // 8 · years · note
    "There is a gap in the fence of the garden. On the inside, somebody has put a bench.": "", // 8 · years · note
    "The garden is closed. There are new knuckle marks on the door. They are on the inside.": "", // 8 · years · note
    "A diplomat asks for the floor and reads article forty out loud. They take away his epaulettes.": "", // 8 · years · note
    "A little tag arrives at House Volkov, with a note. \"End of the deposit.\" There are two hundred and thirteen left.": "", // 8 · years · note
    "There are a hundred and ninety left.": "", // 8 · years · note
    "A diplomat reads article forty out loud. They take away his epaulettes. He goes back to the temple. There is a jacket of his on hook one hundred and twelve.": "", // 8 · years · note
    "A fourth one has come. They have stayed.": "", // 8 · years · note
    "The chamberlain says that nobody is home. He says it once an hour.": "", // 8 · years · note
    "A very famous messenger turns down a job. She says that it's warm.": "", // 8 · years · note
    "In a house with a line for the bathroom, somebody sits down in the varnished chair. She says that it's sticky.": "", // 8 · years · note
    "In Red Wake there are thirty-two hulls in the dark. In one of them somebody has made tea. There are two cups.": "", // 8 · years · note
    "Corvane does the dishes. He counts them. He makes it thirty-three.": "", // 8 · years · note
    "A ship hears something coughing in the dark. Inside there is a light on, a telephone, and a chair that nobody has used.": "", // 8 · years · note
    "Nobody goes that way anymore. The other way takes nine days longer.": "", // 8 · years · note
    "House Kurogane discontinues live fiber. Somebody had asked whose it was, out loud, in a meeting.": "", // 8 · years · note
    "The record of the *Good Hour* is corrected: four hundred and eleven people. Next to it there is a name, of a girl who had a fever.": "", // 8 · years · note
    "A merchant answers a distress call in four seconds.": "", // 8 · years · note
    "House Joric abolishes a form.": "", // 8 · years · note
    "Informant: ~███~.": "", // 8 · informant · note
    "I crossed it out myself. Not well enough.": "", // 8 · informant · note
    "Somebody has lifted the ink with steam.": "", // 8 · informant · note
    "And smaller, underneath: It looks terrible when it isn't crossed out.": "", // 8 · journal · note
    "Hask keeps asking about you. I told him you're late.": "", // 8 · journal · note
    "I carry people. Just around here, there isn't anything else. They all ask why I have an empty chair. I say it's reserved.": "", // 8 · journal · note
    "I looked at a report twice. TWICE. I haven't told anybody. I'm telling you.": "", // 8 · journal · note
    "They asked me to sign off on a minor fault. I asked how much. I asked *how much*, {J}!": "", // 8 · journal · note
    "I told the nine-page joke wrong. It's better without the commas.": "", // 8 · journal · note
    "The old girl won't start. I've got her in the garden. The kids play inside. I don't let them sit in the second chair. Sometimes I do.": "", // 8 · journal · note
    "There are two chairs. I kept yours for you.": "", // 8 · journal · note
    "A boat, drawn next to it.": "", // 8 · journal · note
    "Nobody has crossed it out.": "", // 8 · journal · note
    "I've put the date again. In case somebody wants to correct it.": "", // 8 · journal · note
    "I fix ships. Without the network they aren't going anywhere, but people want them fixed.": "", // 8 · journal · note
    "Today I wrote \"major\" on an inspection. They got very angry. The ship didn't go out. They're all having dinner.": "", // 8 · journal · note
    "I silenced an alarm by mistake. I sat down on the floor. I thought: forty seconds is nothing, {K}. A person doesn't even have time to wake up.": "", // 8 · journal · note
    "I've stopped dyeing the streak. It's all of it now.": "", // 8 · journal · note
    "I bought a cushion for the chair. Yes, I know.": "", // 8 · journal · note
    "An R, gone over twice.": "", // 8 · journal · note
    "There is a closed channel that doesn't go anywhere. {J} opens it at night. She says how the day went. It isn't much.": "", // 8 · channel · note
    "It was sunny today.": "", // 8 · channel · note
    "My knee hurt today.": "", // 8 · channel · note
    "\"Fine?\"": "", // 8 · channel · note
    "Come on, gorgeous.": "", // 4.5 · half · kai
    "Come on.": "", // 4.5 · half · kai
    "How long is it since the box made a sound?": "", // 4.5 · half · juno
    "Four minutes.": "", // 4.5 · half · fourteen
    "This time I said so.": "", // 4.5 · half · fourteen
    "That box has one gate left in it.": "", // 4.5 · half · contact
    "But we just filled it up.": "", // 4.5 · half · kai
    "You took off it what was weighing it down. You did not feed it.": "", // 4.5 · half · contact
    "That box has half a gate left in it.": "", // 4.5 · half · contact
    "What's half a gate?": "", // 4.5 · half · kai
    "The going in.": "", // 4.5 · half · contact
    "Can it be filled?": "", // 4.5 · half · juno
    "Nobody knows. It can be left to rest. There is a smaller thing that does the same work.": "", // 4.5 · half · contact
    "Are you talking about a pearl?": "", // 4.5 · half · lisa
    "What pearl?": "", // 4.5 · half · juno
    "Well… a pearl. What you put in to jump. What do you people jump with?": "", // 4.5 · half · lisa
    "With a gate.": "", // 4.5 · half · kai
    "Oh, that's right.": "", // 4.5 · half · lisa
    "It's a ball, about so. The time that should land on you, it eats it instead. They gave us ours in a little box with a clasp. You signed when you took it, and you signed when you gave back what was left.": "", // 4.5 · half · lisa
    "And what was left?": "", // 4.5 · half · juno
    "Something like an eggshell. You had to give the shell back too. They counted them.": "", // 4.5 · half · lisa
    "Where do they get them?": "", // 4.5 · half · kai
    "No idea.": "", // 4.5 · half · lisa
    "They come in a case. With a bow.": "", // 4.5 · half · odile
    "I've been selling them for twenty years, and it never crossed my mind to ask. It was a very good bow.": "", // 4.5 · half · odile
    "My department got one a year. I spent it on coming here. They told me not to complain, there aren't any to be had.": "", // 4.5 · half · bram
    "I know of a place.": "", // 4.5 · half · contact
    "That you do not say where it is.": "", // 4.5 · half · contact
    "And who are we going to tell?": "", // 4.5 · half · kai
    "When one tells a thing like that, one is never thinking of anybody in particular.": "", // 4.5 · half · contact
    "That's water.": "", // 4.5 · arrive · kai
    "That's *all* the water.": "", // 4.5 · arrive · juno
    "It's fine. It's a spaceship. It's airtight.": "", // 4.5 · arrive · kai
    "It's airtight so the air won't get out. It's never had to stop anything from getting in.": "", // 4.5 · arrive · juno
    "…Is that different?": "", // 4.5 · arrive · kai
    "You tell me. You're the one with your feet next to the hatch.": "", // 4.5 · arrive · juno
    "They both look at the hatch. Nothing comes in.": "", // 4.5 · arrive · note
    "Good girl.": "", // 4.5 · arrive · kai
    "There is a fish.": "", // 4.5 · streams · fourteen
    "That's nice.": "", // 4.5 · streams · kai
    "It is going to cross.": "", // 4.5 · streams · fourteen
    "It went in small. Now it is big. Now it is very old. Now it is bones.": "", // 4.5 · streams · fourteen
    "They are very nicely arranged.": "", // 4.5 · streams · fourteen
    "How long did that take?": "", // 4.5 · streams · juno
    "For us, as long as it takes to say it. For the fish, nine years.": "", // 4.5 · streams · fourteen
    "It's time. It comes down through there the way water comes down, and it takes you with it.": "", // 4.5 · streams · lisa
    "And if it catches us?": "", // 4.5 · streams · kai
    "Us, the box covers. With whatever it's got left.": "", // 4.5 · streams · lisa
    "Lisa has taken something round off the wall, with a needle, and she has screwed it on top of the panel.": "", // 4.5 · gauge · note
    "That's the meter from the shower.": "", // 4.5 · gauge · juno
    "It's the only thing on this ship that measures what gets used up.": "", // 4.5 · gauge · lisa
    "I put it in. There's a chart with the turns.": "", // 4.5 · gauge · juno
    "What chart?": "", // 4.5 · gauge · kai
    "It's in showers. Every time one of those catches us, the box pays, and it goes down here. You've got {showers}.": "", // 4.5 · gauge · lisa
    "And when it gets to zero?": "", // 4.5 · gauge · kai
    "You're out of hot water.": "", // 4.5 · gauge · lisa
    "No, but really.": "", // 4.5 · gauge · kai
    "Really is the fish.": "", // 4.5 · gauge · lisa
    "Don't listen to them, meter. You read whatever you feel like. You do it beautifully.": "", // 4.5 · gauge · tikka
    "It is the first time that everyone is looking at the meter.": "", // 4.5 · gauge · fourteen
    "One shower.": "", // 4.5 · swirl · fourteen
    "Already? That was it? Well, that wasn't so…": "", // 4.5 · swirl · kai
    "My sandwich had a birthday.": "", // 4.5 · swirl · kai
    "Hard to say. It's got a beard.": "", // 4.5 · swirl · kai
    "The floor opens onto a plain. The headlight runs over shells, one beside another, as far as it reaches.": "", // 4.5 · bank · note
    "There are eleven thousand. On this side.": "", // 4.5 · bank · fourteen
    "In six years I've seen four. Four altogether.": "", // 4.5 · bank · lisa
    "With one of those, on my street, you buy the street.": "", // 4.5 · bank · odile
    "She is counting on her fingers. She stops.": "", // 4.5 · bank · note
    "Eleven thousand streets. There aren't eleven thousand streets.": "", // 4.5 · bank · odile
    "So?": "", // 4.5 · bank · kai
    "So they're worth nothing. If people knew there were this many, they'd be worth nothing.": "", // 4.5 · bank · odile
    "What gets sold is the case. That it's small.": "", // 4.5 · bank · odile
    "I asked for two, one year. To get a little further. They sent me a very polite letter: \"Regrettably, the resource is scarce.\"": "", // 4.5 · bank · bram
    "He looks out of the window. He looks for a long while.": "", // 4.5 · bank · note
    "The handwriting was beautiful.": "", // 4.5 · bank · bram
    "One of the shells is half open. Inside there is a ball the size of a fist, gray, with not much shine to it. It is humming. It is the same note as the box.": "", // 4.5 · bank · note
    "And an oyster makes this?": "", // 4.5 · bank · kai
    "A grain of sand gets inside. They can't throw it out, and it's sharp. So they cover it up. A very thin layer every day, until it stops hurting.": "", // 4.5 · bank · juno
    "There's no sand here.": "", // 4.5 · bank · kai
    "Something else gets in. A while of the kind that gets inside you and won't leave.": "", // 4.5 · bank · juno
    "And how long does it take them?": "", // 4.5 · bank · kai
    "To make one like that…": "", // 4.5 · bank · juno
    "Years. Five. Six.": "", // 4.5 · bank · juno
    "Neither of them says anything. {K} is looking at his hands, and {J} has put the white lock of hair behind her ear.": "", // 4.5 · bank · note
    "And it comes out pretty.": "", // 4.5 · bank · kai
    "The pearl? Nobody's.": "", // 4.5 · bank · kai
    "Somebody was making it.": "", // 4.5 · bank · fourteen
    "{K} pulls a button off his jacket and leaves it in the shell, where the ball was. The shell closes, slowly.": "", // 4.5 · bank · note
    "I sewed that button on for you.": "", // 4.5 · bank · juno
    "So it's got something to do.": "", // 4.5 · bank · kai
    "And that's it? One?": "", // 4.5 · bank · lisa
    "We need one.": "", // 4.5 · bank · kai
    "Nobody takes *one*.": "", // 4.5 · bank · lisa
    "She looks at the plain again.": "", // 4.5 · bank · note
    "Well. The first one did, I guess.": "", // 4.5 · bank · lisa
    "Oh. Oh, but look how round you are. No, no, don't you hide from me. Are you cold? We'll soon fix that. There's an engine here just dying to meet you.": "", // 4.5 · pearl · tikka
    "I'm gonna… I'll be in the galley.": "", // 4.5 · pearl · kai
    "Slowly, engine. Don't rush, you'll scare her. Like that. Like that… Did you all hear the noise it made?": "", // 4.5 · pearl · tikka
    "I have switched my ears off.": "", // 4.5 · pearl · fourteen
    "Tikka. Is this what yours was missing?": "", // 4.5 · pearl · juno
    "…Yes. That. It was missing that.": "", // 4.5 · pearl · tikka
    "She tightens a bolt that was already tight.": "", // 4.5 · pearl · note
    "Who did this?": "", // 4.5 · pearl · lisa
    "Did what?": "", // 4.5 · pearl · juno
    "There's a hole in the engine. A round one. It wasn't here yesterday.": "", // 4.5 · pearl · lisa
    "A hole? Did we get hit?": "", // 4.5 · pearl · kai
    "No, no, somebody *made* it. It's been filed by hand.": "", // 4.5 · pearl · lisa
    "She runs a finger around it.": "", // 4.5 · pearl · note
    "And they took the edges off, so nobody gets cut.": "", // 4.5 · pearl · lisa
    "They put the pearl in. It goes in the first time, with no play. When it turns, it clicks.": "", // 4.5 · pearl · note
    "There is a note, stuck on the inside. It says: \"Slowly.\"": "", // 4.5 · pearl · fourteen
    "Who left us that?": "", // 4.5 · pearl · kai
    "It is not signed. It is addressed to the engine.": "", // 4.5 · pearl · fourteen
    "Somebody is singing the low part.": "", // 4.5 · answers · fourteen
    "What low part?": "", // 4.5 · answers · kai
    "A shadow goes by under the ship. It takes a very long time to finish going by. Then an eye, that fills the whole window.": "", // 4.5 · answers · note
    "It's looking at us.": "", // 4.5 · answers · kai
    "No. It's looking at the box.": "", // 4.5 · answers · juno
    "Like when you see somebody you know from somewhere, and you can't place them.": "", // 4.5 · answers · juno
    "It knew whoever made them. It is thinking where it has seen that face.": "", // 4.5 · answers · thread
    "It's very old. It isn't angry. It just hasn't remembered yet why it should be.": "", // 4.5 · answers · caelis
    "The eye closes. It opens.": "", // 4.5 · answers · note
    "It has remembered.": "", // 4.5 · answers · fourteen
    "I don't think you can. It's gone back down.": "", // 4.5 · after · juno
    "It is still singing. Softer.": "", // 4.5 · after · fourteen
    "I think that it does it in its sleep.": "", // 4.5 · after · fourteen
    "Something comes loose from the hull, turns over twice, and falls, slowly, toward the dark.": "", // 4.5 · two · note
    "What was that?": "", // 4.5 · two · juno
    "Nothing. The transistor from the beacon, with the beacon behind it. Two credits.": "", // 4.5 · two · lisa
    "The knock has turned it on.": "", // 4.5 · two · fourteen
    "THIS IS THE SHIP OF {ME} MARROW. RESCUE, PLEASE. THIS IS THE SHIP OF {ME} MARROW.": "", // 4.5 · two · beacon
    "\"Please\"?": "", // 4.5 · two · kai
    "I added that. I thought that it helped.": "", // 4.5 · two · fourteen
    "You have dropped something.": "", // 4.5 · two · contact
    "We saw. It's okay, we've got more.": "", // 4.5 · two · kai
    "Pick it up.": "", // 4.5 · two · contact
    "Are you asking us for something?": "", // 4.5 · two · juno
    "Yes. I do not know whether it shows. I never do it.": "", // 4.5 · two · contact
    "Why do you want us to pick it up?": "", // 4.5 · two · juno
    "That one I cannot sell.": "", // 4.5 · two · contact
    "Nor give away.": "", // 4.5 · two · contact
    "How long does the battery last?": "", // 4.5 · two · kai
    "It's one of the good ones. A hundred-odd years.": "", // 4.5 · two · lisa
    "So we go down, and that's that.": "", // 4.5 · two · juno
    "With what? There are three currents down there, and this says zero. We'd have to burn something. And the only thing that burns enough is the good stuff.": "", // 4.5 · two · lisa
    "A light comes on, on the panel, with a name on it: {BEST}.": "", // 4.5 · two · note
    "He's gotten us out of everything, and he's never asked for a thing. Not once. I'm going down.": "", // 4.5 · two · kai
    "There are two calls waiting, and that's the best gun on the whole ship. It's two credits, {K}.": "", // 4.5 · two · juno
    "THIS IS THE SHIP OF {ME} MARROW. RESCUE, PLEASE.": "", // 4.5 · down · beacon
    "I have it. It is still asking to be rescued.": "", // 4.5 · down · fourteen
    "I told it that we had come.": "", // 4.5 · down · fourteen
    "I owe you one.": "", // 4.5 · down · contact
    "That one's free.": "", // 4.5 · down · kai
    "…That cannot be done.": "", // 4.5 · down · contact
    "It's done.": "", // 4.5 · down · kai
    "It is still saying your name.": "", // 4.5 · up · fourteen
    "It'll get tired of it.": "", // 4.5 · up · kai
    "No. I put it together. It does not get tired.": "", // 4.5 · up · fourteen
    "It says nothing more. But it does not hang up: the line stays open for a good while, with that figure looking somewhere else.": "", // 4.5 · up · note
    "I get the shower first.": "", // 4.5 · table · kai
    "There's no shower. We used it up.": "", // 4.5 · table · juno
    "All of it.": "", // 4.5 · table · juno
    "She looks at the wall, where the meter was. The chart with the turns is still up.": "", // 4.5 · table · note
    "It's the first time anybody's kept to it.": "", // 4.5 · table · juno
    "The pearl's good for four gates. If we're careful.": "", // 4.5 · table · lisa
    "And how many do we need?": "", // 4.5 · table · kai
    "Okay. Then four's great.": "", // 4.5 · table · kai
    "I will write them down. It is easier when one knows what number one is on.": "", // 4.5 · table · fourteen
    "Eat. The sea makes you hungry.": "", // 4.5 · table · hask
    "We have not been in the water.": "", // 4.5 · table · fourteen
    "It makes you hungry just the same.": "", // 4.5 · table · hask
    "Later, when there is nobody left in the galley, the two of them are looking at the visor. It is off.": "", // 4.5 · table · note
    "He hasn't called today.": "", // 4.5 · table · kai
    "Yes. Good.": "", // 4.5 · table · juno
    "Neither of them gets up yet.": "", // 4.5 · table · note
    "FLOATING ARCHIVE. TWO ASLEEP. SILENCE, PLEASE.": "", // 4.5 · ahead · archive
    "GARDEN IN ORBIT. TWO ASLEEP. CLOSE THE DOOR BEHIND YOU.": "", // 4.5 · ahead · garden
    "I've got no idea which one you take.": "", // 4.5 · ahead · lisa
    "A garden. Somebody's got to be watering it.": "", // 4.5 · ahead · kai
    "An archive. Somebody's got to have written it down.": "", // 4.5 · ahead · juno
    "Was that a drowning or a hit-and-run?": "", // 4.5 · back1 · kai
    "It was Thursday.": "", // 4.5 · back1 · juno
    "We died of old age. It is the first time that something normal has happened to me.": "", // 4.5 · back2 · fourteen
    "Fourteen twenty-seven again.": "", // 4.5 · back3 · lisa
    "But it isn't Tuesday. Good.": "", // 4.5 · back3 · lisa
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
