// Who made the game, for the credits. Names are not translated.
// The author's name goes in everything but the music, where each theme goes with whoever wrote it (as the author asked, 1-1-2027). It is written as in the books.
export const AUTHOR = 'Pedro Almagro Torrecillas';
export const MUSIC = [
  [AUTHOR, ['Louder Than the Dark (Instrumental)', 'Louder Than the Dark', 'The Harmony in Dissonance']],
  ['Joel Steudler', ['Adventurama', 'Alien Abduction', 'Alien Ice', 'Android Army', 'Assault and Battery', 'Awakening', 'Brawler', 'Critical Conditions', 'Cybernetic Organism', 'Darkest Dawn', 'Flight Risk', 'Gridwalker', 'Guerrilla Warfare', 'High Seas Mutiny', 'Meteor Storm', 'Monster Slayer', 'Red Alert', 'Robot Invasion', 'Scourge', 'Thunderhead', 'Unimatrix Zero']],
];
// Each theme with the name of its file, for the section where they are listened to again (screens/songs.js).
export const TRACKS = MUSIC.flatMap(([who, names]) => names.map(name => ({ id: name.toLowerCase().replace(/^the /, '').replace(/[()]/g, '').replace(/ /g, '-'), name, who })));
// Recordings and letters of others that the game uses: a line in small letters, at the end.
export const SOURCES = ['Kenney', '344 Audio', 'dragon-studio', 'floraphonic', 'freesound_community', 'lumora_studios', 'pwlpl', 'ribhavagrawal', 'soundreality', 'universfield', 'yodguard', 'Cinzel', 'Michroma', 'Smooch Sans'];
