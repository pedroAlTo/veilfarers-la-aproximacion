// Lo que se decide en la página. `node scripts/style-page.mjs` lo junta con los colores de src/data/style.js en data.js.
export const PILLARS = [
  ['identity', 'Qué es', 'Ópera espacial antigua y elegante: noche profunda, oro viejo y una sola luz de color en cada escena. En la web y los libros es ilustración; en el juego, pixel art 2D muy detallado.'],
  ['place', 'Cada región, un mundo', 'Cada región tiene un material, un color de materia y un color de luz. Nada parece prestado de otra.'],
  ['read', 'Primero se lee, luego se admira', 'Lo que se usa va por delante de lo que ambienta: la nave antes que el muro, el dato antes que el marco, el texto antes que el adorno.'],
  ['light', 'La luz significa algo', 'Lo que brilla importa: un arma, un peligro, un punto débil o una recompensa. Los muros grandes no brillan.'],
  ['source', 'Los dibujos son del autor', 'Solo se usa arte del autor, a su resolución o menos. Se puede teñir, iluminar, animar y acompañar de efectos; no se inventan piezas ni se amplían.'],
];
const q = (id, title, text, ...options) => ({ id, title, text, options: options.map(([id, name, text]) => ({ id, name, text })) });
export const QUESTIONS = [
  q('canon', '¿Qué arte manda?', 'Conviven dos generaciones de dibujos. La elegida es la vara de medir de todo lo nuevo.', ['new', 'Las láminas nuevas', 'Entornos (12 regiones), bestiario y jefes por piezas: contorno negro, mucho detalle, dos colores fuertes.'], ['old', 'Las primeras láminas', 'Más grises y suaves, con menos contraste.'], ['mix', 'Las dos por igual', 'Se acepta la diferencia de estilo.']),
  q('old', '¿Qué hacemos con las piezas antiguas?', 'Hoy están teñidas con los colores de cada región.', ['fade', 'Teñidas, y retirarlas poco a poco', 'Se quedan hasta que haya una pieza nueva que ocupe su sitio.'], ['keep', 'Teñidas para siempre', 'No hace falta más arte.'], ['drop', 'Quitarlas ya', 'Más unidad, pero menos variedad de enemigos y decorado.']),
  q('guests', '¿Quién vive en cada región?', 'Cada una tiene tres enemigos propios. El resto son visitantes.', ['dyed', 'Propios y visitantes teñidos', 'Como está ahora: variedad con los colores del sitio.'], ['own', 'Solo los propios', 'Unidad total, pero solo tres enemigos por región hasta que haya más dibujos.'], ['more', 'Cinco propios por región', 'Teñidos mientras tanto. Harían falta unos dos dibujos más por región.']),
  q('danger', '¿De qué color es el peligro?', 'Hoy los disparos enemigos son naranjas o rosas, según quién dispare.', ['two', 'Siempre naranja y rosa', 'Se aprende una vez y vale en todas partes. En las regiones cálidas, con más borde oscuro.'], ['one', 'Un solo color', 'Rosa en todas. Lo más claro de leer, menos variado.'], ['place', 'El de cada región', 'Más bonito, pero se confunde con el escenario.']),
  q('bosses', '¿Y los jefes?', 'Son lo más grande y lo más dibujado.', ['free', 'Conservan sus colores', 'Tienen que romper la escena: se les reconoce por su propio color.'], ['dye', 'Teñidos como los demás', 'Más unidad, menos carácter.']),
];
// Lo que Survivors toma de veilfarers.com y del creador de personajes, que son la referencia.
export const BRAND = [
  q('lore', '¿Aparece el mundo de los libros?', 'Nueve especies, las Casas y sus escudos ya tienen diseño y colores.', ['same', 'Sí, con sus mismos diseños', 'Una Rift Spinner es de cristal violeta y la Casa Solari, granate y oro, también en el juego.'], ['hint', 'Solo guiños', 'Nombres y emblemas sueltos.'], ['none', 'No', 'Survivors tiene su propio mundo.']),
];
export const COLORS = [['night', 'Medianoche', '#06101a', 'Fondos y paneles'], ['gold', 'Oro viejo', '#e1bd6d', 'Líneas, botón principal, lo elegido'], ['pale', 'Oro pálido', '#f4ddb0', 'Títulos'], ['ivory', 'Marfil', '#f5f2e9', 'Texto'], ['blue', 'Azul pálido', '#a8d9f0', 'Etiquetas y energía']];
export const WORDS = { threshold: 'Metal claro, luz cian', belt: 'Roca parda, luz de mina', eater: 'Carne y hueso, luz ámbar', storm: 'Piedra gótica, cristal violeta', graveyard: 'Óxido rojo, luz naranja', hollow: 'Hielo, luz cian', forge: 'Bronce y magma', maw: 'Carne enferma, fondo verde', vault: 'Neón, silencio', hour: 'Mármol parado en el tiempo', cradle: 'Quitina, fondo violeta', garden: 'Musgo y flores, luz rosa', hive: 'Quitina y miel', reef: 'Turquesa y coral, luz naranja', temple: 'Mármol y oro', datavault: 'Azul profundo, luz verde' };
