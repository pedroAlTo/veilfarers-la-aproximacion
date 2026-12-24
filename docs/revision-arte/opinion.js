// Lo que pienso yo de cada pieza en cada región. Es solo una propuesta: decide quien revisa.
const SUMMARY = {
  threshold: 'Es la región más coherente. Lo que desentona es viejo: la antorcha con su trozo de tubería cortado y las cajas grises.',
  belt: 'Lo marrón y dorado funciona. Sobran las piezas de estación, las raíces azul grisáceo y los cristales violetas.',
  eater: 'Conviven dos dibujos de lo orgánico: el nuevo (rojo con ámbar) y el antiguo (rosa pálido, con la base cortada en recto). Los restos de nave rojos y las piezas de estación no pintan nada aquí.',
  storm: 'Las piezas nuevas son góticas y violetas. Las antiguas son cristal celeste sobre piedra gris: parecen de otra región.',
  graveyard: 'Muy unida gracias al rojo oxidado. Poco que tocar.',
  hollow: 'El hielo azul manda. Lo violeta y lo marrón rompen la paleta.',
  forge: 'Magma y bronce. La flota violeta y los cubos grises son lo que más choca.',
  maw: 'Como el Star-Eater: lo rosa pálido y lo verde ácido compiten con el rojo y ámbar.',
  vault: 'Funciona con el neón magenta y cian. Sobran las piezas claras de estación.',
  hour: 'Mármol y oro. Los cristales grises y las columnas mecánicas son de otra región.',
  cradle: 'Ámbar y quitina. Lo rosa y lo verde vienen de Star-Eater.',
  garden: 'El jardín es precioso, pero lo invaden naves militares grises, bichos violetas y piezas de estación.',
  hive: 'Ámbar muy fuerte. Los bichos violetas, repetidos de otras regiones, tapan a las avispas y escarabajos nuevos.',
  reef: 'Coral y turquesa. Los peces nuevos son lo mejor; sobran las piezas de estación y el gris.',
  temple: 'La que peor mezcla: mármol y oro con 65 columnas mecánicas colgando del techo.',
  datavault: 'Neón magenta y cian. Desentonan los cubos grises y las naves con óxido.',
  items: 'Objetos, misiones y recompensas que salen en todas las regiones.', ships: 'Las naves jugables, a su tamaño en partida.',
};
const OPINION = (() => {
  const set = s => new Set(s.split(' ')), HOME = { '01': 'threshold', '02': 'belt', '03': 'eater maw', '04': 'storm', '05': 'hollow', '06': 'forge', '07': 'garden', '08': 'temple hour', '09': 'hive cradle', 10: 'datavault vault', 11: 'reef', 12: 'graveyard' }, live = set('eater maw hive cradle garden reef'), tech = set('threshold graveyard forge datavault vault');
  const boxy = set('torch bluetorch catwalk obelisk geyser geyser2 tentacles teeth roe tumour roots glands crystals'), station = set('spiral vessel crane2 coil tube boiler'), grey = set('cube crateface debris rubble rockmid rockbig'), crystal = set('gemceil gemfloor pedestal pedestal2 glasspillar glasspillar2 gemfloat bluecube arch gemrock spikes icicles'), violet = set('ruins amethyst crystals monolith obelisk ruinisle'), flesh = set('roe teeth tumour tentacles isle isle2 heart glands drip clutch geyser cellgold cellviolet bone1 bone2 bone3');
  const fleet = set('scout wasp dart disk ironclad mechabug layer stalker barrier sentry bomber skimmer strike flak rail artillery laserturret emp barrel gunner walker dread'), beasts = set('swarmer parasite finned beetle mosquito carapace reaper weaver carrier plasma spinner2 fang xiphos hunter frigate cruiser cannon bioturret spike leviathan behemoth');
  const say = (v, why) => ({ v, why });
  return (place, key) => {
    const id = key.slice(2);
    if (place === 'items') return id === 'jewel' ? say('redo', 'Es la única pieza que se amplía con la vista normal: el dibujo es más pequeño que su tamaño en pantalla y se ve borrosa.') : null;
    if (place === 'ships') return null;
    if (key.startsWith('d_')) {
      const set = id.match(/^p(\d\d)_/); if (set) return (HOME[set[1]] || '').split(' ').includes(place) ? null : say('out', set[1] === '01' ? 'Es una pieza de la estación, blanca y limpia: no pertenece a este sitio.' : 'Es resto de nave rojo y blanco: solo tiene sentido en el cementerio.');
      if ((id === 'column' || id === 'column2') && !tech.has(place)) return say('out', 'Columna mecánica azul grisácea. Aquí parece un trozo de otro juego.');
      if (station.has(id) && !tech.has(place)) return say('out', 'Maquinaria de estación en un sitio que no lo es.');
      if (id === 'roots' && place !== 'storm') return say('out', 'Raíz con cables, azul y violeta, con el borde de arriba recto. Se repite mucho y no es de esta paleta.');
      if (id === 'torch' && place !== 'forge') return say('out', 'Trae pegado un trozo de tubería cortado en recto, así que parece un recorte.');
      if (id === 'glowcell' && place !== 'reef') return say('out', 'Célula turquesa brillante: solo casa con el arrecife.');
      if (grey.has(id)) { if (id.startsWith('rock') || id === 'rubble') return place === 'belt' || place === 'graveyard' ? say('tint', 'Roca gris neutra: con el color de la región se integraría.') : say('out', 'Roca gris genérica, sin relación con el suelo de aquí.'); return tech.has(place) ? say('tint', 'Gris plano al lado de piezas con mucho color: pide el tono de la región.') : say('out', 'Caja o chatarra gris genérica.'); }
      if (id === 'gemmine' && place === 'hollow') return say('out', 'Roca marrón con andamio: es del cinturón.');
      if (id === 'dishrock' && place === 'graveyard') return say('out', 'Roca con antena: es del cinturón.');
      if (id === 'ruinisle' && place !== 'storm') return say('out', 'Ruina violeta de Veil Storm.');
      if (violet.has(id) && !['storm'].includes(place)) return say('out', 'Violeta en una región que no lo es.');
      if (crystal.has(id) && place === 'storm') return say('tint', 'Cristal celeste sobre piedra gris: llevado al violeta encajaría con las piezas góticas.');
      if (crystal.has(id) && !['hollow', 'storm'].includes(place)) return say('out', 'Cristal celeste de Crystal Hollow.');
      if ((id === 'islebig' || id === 'islemid') && place !== 'hollow') return say(place === 'storm' ? 'tint' : 'out', 'Isla de roca gris con cristal azul.');
      if (id === 'geyser2') return say('out', 'Humo violeta y base cortada en recto.');
      if (['glands', 'drip', 'clutch', 'geyser'].includes(id)) return ['hive', 'cradle'].includes(place) ? say('out', 'Verde ácido y rosa entre el ámbar.') : say('tint', 'El verde ácido compite con el ámbar de las piezas nuevas: en ámbar encajaría.');
      if (['cellgold', 'cellviolet'].includes(id) || flesh.has(id) && id !== 'heart' && !id.startsWith('bone')) return ['eater', 'maw'].includes(place) ? say(boxy.has(id) ? 'redo' : 'tint', boxy.has(id) ? 'Rosa pálido y con la base cortada en recto; tenemos piezas nuevas que hacen lo mismo mejor.' : 'Rosa pálido: oscurecido hacia el rojo de las piezas nuevas encajaría.') : say('out', 'Tejido rosa que no es de esta región.');
      if (id === 'heart') return null;
      if (boxy.has(id)) return say('redo', 'Tiene la base o un borde cortado en recto y se nota el recorte.');
      return null;
    }
    if (place === 'garden' && fleet.has(id)) return say('out', 'Nave militar gris en el jardín. Briar, Flytrap y Orchard pueden llevar el peso.');
    if (live.has(place) && fleet.has(id)) return say('out', 'Máquina de guerra entre criaturas.');
    if (id === 'gunner') return say('redo', 'Lleva letras legibles en el casco y más grano que los demás.');
    if (['storm', 'temple', 'hour'].includes(place) && fleet.has(id)) return say('out', 'Nave gris con óxido: no es de este sitio.');
    if (fleet.has(id) && ['datavault', 'forge'].includes(place)) return say('tint', place === 'forge' ? 'Con el cobre de la fragua parecería de la casa.' : 'Con el azul de Checksum y Vector parecería de la casa.');
    if (place === 'hollow' && fleet.has(id)) return say('out', 'Nave gris entre criaturas y hielo.');
    if (beasts.has(id) && place !== 'storm') { if (['forge', 'datavault', 'vault', 'graveyard', 'temple'].includes(place)) return say('out', 'Criatura o nave violeta de Veil Storm.'); return say('tint', `Violeta en todas las regiones: ${{ eater: 'en rojo hueso', maw: 'en rojo hueso', hive: 'en ámbar', cradle: 'en ámbar', garden: 'en verde', reef: 'en turquesa y coral', hollow: 'en azul hielo' }[place] || 'con el color de la región'} sería de aquí.`); }
    if (['horus', 'umbra', 'ziggurat'].includes(id) && place === 'storm') return say('out', 'Oro del templo del eclipse.');
    if (['checksum', 'vector', 'stack'].includes(id) && place === 'forge') return say('out', 'Son de Data Vault.');
    if (['shardling', 'iris', 'geode'].includes(id)) return null;
    if (id === 'krill' && place === 'temple') return say('out', 'Medusa: es del arrecife.');
    return null;
  };
})();
