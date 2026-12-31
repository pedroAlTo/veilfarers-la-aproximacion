# Canción para el menú de inicio

**Hecho (31-12, versión 0.71.0):** el autor mandó *Louder Than the Dark* para el inicio del juego y, además, *The Harmony in Dissonance* para los créditos finales. Las dos están puestas (`MENU` y `CREDITS` en `src/data/music.js`). Lo de abajo queda como estaba, por si quiere otra versión.

Prompt para un generador de música (pensado para Suno, modo *Custom*).

La idea: una canción que se entiende sin haber jugado, y que significa otra cosa cuando se ha acabado la historia. No destripa nada: solo usa cosas de los primeros capítulos (las 14:27, la discusión por la silla, la sopa, la voz que repite).

## 1. Style

```text
Cinematic space-western synth rock, slow burn into an anthem, 92 BPM, D minor, male and female duet, siblings, warm close voices, slightly rough, conversational, clean tremolo electric guitar, analog synth pads, sub bass pulse like a slow heartbeat, big live drums entering on the first chorus, cello counter-melody, old radio static and faint distant chatter in the intro, simple five-note motif played first by guitar and later by strings, lonely but hopeful, dry humor, vast empty space, lived-in old ship, wide cinematic mix, clear vocals, video game main menu theme, quiet ending that returns to the opening motif
```

## 2. Exclude

```text
EDM drop, dubstep, trap hi-hats, autotune, opera singing, trailer braams, chiptune, happy ukulele, rap
```

## 3. Lyrics

```text
[Intro: radio static, solo tremolo guitar motif]

[Verse 1: male voice, close, almost spoken]
Fourteen twenty-seven on every clock we pass
Coffee going cold behind the pilot's glass
You read me all the numbers, I pretend I heard
It's a long way home without another word

[Verse 2: female voice]
There's soup on the stove for whoever gets here late
One more name at the table, one more borrowed plate
One seat for the captain, and we both say "mine"
We've been arguing since the borderline

[Pre-Chorus: both, low, drums building]
And something in the dark
is learning how we talk

[Chorus: duet, full band, wide]
Is anybody waiting? Is there a light left on?
Keep the channel open till the quiet's gone
There's no way around it, there's only through
Say anything, say anything
I'll come to you

[Bridge: half time, almost a cappella, heartbeat bass]
If it calls my name in your voice
don't answer (don't answer)
If it calls my name in your voice
I'd still want to answer

[Final Chorus: strings take the motif, drums at full]
Is anybody waiting? Leave the light left on
We'll keep the channel open when the noise is gone
There's no way around it, there's only through
Say anything, say anything
I'll come to you

[Outro: only guitar motif, radio click, static fades]
Fourteen twenty-seven
(say anything)
```

## 4. Versión sin voz

La misma casilla de estilo, quitando `male and female duet, siblings, warm close voices, slightly rough, conversational` y `clear vocals`, con el interruptor *Instrumental* puesto. En la letra, solo las secciones:

```text
[Intro: radio static, solo tremolo guitar motif]
[Verse: guitar and pads, sparse]
[Build: heartbeat bass, cello]
[Chorus: full band, motif in strings]
[Break: almost silent, distant voices]
[Chorus: full band]
[Outro: only guitar motif, same chord as the intro]
```

## Si es para Claude Sonnet

Sonnet no genera audio, pero puede escribir otras letras:

```text
Write three different lyrics, in American English, for the main menu song of a 2D space survival game called VeilFarers: The Approach. Two siblings, Kai and Juno, fly an old red ship through a place called the Veil, where every clock is stopped at 14:27. They argue about everything, starting with who is the captain. They pick up people who have been lost for a century, and there is always soup for one more. Something enormous follows them. It has no words of its own: it only repeats, exactly, things that people have already said to it, and nobody knows if it is a threat, a plea or an echo.
Theme: silence, and who you keep the line open for. Tone: lonely but warm, dry humor said with a straight face, small objects (a cup, a chair, a plate) instead of big words. Never name the theme. No heroes, no stars, no destiny, no "journey". Male and female duet. For each one: two short verses, pre-chorus, chorus, a four-line bridge, outro, under 200 words, with section tags in square brackets. The chorus must be singable after hearing it once.
```

## Antes de meterla en el juego

- Que empiece y acabe en el mismo acorde, para poder repetirla sin que se note. El corte del bucle lo hace `scripts/sound.py`.
- Guardar el archivo en WAV si se puede, y también una versión sin voz: el menú se oye muchas veces.
- No subir al generador la música comprada (Joel Steudler) como referencia: su licencia no deja dársela a ninguna IA.
- Las canciones hechas con el plan gratuito de Suno son solo para uso no comercial, y pagar después no lo cambia. Para vender el juego hay que hacerla con la suscripción activa.
