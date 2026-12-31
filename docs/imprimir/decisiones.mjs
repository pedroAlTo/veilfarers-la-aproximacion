// Todas las decisiones de la historia, tal como están escritas en docs/propuestas/guion-*.md.
// tipo: dialogo, vuelo, acto (contestar o no), sacrificio, ruta. rel: [quién, cuánto]; «otro» es el hermano que va a tu lado.
const K = (k, j) => [['Kai', k], ['Juno', j]].filter(([, n]) => n);
export const CAPITULOS = [
  { n: 'Capítulo 1', t: 'Una casilla', donde: 'Threshold Station · Bastion IX', d: [
    { t: 'La casilla', tipo: 'dialogo', q: 'El formulario pide el nombre del capitán y solo cabe uno.', o: [
      { n: 'Firmas tú', a: 'En la casilla va tu nombre. Si es Kai, con un barco dibujado.', r: [['otro', -1]], v: 'Cap. 5 o 7: es la firma que apaga la red. Cap. 7: Okoro reconoce la letra. Epílogo: un historiador la estudia.' },
      { n: 'Firma el otro', a: 'Le dejas la casilla.', r: [['otro', 1]], v: 'Ceder parece un regalo; en el cap. 5 será una acusación.' },
      { n: 'Callas', a: 'Fourteen escribe «el capitán».', r: [], v: 'Final 2: Fourteen lo vuelve a escribir igual.' }] },
    { t: 'La llamada de Hask', tipo: 'acto', q: 'Suena veinte segundos en pleno vuelo.', o: [
      { n: 'Contestas', a: '«Llamadme al pasar la puerta.»', r: [], v: 'Cap. 2: lo encontráis con la mano en el auricular. Cap. 8: podéis devolverle la llamada.' },
      { n: 'La dejas sonar', a: 'Queda «1 llamada perdida» en la esquina.', r: [], v: 'El aviso no se borra hasta despertar a Hask. Cap. 8: sigue ahí.' }] },
    { t: 'Dos avisos a la vez', tipo: 'vuelo', q: 'Solo da tiempo a uno, y nadie lo dice.', o: [
      { n: 'La Lanzadera Nueve', a: '41 personas, a salvo. Se pierde el repetidor.', r: K(1, -1), v: 'Cap. 2: cascos de naves que no oyeron a Okoro. Epílogo: el restaurante con una silla de más.' },
      { n: 'El repetidor', a: '600 naves oyen el aviso. La lanzadera calla.', r: K(-1, 1), v: 'Cap. 2: menos cascos, y uno es la lanzadera. Epílogo: 600 naves vuelven.' },
      { n: 'Ninguno', a: 'Llegas antes a la puerta, con más ventaja.', r: [['otro', -1]], v: 'Epílogo: «No se prestó ayuda. Para esto había casilla».' }] },
    { t: 'Dos portales', tipo: 'ruta', q: 'Dos llamadas de socorro.', o: [
      { n: 'A. Los mineros', a: 'Asteroid Belt. Despiertan Hask y Tikka.', r: [], v: 'Seventh Thread se queda con Corvane hasta el cap. 7.' },
      { n: 'B. La boya', a: 'Ship Graveyard. Despiertan Ivo y Seventh Thread.', r: [], v: 'Tikka se queda con Corvane hasta el cap. 7.' }] }] },
  { n: 'Capítulo 2', t: 'A estima', donde: 'A: Asteroid Belt · Quebranta.  B: Ship Graveyard · The Red Admiral', d: [
    { t: 'La luz', tipo: 'vuelo', q: 'Un faro que dice «paso libre» atrae a los perdidos.', o: [
      { n: 'La rompes', a: 'Los dormidos se quedan sin guía.', r: [...K(-1, 1), ['A: Tikka · B: Ivo', 1], ['A: Hask · B: Seventh', -1]], v: 'Cap. 7: Corvane viene con la mitad de naves. Epílogo: alguien pasa de largo y llega a casa.' },
      { n: 'La dejas', a: 'Sigue llegando gente.', r: [...K(1, -1), ['A: Hask · B: Seventh', 1], ['A: Tikka · B: Ivo', -1]], v: 'Cap. 7: Corvane viene con todas. Cap. 8: hay naves esperando en la puerta. Epílogo: un pueblo, La Izquierda.' }] },
    { t: 'El trato con Corvane', tipo: 'dialogo', q: 'Cambia un dormido (A: Ivo; B: Hask) por saber cómo cruzáis.', o: [
      { n: 'La verdad', a: '«Es la caja.» Uno más a bordo.', r: K(1, -1), v: 'Cap. 7: viene a por la caja, para sujetar una puerta abierta. Epílogo: el plano.' },
      { n: 'La mentira', a: '«Es el motor.» Uno más a bordo, y hoy es gratis.', r: [], v: 'Cap. 7: lo probó, y se perdió Perrin. Corvane −3, Ivo −3 y −1 con todos. Epílogo: Perrin pregunta la hora.' },
      { n: 'Callas o disparas', a: 'Se queda con él.', r: [...K(-1, 1), ['A: Hask', -1]], v: 'Cap. 7: «A la gente que no me contesta la recuerdo toda». Lo suelta entre las cápsulas.' }] },
    { t: 'El eco', tipo: 'acto', q: 'El Devorador llama por primera vez. Veinte segundos.', o: [
      { n: 'Contestas', a: 'Repite lo que dijisteis en el muelle.', r: [], v: 'Cap. 3: os sigue a 9 minutos, no a 15. Cap. 6: Celestia lo nota. Con Juno, se abre el camino raro.' },
      { n: 'No contestas', a: '«¿Ves? Un eco.»', r: [], v: 'Cap. 3: os sigue a 15 minutos. El camino raro se cierra.' }] },
    { t: 'Dos portales', tipo: 'ruta', q: 'Semillas o lancha de rescate.', o: [
      { n: 'A. Las semillas', a: 'Amber Hive. Despiertan Linden y Odile.', r: [], v: 'Cap. 6: la bronca de Linden u Odile. Cap. 8: Linden puede hablar con Sorrel.' },
      { n: 'B. La lancha', a: 'Crystal Hollow. Despiertan Bram y Caelis.', r: [], v: 'Cap. 6: la bronca de Bram. Caelis conoce a Celestia.' }] }] },
  { n: 'Capítulo 3', t: 'Ponerle nombre', donde: 'A: Amber Hive · The Wasp Queen.  B: Crystal Hollow · Boreal', d: [
    { t: 'La colmena', camino: 'A', tipo: 'vuelo', q: '341 dormidos cuidados por avispas que se comen a alguno.', o: [
      { n: 'La rompes', a: 'Todos libres, y nadie que los cuide.', r: [...K(1, -1), ['Odile', 1], ['Linden', -1]], v: 'Epílogo: nueve llegaron a alguna parte. Se escriben.' },
      { n: 'La dejas', a: 'Cuidados, menos alguno.', r: [...K(-1, 1), ['Linden', 1], ['Odile', -1]], v: 'Epílogo: quedan catorce celdas llenas.' }] },
    { t: 'El cristal', camino: 'B', tipo: 'vuelo', q: 'Guarda las últimas voces de la red, y se oye desde lejos.', o: [
      { n: 'Lo rompes', a: 'El Devorador pierde el rastro: 5 minutos más lejos.', r: [...K(-1, 1), ['Bram', 1], ['Caelis', -1]], v: 'Epílogo: la lista de Bram.' },
      { n: 'Lo dejas', a: 'Se conservan las voces, y él las oye.', r: [...K(1, -1), ['Caelis', 1], ['Bram', -1]], v: 'Epílogo: alguien oye que hay tarta, y hace una.' }] },
    { t: 'Los cien años', tipo: 'dialogo', q: 'Han pasado 103 años, y la tripulación no lo sabe.', o: [
      { n: 'Lo contáis', a: 'Uno deja su puesto un capítulo.', r: [['Juno', 1]], v: 'Cap. 4: vuelve a su sitio. Cap. 6: el Devorador lo repite y nadie se gira; +1 con todos. Cap. 8: acuden todos.' },
      { n: 'Lo tapáis', a: 'La tripulación, entera.', r: [['Kai', 1], ['Caelis', -1]], v: 'Cap. 4: Lisa disimula. Cap. 6: lo repite delante de todos; −3 con cada uno. Cap. 8: alguno no contesta.' },
      { n: 'Calláis', a: 'Un hueco en blanco en el diario.', r: [['Todos menos Seventh', -1]], v: 'Cap. 6: dicen que ya lo sabían; −1. Cap. 8: acuden, pero preguntan antes.' }] },
    { t: 'La línea', tipo: 'acto', q: '«¿Queréis que siga?» / «¿Me oyes? Yo a ti sí.»', o: [
      { n: 'Contestas', a: 'Y no cuelga nadie.', r: [], v: '3 minutos menos de ventaja. Con Juno, segundo paso del camino raro.' },
      { n: 'No contestas', a: 'Lo repite, muy bajito, y se apaga.', r: [], v: 'El camino raro se cierra.' }] }] },
  { n: 'Capítulo 4', t: 'Día uno', donde: 'La tormenta y el Prosperity, dos veces', d: [
    { t: 'Lo de anoche', tipo: 'dialogo', q: 'El otro estuvo a punto de decirte algo porque «no contaba».', o: [
      { n: 'Preguntas', a: 'Se cierra.', r: [['otro', -1]], v: 'Cap. 7: la pelea.' },
      { n: 'Lo dejas estar', a: 'Lo agradece.', r: [['otro', 1]], v: 'Cap. 7: la pelea.' },
      { n: 'Callas', a: 'Nada.', r: [], v: 'Cap. 7: la pelea.' }] },
    { t: 'La línea', tipo: 'acto', q: '«Eso ya lo has dicho.» Ayer, a esta hora, no llamó nadie.', o: [
      { n: 'Contestas', a: '«Yo a vosotros sí.»', r: [], v: '3 minutos menos. Con Juno, tercer paso del camino raro.' },
      { n: 'No contestas', a: 'Mira hasta el último segundo, y se apaga.', r: [], v: 'El camino raro se cierra.' }] },
    { t: 'La petición', tipo: 'vuelo', q: 'Hask o Ivo pide que volváis a por los suyos.', o: [
      { n: 'Vais', a: 'Los tiene Corvane. Os da un recibo. Cuesta 5 minutos.', r: [...K(1, -1), ['A: Hask · B: Ivo', 2]], v: 'Cap. 7: «Un recibo es un recibo»: los devuelve. Epílogo: siete platos sucios.' },
      { n: 'No vais', a: '«Era por dar una vuelta.» No vuelve a pedir nada.', r: [...K(-1, 1), ['A: Hask · B: Ivo', -2]], v: 'Cap. 6: quién os apoya. Epílogo: el recibo, en una nave vacía.' }] },
    { t: 'La caja de Lisa', tipo: 'sacrificio', q: 'Hace el trabajo de la vuestra. Se puede preguntar el precio antes.', o: [
      { n: 'La enchufáis', a: 'La mejor recompensa. A nueve personas se les repite el día 37&nbsp;620 veces.', r: [...K(-1, 1), ['Lisa, sabiéndolo', -3], ['Lisa, sin preguntar', -2]], v: 'Hydros Prime y cap. 5: la caja va llena. Epílogo: el cuaderno acaba en el día 178.' },
      { n: 'No la enchufáis', a: 'La caja tose.', r: [...K(1, -1), ['Lisa', 1]], v: 'Hydros Prime: llegáis en reserva. Epílogo: llaman a la puerta. Día 179.' }] }] },
  { n: 'Hydros Prime', t: 'En reserva', donde: 'Hydros Prime · El Leviatán', d: [
    { t: 'La baliza', tipo: 'sacrificio', q: 'Se cae una pieza de dos créditos, pidiendo socorro con tu nombre. Contact pide que la cojáis.', o: [
      { n: 'Bajáis a por ella', a: 'Cuesta vuestra mejora más avanzada.', r: [...K(1, -1), ['Contact', 2]], v: 'Cap. 6: Contact os debe una. Después de los créditos: dos viajeros a los que no les pasa nada.' },
      { n: 'Os vais', a: 'La luz se queda abajo, diciendo tu nombre.', r: [...K(-1, 1), ['Contact', -1]], v: 'Después de los créditos: dos viajeros que la oyen.' }] },
    { t: 'Dos portales', tipo: 'ruta', q: '«Archivo flotante» o «jardín en órbita».', o: [
      { n: 'A. El archivo', a: 'Data Vault. Despiertan Vashti y Setsu.', r: [], v: 'Sabréis quién apagó la red. El porqué, en el cap. 7.' },
      { n: 'B. El jardín', a: 'Orbital Garden. Despiertan Imani y Eventide.', r: [], v: 'Sabréis por qué. El quién, en el cap. 7. Conocéis a Sorrel.' }] }] },
  { n: 'Capítulo 5', t: 'La firma', donde: 'A: Data Vault · Celestial Engine.  B: Orbital Garden · Dionaea', d: [
    { t: 'De quién es la firma', camino: 'A aquí; B, en el cap. 7', tipo: 'dialogo', q: 'La red la apagó un capitán Marrow.', o: [
      { n: 'Se la echas', a: '«Está ahí su nombre.»', r: [['otro', -2]], v: 'Cap. 7: es lo primero que te tira a la cara. Es lo que más empuja al Final 3. Si se la echas a Fourteen: −2 con él y −1 con el otro.' },
      { n: 'La repartes', a: '«Los dos. Aunque no quepa.»', r: [['otro', 1]], v: 'Cap. 7: «Dijiste que era de los dos». Final 2: la casilla con dos firmas.' },
      { n: 'Callas', a: 'Fourteen dirá que lo está buscando.', r: [], v: 'Cap. 7: Okoro la lee delante de todos.' }] },
    { t: 'El índice', camino: 'A', tipo: 'vuelo', q: 'Dice dónde vive todo el mundo, también quien pidió que no constara. Contact pide que lo queméis.', o: [
      { n: 'Lo quemáis', a: 'Tres torres apagadas. 41 sitios a salvo.', r: [...K(1, -1), ['Contact', 2], ['Vashti', -3]], v: 'Cap. 6: Vashti no os habla. Epílogo: naves que se pierden, y 41 sitios que siguen sin salir.' },
      { n: 'Lo dejáis', a: 'Contact cuelga.', r: [...K(-1, 1), ['Vashti', 2], ['Contact', -2]], v: 'Cap. 6: pide lo suyo igual, y le cuesta más. Epílogo: alguien visita el sitio treinta y dos.' }] },
    { t: 'La promesa', camino: 'B', tipo: 'dialogo', q: 'Sorrel quiere que cerréis la última puerta.', o: [
      { n: 'Lo prometéis', a: 'Una ramita verde en el ala izquierda.', r: [...K(-1, 1), ['Sorrel', 2]], v: 'Cap. 7: el paso está abierto. Cap. 8: si vais a la puerta que suena, la espina se cierra.' },
      { n: 'Os negáis', a: '«Entonces os quedáis fuera.»', r: [...K(1, -1), ['Sorrel', -2]], v: 'Cap. 7: el paso está cerrado, y hay que abrirlo a tiros.' },
      { n: 'Calláis', a: '«El ruido aprende.»', r: [['Sorrel', 1]], v: 'Cap. 7: el paso está a medio abrir. Cap. 8: espera, y pregunta.' }] },
    { t: '¿Quién eres?', tipo: 'dialogo', q: 'Contact está en paz con vosotros: os debe una respuesta.', o: [
      { n: 'Preguntáis', a: 'Contesta. Fourteen lo tacha del diario.', r: [['Contact', -2]], v: 'Cap. 6: propone un trato en vez de pedir un favor. Epílogo: alguien levanta la tinta con vapor.' },
      { n: 'Decís que no', a: '«Quédatela.» Os debe una para siempre.', r: [['Contact', 2]], v: 'Empieza a contar cosas sin que se las pregunten. Epílogo: «Alto. Con disfraz».' },
      { n: 'Calláis', a: 'Da los minutos dos veces.', r: [['Contact', 1]], v: 'Llama un poco más.' }] },
    { t: 'La línea', tipo: 'acto', q: '«¿Te espera alguien?»', o: [
      { n: 'Contestas', a: 'Con Juno: «…No. Ya no».', r: [], v: '3 minutos menos. Con Juno, si ha contestado siempre, aparece un icono junto a su nombre.' },
      { n: 'No contestas', a: 'Se apaga.', r: [], v: 'El camino raro se cierra.' }] },
    { t: 'Dos llamadas', tipo: 'ruta', q: 'Una baliza muy educada, o Contact, que pide un favor.', o: [
      { n: 'A. El templo', a: 'Eclipse Temple. Despierta Leandro, y puede que Varga.', r: [], v: 'Cap. 8: su ayuda en la pelea.' },
      { n: 'B. La cápsula', a: 'Abyssal Reef. Nyx, despierta o dormida.', r: [], v: 'Cap. 8: contesta ella, o la abre él.' }] }] },
  { n: 'Capítulo 6', t: 'Un favor', donde: 'A: Eclipse Temple · Meridian.  B: Abyssal Reef · The Trench', d: [
    { t: 'El ciento doce', camino: 'A', tipo: 'sacrificio', q: 'Queda energía para una cápsula. Para Varga hace falta la vuestra.', o: [
      { n: 'Entregáis la mejora', a: 'Varga, a bordo.', r: [['Kai', 1], ['Leandro', 1]], v: 'Cap. 7: Varga va en el segundo asiento. Epílogo: «Fin del depósito».' },
      { n: 'La guardáis', a: 'Varga no despierta.', r: [['Kai', -1], ['Leandro', -2]], v: 'Cap. 7: el asiento va vacío. Epílogo: una chaqueta en el gancho ciento doce.' }] },
    { t: 'El faro del templo', camino: 'A', tipo: 'vuelo', q: 'Anuncia a todo el mundo quién está en casa.', o: [
      { n: 'Lo apagáis', a: 'El Devorador, 5 minutos más lejos.', r: [...K(-1, 1), ['Leandro', -1]], v: 'Epílogo: el chambelán dice que no hay nadie, una vez por hora.' },
      { n: 'Lo dejáis', a: 'El Devorador, 3 minutos más cerca.', r: [...K(1, -1), ['Leandro', 1]], v: 'Cap. 7: se le oye por las paredes. Cap. 8: hay naves en la puerta. Epílogo: llega un cuarto.' }] },
    { t: 'La cápsula', camino: 'B', tipo: 'sacrificio', q: 'Contact pide que no la abráis, y no dice por qué.', o: [
      { n: 'La abrís', a: 'No cuesta nada. Sube Nyx.', r: [...K(-1, 1), ['Contact', -3], ['Nyx', 1]], v: 'Cap. 6: lo que vio Nyx. Cap. 8: contesta ella. Epílogo: rechaza un encargo.' },
      { n: 'La dejáis cerrada', a: 'Cuesta vuestra mejor mejora.', r: [...K(1, -1), ['Contact', 3]], v: 'Contact deja de llevar la cuenta. Cap. 8: la abre él. Cuenta como rescate.' }] },
    { t: 'La bronca', tipo: 'dialogo', q: 'Dos de a bordo descubren lo que se hicieron. Os oyen todos.', o: [
      { n: 'La verdad', a: 'Cuentas lo tuyo: el papel, o la alarma.', r: [['Los dos', 1]], v: 'Cap. 7: ya se ha dicho media frase. Cap. 8: pelean juntos, y su ayuda dura el doble. Epílogo: su entrada.' },
      { n: 'La tapas', a: 'Se callan, cada uno por un pasillo.', r: [], v: 'Cap. 8: uno de los dos no está en su puesto.' },
      { n: 'Dejas que siga', a: 'Dura toda la fase.', r: [['Los dos', -1]], v: 'Cap. 8: están, cada uno por su lado.' }] },
    { t: 'Delante de todos', tipo: 'acto', q: '«¿Estás en una fiesta?», con toda la mesa mirando.', o: [
      { n: 'Contestas', a: '«Más o menos. Hay sopa.»', r: [], v: '3 minutos menos. Con Juno, Kai pregunta cuántas veces se lo ha preguntado.' },
      { n: 'No contestas', a: 'Se oye hervir la sopa.', r: [], v: 'El camino raro se cierra.' }] }] },
  { n: 'Capítulo 7', t: 'Dos sillas', donde: 'Inside the Star-Eater · Red Wake · La garganta de Systole', d: [
    { t: 'La pelea', tipo: 'dialogo', q: 'Se dicen por fin lo del papel y lo de la alarma.', o: [
      { n: 'Devuelves el golpe', a: 'Es verdad. Las dos cosas son verdad.', r: [['otro', -3]], v: 'Cap. 8: casi siempre, el Final 3.' },
      { n: 'Cedes el mando', a: 'Te levantas de la silla.', r: [['otro', 3]], v: 'Cap. 8: sigue a tu lado, aunque vinierais mal.' },
      { n: 'Callas', a: '«Que digas algo.»', r: [['otro', -1]], v: 'Cap. 8: os habláis con frases de trabajo.' }] },
    { t: 'Las cápsulas o Corvane', tipo: 'vuelo', q: 'Suelta a los suyos hacia un lado y se va hacia el otro.', o: [
      { n: 'Las recogéis', a: 'Suben los que se quedaron con él en el cap. 2.', r: [...K(1, -1), ['Hask', 1], ['Seventh', 1]], v: 'Cap. 8: Corvane espera en la puerta, y ayudan los que recogisteis.' },
      { n: 'Lo perseguís', a: 'Las luces se apagan detrás, una a una.', r: [...K(-1, 1), ['Hask', -2]], v: 'Lleva a la decisión siguiente.' }] },
    { t: 'Treinta y dos', camino: 'solo si lo perseguís', tipo: 'dialogo', q: 'Corvane, en su cementerio, con té para dos.', o: [
      { n: 'Lo subís', a: 'Se leen los 32 nombres. Friega.', r: [...K(1, -1), ['Hask, Ivo, Seventh', -1]], v: 'Cap. 8: sujeta la puerta. Epílogo: friega; le salen 33.' },
      { n: 'Lo dejáis o calláis', a: 'Delante de la primera cápsula, con la mano en el cierre.', r: K(-1, 1), v: 'Epílogo: en un casco han hecho té. Hay dos tazas.' }] },
    { t: 'El corazón', tipo: 'vuelo', q: 'Al caer Systole, su corazón se queda al descubierto.', o: [
      { n: 'Os marcháis', a: 'Tose, y salen tres cápsulas sin nombre.', r: [['Kai', 1]], v: 'Epílogo: una nave la oye toser en la oscuridad.' },
      { n: 'La matáis', a: 'Un atajo. El Devorador se para con ella.', r: [['Juno', 1]], v: 'Epílogo: por ahí ya no pasa nadie.' }] },
    { t: 'La línea', tipo: 'acto', q: '«Hay dos sillas.»', o: [
      { n: 'Contestas', a: 'Te pasa lo que el otro ha dicho en otra habitación.', r: [['otro', 1]], v: '2 minutos menos. Con Juno, último paso del camino raro.' },
      { n: 'No contestas', a: 'La frase se queda ahí, y se apaga.', r: [], v: 'El camino raro se cierra.' }] }] },
  { n: 'Capítulo 8', t: '14:26', donde: 'The Maw · Heart of the Devourer', d: [
    { t: 'Una llamada perdida', tipo: 'acto', q: 'Hay red durante un minuto. Es la primera vez que llamas tú.', o: [
      { n: 'Llamas a Hask', a: 'Suena, muy bajito, todo el capítulo.', r: [], v: 'El último segundo de cada final. Final 2: descuelga.' },
      { n: 'No llamas', a: '«¿Qué le íbamos a decir?»', r: [], v: 'El aviso se queda en la esquina.' }] },
    { t: 'Dos hojas', camino: 'lo decide cómo estéis', tipo: 'auto', q: 'El papel de Juno y el registro que apagó Kai.', o: [
      { n: 'El otro, en cero o más', a: 'Fourteen las grapa: un formulario con dos firmas.', r: [], v: 'Final 1: la hoja se queda firmada. Final 2: firman los dos.' },
      { n: 'El otro, en negativo', a: 'Un papel doblado en tu silla. Nadie en la puerta.', r: [], v: 'Final 3: el diario del que volvió.' }] },
    { t: 'La última puerta', tipo: 'ruta', q: 'Detrás de una se oye a todo el mundo. Detrás de la otra, nada.', o: [
      { n: 'La que suena', a: 'Con el otro en cero o más.', r: [], v: 'Final 1. Casa. Nave: Goshawk.' },
      { n: 'La que calla', a: 'Con el otro en cero o más.', r: [], v: 'Final 2. La orden del capitán. Nave: Swift.' },
      { n: 'Cualquiera', a: 'Con el otro en negativo: él entra por la otra.', r: [], v: 'Final 3. Una casilla. Nave: Aeon.' }] }] }];
// Lo que vuelve: cada hilo de principio a fin.
export const HILOS = [
  ['Los hermanos', [['1', 'La casilla'], ['4', 'Lo que casi se dicen'], ['5 o 7', 'De quién es la firma'], ['6', 'La verdad en la bronca'], ['7', 'La pelea'], ['8', 'Dos hojas'], ['Final', 'Juntos, o uno por cada puerta']]],
  ['Hask', [['1', 'Llama a comer'], ['2', 'Dormido con el auricular, o en manos de Corvane'], ['4', 'Pide volver'], ['7', 'El recibo: siete platos'], ['8', 'Lo llamáis'], ['Final', 'Descuelga']]],
  ['Corvane', [['2', 'Verdad, mentira o silencio'], ['4', 'Un recibo por siete huéspedes'], ['7', 'Viene a por lo suyo. Las cápsulas. Treinta y dos'], ['8', 'Sujeta la puerta'], ['Epílogo', 'El plano, Perrin, o el té']]],
  ['Las luces', [['2', 'La luz de Ivo'], ['6', 'El faro del templo'], ['7', 'Con cuántas naves viene Corvane'], ['8', 'Quién espera en la puerta'], ['Epílogo', 'La Izquierda; el cuarto visitante']]],
  ['Los cien años', [['3', '¿Lo apunto?'], ['4', 'Lisa disimula, o no hace falta'], ['6', 'El Devorador lo dice en la cena'], ['8', 'Quién contesta a la lista'], ['Epílogo', '«Nos lo dijeron antes de cenar»']]],
  ['Contact', [['1', '«Contraoferta. No»'], ['Hydros', 'La baliza'], ['5', 'El índice. ¿Quién eres?'], ['6', 'Un café. La cápsula'], ['8', 'Ya no le hace falta preguntar'], ['Epílogo', '«Con disfraz». Dos cafés']]],
  ['Sorrel', [['5', 'La promesa'], ['7', 'El paso'], ['8', 'Con Linden, la flor'], ['Epílogo', 'Un hueco en la valla, o nudillos por dentro']]],
  ['Las parejas', [['3 y 5', 'Quién subió en cada uno'], ['6', 'La bronca'], ['8', 'Pelean juntos, falta uno, o cada uno por su lado'], ['Epílogo', 'Su entrada en el diario']]]];
export const PAREJAS = [['Linden y Setsu', '3 A y 5 A', 'La fibra viva'], ['Bram y Vashti', '3 B y 5 A', 'La orden repetida'], ['Odile y Eventide', '3 A y 5 B', 'Once minutos'], ['Bram e Imani', '3 B y 5 B', 'Llegaron el jueves']];
export const DEVORADOR = [['Al salir del cap. 2, si no contestaste al eco', '15 min'], ['Al salir del cap. 2, si contestaste', '9 min'], ['Cristal roto (3 B)', '+5'], ['Contestar en los caps. 3, 4, 5 y 6', '−3 cada vez'], ['Ir a por los de Hask o Ivo (4)', '−5'], ['Apagar el faro del templo (6 A)', '+5'], ['Dejarlo encendido (6 A)', '−3'], ['Contestar en el cap. 7', '−2'], ['Pared escondida de la garganta (7)', '+5'], ['Matar a la bestia (7)', 'Se para con ella']];
export const RARO = [['2', '«¿Quién es?»'], ['3', '«Sigue.» / «Te oigo.»'], ['4', 'Contesta otra vez'], ['5', '«…No. Ya no.» Aparece un icono'], ['6', '«No me preguntes eso con todos aquí.»'], ['7', '«Una es suya.»'], ['8', 'La mano en el cristal'], ['Última página', 'Cincuenta años de «Bien. ¿Y tú?»']];
// Quién, dónde sube, qué lo sube, qué lo baja, qué hace en la última pelea.
export const GENTE = [
  ['Hask', '2 A, o por el trato en 2 B; si no, 7', 'Dejar la luz +1. Ir a por los suyos +2. Recoger las cápsulas +1', 'Romper la luz −1. Callar con Corvane −1. No ir −2. Perseguir −2. Subir a Corvane −1', 'Arregla el casco todo el rato'],
  ['Tikka', '2 A; si no, 7', 'Romper la luz +1', 'Dejar la luz −1', 'La carga y el poder se llenan más deprisa'],
  ['Ivo', '2 B, o por el trato en 2 A; si no, 7', 'Romper la luz +1. Ir a por los suyos +2', 'Dejar la luz −1. No ir −2. La mentira −3. Subir a Corvane −1', 'Cruza la pantalla disparando'],
  ['Seventh Thread', '2 B; si no, 7', 'Dejar la luz +1. Recoger las cápsulas +1', 'Romper la luz −1. Subir a Corvane −1', 'Ata a los enemigos pequeños'],
  ['Linden', '3 A', 'Dejar la colmena +1. La verdad en la bronca +1', 'Romperla −1. Dejar que siga la bronca −1', 'Una luz que cura'],
  ['Odile', '3 A', 'Romper la colmena +1. La verdad +1', 'Dejarla −1. Dejar que siga −1', 'Un cofre gratis'],
  ['Bram', '3 B', 'Romper el cristal +1. La verdad +1', 'Dejarlo −1. Dejar que siga −1', 'Un escudo delante de la nave'],
  ['Caelis', '3 B', 'Dejar el cristal +1', 'Romperlo −1. Tapar los cien años −1', 'Avisa antes de cada ataque'],
  ['Lisa Park', '4 (sube con +2)', 'Contestarle distinto la segunda vez +1. No enchufar +1', 'Enchufar: −3 o −2', 'Todo suelta más'],
  ['Vashti', '5 A', 'Dejar el índice +2. La verdad +1', 'Quemarlo −3. Dejar que siga −1', 'Más daño'],
  ['Setsu', '5 A', 'La verdad en la bronca +1', 'Dejar que siga −1', 'Apaga las defensas de una en una'],
  ['Imani', '5 B', 'La verdad en la bronca +1', 'Dejar que siga −1', 'Un rato sin que os toque nada'],
  ['Eventide', '5 B', 'La verdad en la bronca +1', 'Dejar que siga −1', 'Una vida más'],
  ['Leandro', '6 A', 'Entregar la mejora +1. Dejar el faro +1', 'Guardarla −2. Apagar el faro −1', 'Se anuncia, y van a por él'],
  ['Varga', '6 A, si pagáis', '', '', 'Fuego pesado'],
  ['Nyx', '6 B, o 8 si no la abrís', 'Abrir la cápsula +1', '', 'Los objetos vienen solos'],
  ['Celestia', '6', '', '', 'El Devorador se queda quieto unos segundos'],
  ['Okoro', '7', '', '', 'Una segunda oportunidad'],
  ['Contact', 'No sube: os sigue', 'Baliza +2. Índice quemado +2. No preguntar +2; callar +1. Cápsula cerrada +3', 'Baliza −1. Índice −2. Preguntar −2. Abrir la cápsula −3', ''],
  ['Todos los de 2 y 3', '', 'Contar los cien años: +1 en el cap. 6', 'Callar −1 y otro −1. Taparlos −3. La mentira a Corvane −1', '']];
