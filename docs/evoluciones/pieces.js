// The pieces, in Spanish. The ids are those of src/data; tests/list.test.js checks that none is missing.
window.PIECES = [
  ['Armas', {
    cannon: ['Pulse Cannon', 'Cañón de pulso', 'Dispara recto hacia delante. Al subir: más disparos, más daño y atraviesa a un enemigo.'],
    laser: ['Laser', 'Láser', 'Un rayo que atraviesa todo lo que hay en línea. Al subir: más daño, recarga antes, más ancho y también dispara hacia atrás.'],
    missile: ['Missiles', 'Misiles', 'Buscan enemigos y explotan. Al subir: más misiles, más daño y explosión mayor.'],
    option: ['Wingmen', 'Escoltas', 'Naves pequeñas que te siguen y disparan. Al subir: más escoltas y más daño.'],
    field: ['Veil Field', 'Campo del Velo', 'Daña lo que se acerca. Al subir: más ancho y más daño.'],
    pearl: ['Pearl', 'Perla', 'Gira a tu alrededor, hace daño y para balas. Al subir: más perlas y más daño.'],
    arc: ['Ion Arc', 'Arco iónico', 'Un relámpago que salta entre enemigos. Al subir: más saltos, más daño y recarga antes.'],
    turret: ['Turret Fire', 'Torreta', 'Da la vuelta al casco y dispara muy rápido hacia donde va la nave. Al subir: más daño, más cadencia y un segundo cañón.'],
  }],
  ['Módulos', {
    hull: ['Hull', 'Casco', '+25 de casco por nivel.'],
    armour: ['Armor', 'Armadura', '−1,5 de daño en cada golpe por nivel.'],
    shield: ['Shields', 'Escudos', 'Cada carga absorbe un golpe entero y se recupera. De 1 a 3 cargas.'],
    speed: ['Engines', 'Motores', '+9 % de velocidad por nivel.'],
    damage: ['Base Damage', 'Daño base', '+10 % de daño por nivel.'],
    crit: ['Critical', 'Crítico', '+5 % de probabilidad de crítico por nivel.'],
    haste: ['Fire Rate', 'Cadencia', '−7 % de recarga por nivel.'],
    area: ['Area', 'Área', '+10 % de área por nivel.'],
    magnet: ['Magnet', 'Imán', '+60 % de alcance por nivel. Desde el nivel 3 atrae cada cierto tiempo toda la pantalla.'],
    luck: ['Luck', 'Suerte', '+15 % de mejoras raras por nivel.'],
    learn: ['Learning', 'Aprendizaje', '+10 % de experiencia por nivel.'],
    hope: ['Hope', 'Hope', '+12 % de Hope por nivel: el poder de la nave se carga antes.'],
  }],
  ['Evoluciones', {
    megamagnet: ['Mega Magnet', 'Mega imán', 'Luck + Magnet.'], reflector: ['Energy Reflector', 'Reflector de energía', 'Hull + Armor.'], darkmatter: ['Black Matter', 'Materia negra', 'Base Damage + Critical.'],
    lifesupport: ['Advanced Life Support', 'Sistemas vitales avanzados', 'Hope + Learning.'], dynamic: ['Dynamic Shields', 'Escudos dinámicos', 'Engines + Shields.'], megareload: ['Mega Reload', 'Mega recarga', 'Area + Fire Rate.'],
    cluster: ['Cluster Launchers', 'Lanzadores de racimo', 'Missiles + Wingmen.'],
  }],
];
// What is already in the game: pieces, name, what it does and what each rank improves.
window.DONE = [
  ['Tus siete evoluciones', 'Hacen falta las dos piezas a nivel 5. Se conservan las dos y la evolución tiene 5 rangos propios.', {
    cluster: [['missile', 'option'], 'Cluster Launchers', 'Las escoltas lanzan misiles que explotan en área y sueltan dos micro-misiles, que vuelven a explotar y a dividirse. Solo se dividen si aciertan.', 'Daño: 24, 30, 37, 45 y 56. Ramificaciones: 2, 3, 4, 5 y 5. También crece el área.'],
    megamagnet: [['luck', 'magnet'], 'Mega Magnet', 'Cada cristal de experiencia que recoges suelta un pulso que hace daño.', 'Daño del pulso: 9, 14, 20, 28 y 38. También crece el alcance.'],
    reflector: [['hull', 'armour'], 'Energy Reflector', 'Absorbe parte de cada golpe y lo devuelve al enemigo más cercano; de ahí salta a otros.', 'Absorbe 15, 20, 26, 32 y 40 %. Alcanza a 4, 8, 12, 16 y 20 enemigos.'],
    darkmatter: [['damage', 'crit'], 'Black Matter', 'Los críticos abren una explosión de energía oscura que se queda en el sitio.', 'Daño: 10, 15, 21, 28 y 37. Dura de 2 a 4 segundos. También crece el área. Como mucho hay 8 a la vez.'],
    lifesupport: [['hope', 'learn'], 'Advanced Life Support', 'Cada cristal de experiencia repara el casco.', 'De 0,01 % a 0,05 % del casco por cristal.'],
    dynamic: [['speed', 'shield'], 'Dynamic Shields', 'Cuanta más distancia recorres sin parar, antes se recargan los escudos.', 'Hasta 50, 90, 130, 170 y 220 % más rápido.'],
    megareload: [['area', 'haste'], 'Mega Reload', 'Cada ataque de área que golpea a varios suma un 0,1 % de cadencia y área hasta el final de la partida.', 'Tope: 15, 20, 25, 30 y 40 %.'],
  }],
  ['Evoluciones de armas', 'Hace falta el arma a nivel 5 y llevar el módulo, a cualquier nivel. Sustituye al arma y no tiene rangos.', {
    evo_cannon: [['cannon', 'haste'], 'Skarrh Barrage', 'Un abanico de cinco disparos que atraviesan.'], evo_laser: [['laser', 'damage'], 'Particle Lance', 'Un rayo constante que no se apaga.'], evo_missile: [['missile', 'crit'], 'Nova Swarm', 'Ocho misiles por salva.'], evo_option: [['option', 'speed'], 'Red Squadron', 'Cuatro escoltas que apuntan solas y atraviesan.'],
    evo_field: [['field', 'area'], 'Veil Tempest', 'Un campo enorme que además frena.'], evo_pearl: [['pearl', 'shield'], 'Pearl Crown', 'Dos anillos de perlas que giran en sentidos opuestos.'], evo_turret: [['turret', 'learn'], 'Hunter Protocol', 'Una segunda torreta apunta sola al enemigo más peligroso.'], evo_arc: [['arc', 'armour'], 'Veil Lightning', 'Salta entre catorce enemigos.'],
  }],
];
