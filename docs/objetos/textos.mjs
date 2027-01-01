// Los textos en español de la lista de objetos. Las cifras no se escriben aquí: las pone scripts/items.mjs desde src/data.
// En los módulos y en el taller, {a} es el primer número de la carta de nivel 1 y {b} el de la carta de nivel 10.

// Donde el texto del kit de evoluciones se ha quedado atrás respecto al juego. El resto sale de docs/evoluciones.
export const PIECES = {
  bouncer: 'Lanza láseres en ángulos de 60° que rebotan en las superficies. Con los niveles salen más láseres y atraviesan a más enemigos.',
  venom: 'Dardos rápidos que envenenan. Cuantos más dardos lleva clavados un enemigo, más daño recibe.',
  executioner: 'El latigazo es mucho más fuerte contra quien ha perdido la mitad de la vida.',
  cluster: 'Las escoltas lanzan misiles que se abren en micromisiles, y esos vuelven a estallar.',
  darkmirror: 'Cada golpe que recibes abre explosiones oscuras en los enemigos más cercanos.',
  voidcluster: 'Los últimos micromisiles de cada racimo dejan una explosión oscura que atrae a los enemigos y les hace daño.',
  pandemic: 'Cada enemigo que muere envenenado empieza una ola nueva de veneno.',
  abyss: 'La pantalla se oscurece y los relámpagos cazan en ella. Nadie puede disparar.',
  protocol: 'Cada baja alimenta a la nave. Llena, se vuelve devoradora unos segundos: muerde, atraviesa a los pequeños y se cura.',
  voyage: 'Mientras no pares, los cristales recargan el escudo. Con el escudo lleno, reparan casco.',
  endlesslight: 'Los láseres dejan de apagarse. Cada baja añade otro, y los que sobran se juntan en un sol delante de la nave.',
  livingleviathan: 'La nave cobra vida: le crece una cola que golpea y devora a enemigos más grandes.',
  dawn: 'Amanece: los golpes te curan y arden todos los enemigos a la vista.',
  extinction: 'Un enemigo marcado es el origen: si muere, mueren con él todos los de su especie que se ven.',
  armageddon: 'Cañones gigantes entran por los bordes de la pantalla y disparan con los tuyos.',
  aegis: 'El campo ya no solo debilita los disparos: muchos se apagan en su borde sin tocar la nave.',
  betweenworlds: 'Tu reflejo vuela al otro lado de la pantalla y repite todo lo que haces.',
};

export const MODULES = {
  hull: 'La nave aguanta más: +{a} de casco por nivel.',
  armour: 'Cada golpe duele menos: −{a} de daño recibido por golpe y nivel.',
  shield: 'Escudo más grueso: +{a} cargas por nivel, y se recarga antes.',
  speed: 'La nave vuela más deprisa: +{a} % por nivel.',
  damage: 'Todas las armas pegan más: +{a} % de daño por nivel.',
  crit: 'Más golpes críticos, que hacen el doble de daño: +{a} % de probabilidad por nivel.',
  haste: 'Todas las armas recargan antes: −{a} % de tiempo por nivel.',
  area: 'Rayos, explosiones y campos más grandes: +{a} % por nivel.',
  magnet: 'Atrae los cristales de experiencia desde más lejos: de +{a} % a +{b} %. En los niveles altos, cada pocos segundos atrae los de toda la pantalla.',
  luck: 'Salen más mejoras moradas, doradas y de diamante: +{a} % por nivel.',
  learn: 'Subes de nivel antes: +{a} % de experiencia por nivel.',
  hope: 'El poder de la nave se carga antes: +{a} % por nivel.',
  longburn: 'Lo que se queda en el sitio (fuego, minas, campos, veneno) dura más: de +{a} % a +{b} %.',
  extrabarrel: 'Más proyectiles para las armas que los lanzan, hasta {b} más, y algo más de daño.',
  piercing: 'Los disparos atraviesan a más enemigos: de {a} más a {b} más.',
  quills: 'Quien te toca recibe daño y sale despedido: de {a} a {b} de daño.',
  hunter: 'Más daño a jefes y élites: de +{a} % a +{b} %.',
  coil: 'Los disparos vuelan más rápido y llegan más lejos: de +{a} % a +{b} %.',
  unstable: 'Los enemigos pueden explotar al morir: del {a} % al {b} % de las veces.',
  coating: 'Cualquier golpe tuyo puede frenar: del {a} % al {b} % de las veces.',
  pump: 'Cada baja puede repararte un poco de casco: del {a} % al {b} % de las veces.',
  evasion: 'Posibilidad de esquivar un golpe entero: del {a} % al {b} %.',
  adrenal: 'Cuanto menos casco te queda, más daño haces: hasta +{a} % al nivel 1 y +{b} % al 10.',
  salvage: 'Los enemigos sueltan más créditos y objetos: de +{a} % a +{b} %.',
  radar: 'Descubre el mapa desde más lejos: de +{a} % a +{b} %. En los niveles altos señala secretos y cofres.',
  medic: 'Repara el casco poco a poco: de {a} a {b} por segundo.',
  targeting: 'El primer golpe a cada enemigo hace mucho más daño: de +{a} % a +{b} %.',
  flywheel: 'Ganas daño mientras no te golpeen: hasta +{a} % al nivel 1 y +{b} % al 10. Un golpe lo pone a cero.',
  lure: 'De vez en cuando sueltas un señuelo y los enemigos van a por él: cada {a} s al nivel 1, cada {b} s al 10.',
  calm: 'El miedo sube más despacio: de −{a} % a −{b} %.',
  stasis: 'Cuando te golpean, el tiempo se para un momento: de {a} a {b} s.',
  recycler: 'Al disparar, un arma puede recargarse al instante: del {a} % al {b} % de las veces.',
};

export const AMPS = {
  amp_damage: 'Multiplica todo tu daño.', amp_regen: 'Repara {repair} de casco por segundo y multiplica toda tu regeneración.', amp_luck: 'Multiplica la probabilidad de que salgan mejoras moradas, doradas y de diamante.',
  amp_area: 'Multiplica la superficie que cubren tus ataques.', amp_duration: 'Multiplica lo que duran fuegos, campos, trampas y estados.', amp_haste: 'Multiplica la frecuencia con la que disparan tus armas.',
  amp_echo: 'Señala los secretos cuando la nave pasa cerca. Con más nivel, desde más lejos.',
};

export const PERKS = {
  hull: '+{a} de casco.', armour: '−{a} de daño en cada golpe.', shield: '+{a} carga de escudo.', regen: '+{a} de casco cada 10 segundos.', damage: '+{a} % de daño.', haste: '−{a} % de tiempo de recarga.', crit: '+{a} % de probabilidad de crítico.', critical: '+{a} % de daño crítico.',
  area: '+{a} % de área.', speed: '+{a} % de velocidad.', magnet: '+{a} % de alcance para atraer cristales.', learn: '+{a} % de experiencia.', luck: '+{a} % de mejoras raras.', hope: 'El poder de la nave se carga un {a} % antes.', reroll: 'Una tirada gratis de *Reroll* por partida.', greed: '+{a} % de núcleos.',
  trail: '+{a} minuto por región antes de que llegue el Devorador.', revive: 'Una vez por partida vuelves con medio casco.', rise_damage: '+{a} % más de daño por cada nivel de la nave.', rise_speed: '+{a} % más de velocidad por cada nivel de la nave.', rise_armour: '+{a} % más de resistencia por cada nivel de la nave.', slots: 'Un hueco más a bordo, para un arma o un módulo.',
};

// Lo que se recoge. `art`: el dibujo del juego; `badge`: la insignia; `name`, como en el juego; `es`, en español; `does`, lo que hace; `sign`, qué se nota al cogerlo; `idle`, cuándo no hace nada; `from`, de dónde sale.
// Las cifras llegan en `n` desde src.
export const LISTS = n => [
  { id: 'mapa', tab: 'Mapa', title: 'En el mapa', lead: 'Se recogen pasando por encima.', rows: [
    { art: 'shard', name: 'Experience', es: 'cristales de experiencia', does: `Llenan la barra de nivel. Al subir de nivel gira la ruleta, eliges una mejora y se reparan ${n.level} de casco. El cristal grande vale más que el pequeño.`, sign: 'Avanza la barra de nivel.', idle: '', from: 'Casi todos los enemigos.' },
    { art: 'credit', name: 'Credits', es: 'créditos', does: `+${n.credit} crédito. Solo se gastan en la pantalla de mejoras: volver a tirar y comprar otra carta.`, sign: 'Un brillo dorado pequeño en la nave y otro en el contador.', idle: 'No hacen nada por sí solos hasta que los gastas. Se pierden al acabar la partida.', from: `El ${n.creditOdds} % de los enemigos normales y todos los campeones. También convoyes y salas cerradas, y ${n.step} por cada paso de una misión.` },
    { art: 'module', name: 'Module', es: 'módulo, la M roja', does: `Sube gratis un nivel algo que ya llevas, elegido al azar. Si tienes una evolución lista, te la da. Si no queda nada que subir, ${n.aid} créditos.`, sign: 'La nave brilla en rosa y una chispa vuela hasta el icono de lo que ha subido, que se enciende.', idle: '', from: `Nodos: ${n.odds.module} % de las veces. También en Supply Drop.` },
    { art: 'repair', name: 'Repair', es: 'reparación, la R verde', does: `+${n.repair} de casco.`, sign: 'La nave brilla en verde y se enciende la barra de casco.', idle: 'No hace nada con el casco lleno: solo caen unas chispas grises.', from: `Nodos: ${n.odds.repair} % de las veces. También en Supply Drop.` },
    { art: 'overdrive', name: 'Overdrive', es: 'sobrecarga, la S dorada', does: `Todas las armas disparan el doble de rápido durante ${n.over} segundos.`, sign: 'Luz naranja en la nave mientras dura, y se encienden los iconos de las armas. En los dos últimos segundos parpadea.', idle: '', from: `Nodos: ${n.odds.overdrive} % de las veces.` },
    { art: 'pulse', name: 'Magnetic Pulse', es: 'pulso magnético', does: 'Atrae de golpe todos los cristales de experiencia de alrededor, hasta más allá de la pantalla.', sign: 'Una onda azul sale de la nave y los cristales vuelan hacia ella.', idle: 'No hace nada si no hay cristales sueltos cerca: solo caen unas chispas grises.', from: `Nodos: ${n.odds.pulse} % de las veces.` },
    { art: 'crate', name: 'Node', es: 'nodo', does: 'No se recoge: se rompe a tiros y suelta uno de los cuatro objetos anteriores.', sign: 'Estalla y deja el objeto.', idle: '', from: 'Aparecen por el mapa cada cierto tiempo.' },
    { art: 'chest', name: 'Chest', es: 'cofre morado', does: 'Abre la ruleta. Todas las cartas son moradas o mejores.', sign: 'Brillo morado y pantalla de mejoras.', idle: '', from: 'Élites, jefes, ases, convoyes completos y salas con guardián.' },
    { art: 'relic', name: 'Relic', es: 'reliquia, el cofre plateado con luz dorada', does: 'Abre la ruleta. Todas las cartas son doradas o de diamante.', sign: 'Brillo dorado y pantalla de mejoras.', idle: '', from: 'Salas con consola y salas secretas.' },
    { art: 'jewel', name: 'Diamond Chest', es: 'cofre diamante, el plateado con luces de colores', does: `Abre la ruleta con ${n.rich} cartas en vez de 3, moradas o mejores, y el doble de probabilidad de calidad alta.`, sign: 'Brillo azul y pantalla de mejoras.', idle: '', from: `Jefes secretos, las salas secretas más profundas y el Devorador. Además, un ${n.richOdds} % de las veces cualquier ruleta sale así.` },
    { art: 'core', name: 'Core', es: 'núcleo', does: 'Moneda permanente. Se gasta en el taller (Workshop), entre partidas.', sign: 'Brillan el sitio donde cae y el contador de núcleos.', idle: 'Durante la partida no cambia nada.', from: `Élites (${n.cores.elite}), jefes (${n.cores.boss}), algunos campeones (1), cada paso de misión (${n.cores.step}) y cada misión completa (${n.cores.mission}).` },
    { art: 'log', name: 'Log', es: 'diario', does: `+${n.log} créditos y un texto de la región.`, sign: 'Brillo azul, y sale el texto.', idle: '', from: 'Uno por región, en una sala apartada.' },
    { icon: 'token', name: 'Gate token', es: 'ficha de portal, solo en el modo historia', does: 'Se gasta en el taller de Tikka, que abre cada vez que te matan y al pasar de región. Hace en la historia el papel de los núcleos.', sign: 'Brilla en dorado el contador de arriba.', idle: '', from: `Élites (${n.cores.elite}), jefes (${n.cores.boss}), algunos campeones (1), uno de cada ${Math.round(1 / n.tokens.odds)} enemigos (1), cada paso de lo que te piden (${n.tokens.step}) y lo que se resuelve de una vez (${n.tokens.mission}).` },
    { art: 'wreck', name: 'Ship adrift', es: 'nave a la deriva', does: `Desbloquea esa nave para siempre. Si ya no te falta ninguna, da ${n.cores.wreck} núcleos.`, sign: 'La partida se para y presenta la nave.', idle: '', from: 'Escondida en algunas regiones, solo con su silueta.' },
    { art: 'scale', name: 'Scale', es: 'escama del Devorador, con luz verde', does: `La coraza del Devorador se agrieta un ${n.scale} % más deprisa durante el resto de la partida.`, sign: 'Brillo verde. Después, nada hasta que tienes al Devorador delante.', idle: 'No sirve si no te enfrentas al Devorador.', from: 'La deja el propio Devorador.' },
  ] },
  { id: 'misiones', tab: 'Misiones', title: 'De misiones y puertas', lead: `Cada paso de una misión da ${n.step} créditos, ${n.cores.step} núcleo y cristales. Completarla da ${n.cores.mission} núcleos más, y con dos misiones se abre la puerta del jefe.`, rows: [
    { art: 'pass', name: 'Access pass', es: 'pase de acceso', does: 'Abre la puerta ámbar de esa región.', sign: 'Va flotando detrás de la nave.', idle: 'Solo sirve en la región donde lo encuentras.', from: 'En algún punto de la región.' },
    { art: 'console', name: 'Console', es: 'consola', does: `Abre la puerta verde si te quedas ${n.console} segundos a su lado.`, sign: 'Un círculo se va llenando.', idle: '', from: 'Cerca de la puerta verde.' },
    { art: 'beacon', name: 'Beacon', es: 'baliza', does: 'Se activa al tocarla. Hacen falta 3.', sign: 'Pasa de roja a azul.', idle: '', from: 'Misión Beacons.' },
    { art: 'capsule', name: 'Pod', es: 'cápsula de rescate', does: 'Se recoge y se lleva a la lanzadera. Si te golpean, pierdes una.', sign: 'Va detrás de la nave.', idle: '', from: 'Misión Rescue.' },
    { art: 'bomb', name: 'Charge', es: 'carga inestable', does: 'Llévala a la lanzadera antes de que acabe la cuenta. Si estalla a bordo, te hace daño y vuelve a su sitio.', sign: 'Un círculo marca el tiempo que queda.', idle: '', from: 'Misión Unstable Cargo.' },
    { art: 'shuttle', name: 'Shuttle', es: 'lanzadera', does: 'Recibe las cápsulas y las cargas.', sign: 'Círculo verde.', idle: 'No hace nada si llegas de vacío.', from: 'Misiones Rescue y Unstable Cargo.' },
    { art: 'relay', name: 'Antenna', es: 'antena', does: 'Quédate dentro de su círculo hasta que termine. Hacen falta 3.', sign: 'El círculo se llena.', idle: '', from: 'Misión Transmission.' },
    { art: 'mast', name: 'Repeater', es: 'repetidor', does: 'Se carga mientras estás cerca, y hay que defenderlo de los enemigos. Hacen falta 3.', sign: 'El círculo se llena.', idle: '', from: 'Misión Defense.' },
    { art: 'probe', name: 'Probe', es: 'sonda', does: 'Se carga con los enemigos que mueren dentro de su círculo. Hacen falta 3.', sign: 'El círculo se llena.', idle: '', from: 'Misión Harvest.' },
  ] },
  { id: 'lateral', tab: 'Fase lateral', title: 'En la fase lateral', lead: `Las insignias las sueltan los escuadrones completos, los enemigos rojos y los artilleros. Solo se lleva un disparo (azul) y unos misiles (rojo): si coges otro distinto, pierdes el que llevabas y el nuevo empieza en el nivel 1. Las azules y rojas cambian de tipo cada ${n.turn} segundos, y dejan de cambiar cuando te acercas. Se van a los ${n.stay} segundos. Al perder una nave pierdes un ${n.loss} % de los niveles, y al salir de la fase vuelven tus armas.`, rows: [
    { badge: 'focus', name: 'Focused Shot', es: 'azul', does: `Disparo recto, con el que empiezas. Cada insignia igual sube un nivel, hasta el ${n.arm}: más fuerte, más rápido y hasta ${n.guns.focus.n[1]} balas.`, sign: 'Cambia el disparo y su número en la barra.', idle: '', from: '' },
    { badge: 'spread', name: 'Spread Shot', es: 'azul', does: `Abanico: de ${n.guns.spread.n[0]} a ${n.guns.spread.n[1]} balas, cada vez más abierto.`, sign: 'Cambia el disparo.', idle: '', from: '' },
    { badge: 'laser', name: 'Laser', es: 'azul', does: `Rayo que atraviesa toda la pantalla. En el nivel ${n.arm} no se apaga mientras disparas.`, sign: 'Cambia el disparo.', idle: '', from: '' },
    { badge: 'ground', name: 'Surface Missiles', es: 'rojo', does: `Misiles que siguen el suelo y el techo: de ${n.miss.ground.n[0]} a ${n.miss.ground.n[1]}.`, sign: 'Salen junto al disparo.', idle: '', from: '' },
    { badge: 'homing', name: 'Homing Missiles', es: 'rojo', does: `Misiles que buscan al enemigo: de ${n.miss.homing.n[0]} a ${n.miss.homing.n[1]}.`, sign: 'Salen junto al disparo.', idle: '', from: '' },
    { badge: 'atomic', name: 'Atomic Missile', es: 'rojo', does: `Un misil cada ${n.miss.atomic.every[0]} segundos (cada ${n.miss.atomic.every[1]} en el nivel ${n.arm}) con una gran explosión que también borra las balas.`, sign: 'Sale junto al disparo.', idle: '', from: '' },
    { badge: 'speed', name: 'Speed', es: 'dorado, flechas', does: `La nave vuela más deprisa. Hasta ${n.help.speed.top} niveles.`, sign: 'Sube su número en la barra.', idle: '', from: '' },
    { badge: 'shield', name: 'Shield', es: 'dorado, escudo', does: 'Devuelve el escudo entero.', sign: 'Brillo dorado y se enciende la barra de escudo.', idle: 'No hace nada con el escudo lleno: solo caen unas chispas grises.', from: '' },
    { badge: 'life', name: 'Life', es: 'dorado, corazón', does: `Repara el ${n.life} % del casco.`, sign: 'Brillo dorado y se enciende la barra de casco.', idle: 'No hace nada con el casco lleno: solo caen unas chispas grises.', from: '' },
    { art: 'core', name: 'Green core', es: 'núcleo verde', does: 'Llena el disparo cargado y repara un 12 % del casco. No da núcleos para el taller.', sign: 'Brillo verde y brilla la barra de carga.', idle: '', from: 'Puntos fijos del recorrido.' },
    { art: 'repair', name: 'Repair', es: 'la R verde', does: 'Repara un 25 % del casco.', sign: 'Brillo verde y se enciende la barra de casco.', idle: 'No hace nada con el casco lleno: solo caen unas chispas grises.', from: 'Artilleros y paredes que se rompen.' },
    { art: 'credit', name: 'Credits', es: 'créditos', does: '+2 créditos.', sign: 'Un brillo dorado pequeño en la nave y otro en el contador.', idle: 'Dentro de la fase no se pueden gastar: sirven al volver al mapa.', from: `El ${n.laneCredit} % de los enemigos.` },
    { art: 'relic', name: 'Stage prize', es: 'premio al vencer al jefe', does: `Eliges un arma ya evolucionada, que no ocupa hueco, y después una reliquia. Además, ${n.prize} créditos, ${n.prizeCores} núcleos y, si no has perdido ninguna nave, una de las naves perdidas.`, sign: 'Pantalla de mejoras.', idle: '', from: 'El jefe de la fase.' },
    { art: null, name: 'Gate', es: 'aro de paso', does: '3,5 segundos sin recibir daño, disparo cargado lleno y +10 créditos.', sign: 'Un aro azul rodea la nave mientras dura.', idle: '', from: 'Se cruza volando por dentro.' },
  ] },
  { id: 'classic', tab: 'Classic', title: 'Solo en Classic', lead: `En Classic las mismas insignias dan además ${n.pts.badge} puntos, o ${n.pts.spare} si ya no tenían nada que darte. El arma que cambias por otra se guarda con sus niveles, y no se pierde nada al morir.`, rows: [
    { badge: 'option', name: 'Option', es: 'escolta', does: `Una pieza que vuela detrás de la nave y dispara contigo. Hasta ${n.help.option.top}.`, sign: 'Aparece detrás de la nave.', idle: '', from: '' },
    { badge: 'barrier', name: 'Barrier', es: 'barrera', does: `El escudo aguanta un golpe más. Hasta ${n.help.barrier.top}.`, sign: 'Sube su número en la barra.', idle: '', from: '' },
    { badge: 'coil', name: 'Capacitor', es: 'condensador', does: `El disparo cargado se llena un ${n.coil} % antes por nivel. Hasta ${n.help.coil.top}.`, sign: 'Sube su número en la barra.', idle: '', from: '' },
    { badge: 'life', name: 'Life', es: 'nave extra', does: `Una nave más, hasta ${n.lives}.`, sign: 'Brillo dorado y se enciende el contador de naves.', idle: `Con ${n.lives} naves solo da puntos.`, from: '' },
    { art: 'credit', name: 'Credits', es: 'créditos', does: `Aquí son puntos: ${n.pts.credit}, por la cadena que lleves.`, sign: 'Un brillo dorado pequeño y se enciende la puntuación.', idle: '', from: 'Enemigos.' },
  ] },
];

// Lo que al jugar parece que no hace nada, y por qué.
export const DOUBTS = n => [
  { art: 'credit', name: 'Créditos', why: `Solo suben el contador. Se gastan en la pantalla de mejoras: volver a tirar cuesta ${n.reroll} y otra carta más, ${n.extra}. Si tienes menos de ${n.extra} al elegir tu carta, la pantalla se cierra y no llegas a ver esa opción.` },
  { art: 'module', name: 'Module, la M roja', why: 'Sube un nivel una de tus mejoras, al azar. Desde la 0.52, una chispa rosa vuela hasta su icono.' },
  { art: 'overdrive', name: 'Overdrive, la S dorada', why: `Disparas el doble de rápido ${n.over} segundos. Desde la 0.52, la nave va envuelta en luz naranja mientras dura.` },
  { art: 'pulse', name: 'Magnetic Pulse', why: 'Trae los cristales sueltos. Si ya los habías recogido, no hay nada que traer.' },
  { art: 'repair', name: 'Repair, vida y escudo', why: 'Con el casco o el escudo llenos se gastan sin hacer nada. En vez del brillo, caen unas chispas grises.' },
  { badge: 'spread', name: 'Insignia azul o roja distinta de la tuya', why: 'Cambia tu arma por otra que empieza en el nivel 1, así que parece que has empeorado.' },
];
export const SPEND = n => [
  { art: 'credit', name: 'Créditos', es: 'duran una partida; en la historia no se pierden al morir', uses: [
    ['Reroll, en la pantalla de mejoras', `Cambia todas las cartas. Cuesta ${n.reroll} la primera vez y ${n.rerollMore} más cada vez.`], ['Otra carta, después de coger la gratis', `Cuesta ${n.extra} la primera y ${n.extraMore} más cada vez.`],
    ['Puntos de control del modo historia', 'Volver al último cuesta 1, luego 2, luego 4… Vuelve a empezar en cada fase.'], ['La nave Pearl Crown', 'No los gasta: +1 % de daño por cada 8 créditos que tengas, hasta +25 %.'] ] },
  { art: 'core', name: 'Núcleos', es: 'se conservan siempre', uses: [['Taller (Workshop)', 'Mejoras permanentes. Están al final de esta página.']] },
  { icon: 'token', name: 'Gate tokens', es: 'se conservan siempre, solo en la historia', uses: [['Taller de Tikka, mejoras', `Doce, permanentes, que se suman a las del taller general pero solo valen en la historia. La primera de cada una cuesta entre ${n.benchFrom} y ${n.benchTo}, y cada nivel cuesta un ${Math.round(n.benchRise * 100)} % más.`], ['Taller de Tikka, armas', `Las de Mark II cuestan ${n.arms[2]}; las de III, ${n.arms[3]}; las de IV, ${n.arms[4]}. La que compras sale en la siguiente subida de nivel.`]] },
  { art: 'shard', name: 'Experiencia', es: 'se gasta sola', uses: [['Subir de nivel', 'Una vuelta de ruleta por nivel, y la nave gana casco, velocidad, daño y resistencia.']] },
];
export const SHIPS = [['claw', 'cada crédito vale el doble'], ['mercy', 'cada Repair da 50 de casco en vez de 30'], ['biodome', 'cada Repair carga además un cuarto del poder'], ['ark', 'algunos enemigos sueltan Repair'], ['commerce', 'cada cofre repara 25 de casco'], ['corsair', 'élites y jefes sueltan el doble de núcleos'], ['scrap', '+40 % de núcleos'], ['orrery', 'eliges entre cuatro cartas en vez de tres'], ['diamond', 'el cofre diamante sale diez veces más'], ['prism', 'el doble de mejoras raras'], ['seraph', 'subir de nivel repara 20 en vez de 6']];
