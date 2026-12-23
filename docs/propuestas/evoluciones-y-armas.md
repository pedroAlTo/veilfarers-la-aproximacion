# Veilfarers Survivors: propuesta de evoluciones y armas

Para revisar. También está, con las ideas nuevas, en el kit: `docs/evoluciones/index.html`. Nada de esta propuesta está en el juego: solo entrará lo que tú elijas.

**Cómo responder:** por código, con lo que quieras cambiar. Al final hay una plantilla para copiar.
Los nombres van en inglés, como el juego. Los números son un punto de partida y se ajustan probando.

## 1. Lo que ya está decidido

- **Turret Fire** y **Cluster Launchers** (Missiles + Wingmen), como me los has descrito.
- Tus seis evoluciones: Mega Magnet, Energy Reflector, Black Matter, Advanced Life Support, Dynamic Shields y Mega Reload.
- Una evolución pide sus dos piezas al nivel máximo, las conserva y añade cinco rangos propios.
- En una partida caben 4 armas y 6 módulos. Todas las combinaciones de abajo caben.

## 2. Falta la evolución básica de Turret Fire

Las otras siete armas tienen una: el arma al máximo más un módulo. Elige una para la torreta.

| Código | Con | Nombre | Qué hace |
|---|---|---|---|
| **T1** (mi preferida) | Learning | **Hunter Protocol** | Hay una segunda torreta que apunta sola al enemigo más peligroso. |
| **T2** | Fire Rate | **Vulcan Storm** | Acelera mientras no te golpeen, hasta el doble de cadencia. |
| **T3** | Magnet | **Ring of Fire** | Cuatro torretas dan vueltas a la nave y disparan hacia fuera. |

## 3. Evoluciones nuevas

### Dos armas

| Código | Se combinan | Nombre | Qué hace | En cada rango |
|---|---|---|---|---|
| **A1** | Turret Fire + Pulse Cannon | **Twin Batteries** | Cada cierto número de balas de la torreta, el cañón suelta una andanada hacia donde ella apunta. | Balas necesarias: de 40 a 20. Disparos por andanada: de 3 a 7. Daño. |
| **A2** | Turret Fire + Wingmen | **Crossfire** | Las escoltas apuntan a donde apunta la torreta. El enemigo que recibe balas de los dos a la vez sufre más daño. | Daño extra: de +40 % a +100 %. Cadencia de las escoltas. |
| **A3** | Laser + Ion Arc | **Tesla Lance** | Cada enemigo que atraviesa el láser suelta un relámpago a los de alrededor. | Saltos: de 1 a 5. Daño. Alcance. |
| **A4** | Laser + Pearl | **Prism Array** | El láser rebota en las perlas y de cada una sale otro rayo hacia el enemigo más cercano. | Rayos: de 2 a 6. Daño. |
| **A5** | Veil Field + Pearl | **Event Horizon** | Las perlas giran por el borde del campo y arrastran hacia dentro a los enemigos pequeños. | Fuerza. Daño. Área. |
| **A6** | Missiles + Ion Arc | **EMP Warheads** | Las explosiones apagan a los enemigos: ni se mueven ni disparan. A los jefes solo los frenan. | Duración: de 0,4 a 1,2 s. Área. |
| **A7** | Veil Field + Ion Arc | **Static Storm** | El campo se carga con cada enemigo que toca. Lleno, descarga un rayo sobre todos los que se ven. | Carga necesaria: de 60 a 25 golpes. Daño. |
| **A8** | Pulse Cannon + Pearl | **Pearl Artillery** | El cañón lanza las perlas: atraviesan todo lo que encuentran y vuelven a su órbita. | Perlas a la vez: de 1 a 4. Distancia. Daño. |

### Un arma y un módulo

| Código | Se combinan | Nombre | Qué hace | En cada rango |
|---|---|---|---|---|
| **B1** | Missiles + Luck | **Golden Salvo** | Algunos misiles salen dorados: hacen cinco veces más daño y su víctima suelta más cristales. | Probabilidad: 4, 6, 8, 10 y 12 %. |
| **B2** | Pearl + Magnet | **Gravity Pearls** | Las perlas ya no borran las balas enemigas: las atrapan y las devuelven. | Balas por perla: de 1 a 3. Daño. |
| **B3** | Wingmen + Hull | **Repair Drones** | Si llevas unos segundos sin recibir daño, las escoltas te reparan el casco. | Espera: de 6 a 3 s. Reparación: de 0,2 a 0,6 % por segundo. |
| **B4** | Laser + Hope | **Last Light** | Al usar el poder de la nave, el láser barre toda la pantalla. | Daño. Duración. Hope que devuelve: de 0 a 20 %. |

### Dos módulos

| Código | Se combinan | Nombre | Qué hace | En cada rango |
|---|---|---|---|---|
| **C1** | Engines + Critical | **Slipstream** | Rozar una bala o un enemigo sin chocar te da críticos seguros durante un momento. | Duración: 0,6, 0,9, 1,2, 1,6 y 2 s. |
| **C2** | Shields + Hope | **Phoenix Shield** | Cuando se rompe una carga del escudo, sale una onda de fuego. | Daño. Área. Hope ganada. |
| **C3** | Hull + Luck | **Second Chance** | Un golpe mortal puede dejarte con 1 de casco. Como mucho una vez por minuto. | Probabilidad: 20, 30, 40, 50 y 60 %. |
| **C4** | Armor + Engines | **Battering Ram** | A toda velocidad embistes a los enemigos pequeños sin sufrir daño. | Daño. Tamaño de los que puedes embestir. |
| **C5** | Luck + Learning | **Precursor Archive** | A veces se ofrece una mejora más al subir de nivel. | Probabilidad: 10, 20, 30, 40 y 50 %. |
| **C6** | Magnet + Area | **Gravity Well** | Los cristales que no recoges atraen a los enemigos y los juntan. | Fuerza. Alcance. |

## 4. Evoluciones de evoluciones

Propongo que pidan **las dos evoluciones al rango máximo**. Las evoluciones de arma, como Skarrh Barrage, no tienen rangos: basta con tenerlas. «Ocupa» cuenta los huecos de la nave que gasta todo lo necesario.

### Dos evoluciones de módulos

| Código | Se combinan | Nombre | Qué hace | En cada rango | Ocupa |
|---|---|---|---|---|---|
| **S1** | Black Matter + Mega Reload | **Collapsing Star** | Las explosiones oscuras crecen con cada golpe. Al acabar se hunden, arrastran a todos al centro y estallan. | Crecimiento máximo. Daño del estallido. | 4 módulos |
| **S2** | Black Matter + Energy Reflector | **Dark Mirror** | Cada golpe que recibes abre una explosión oscura en quien te lo dio y en los que alcanza el reflejo. | Explosiones: de 1 a 5. Daño. | 4 módulos |
| **S3** | Mega Magnet + Black Matter | **Dark Harvest** | Los enemigos que mueren por energía oscura dejan cristales que la vuelven a abrir cuando los recoges. | Probabilidad: de 5 a 25 %. Daño. | 4 módulos |
| **S4** | Mega Magnet + Advanced Life Support | **Living Reactor** | Cada cierto número de cristales se repara un trozo de casco y sale un pulso que llena la pantalla. | Cristales: de 100 a 40. Casco: de 2 a 4 %. | 4 módulos |
| **S5** | Energy Reflector + Dynamic Shields | **Mirror Drive** | A toda velocidad, la nave devuelve las balas que le pasan cerca. | Distancia. Balas por segundo. Daño. | 4 módulos |
| **S6** | Dynamic Shields + Mega Reload | **Perpetual Engine** | La distancia que recorres sin parar también acelera las armas. Si te paras, se pierde. | Tope: +30, +40, +50, +65 y +80 %. | 4 módulos |
| **S7** | Advanced Life Support + Energy Reflector | **Symbiotic Hull** | Parte del daño que absorbe el reflector se convierte en casco. | Parte: 10, 15, 20, 27 y 35 %. | 4 módulos |

### Con una evolución de armas

| Código | Se combinan | Nombre | Qué hace | En cada rango | Ocupa |
|---|---|---|---|---|---|
| **S8** | Cluster Launchers + Black Matter | **Void Cluster** | Los últimos micro-misiles de cada racimo dejan una explosión oscura. | Cuántos la dejan: del 10 al 50 %. Daño. | 2 armas, 2 módulos |
| **S9** | Cluster Launchers + Mega Reload | **Endless Salvo** | La última ramificación puede lanzar un misil entero que vuelve a empezar. | Probabilidad: 10, 15, 20, 27 y 35 %. | 2 armas, 2 módulos |
| **S10** | Skarrh Barrage + Mega Reload | **Skarrh Storm** | El abanico se abre hasta dar la vuelta entera a la nave. | Disparos: 8, 11, 14, 17 y 20. | 1 arma, 2 módulos |
| **S11** | Particle Lance + Black Matter | **Black Sun Lance** | El rayo deja una cicatriz oscura en el aire que sigue explotando. | Duración: de 1 a 3 s. Daño. | 1 arma, 2 módulos |
| **S12** | Veil Lightning + Energy Reflector | **Storm Skin** | Cada golpe que recibes descarga el relámpago sobre toda la pantalla. | Daño. Tiempo entre descargas: de 3 a 1 s. | 1 arma, 2 módulos |
| **S13** | Pearl Crown + Dynamic Shields | **Crown of the Veil** | Las perlas que paran balas recargan el escudo. Con el escudo lleno, la corona se ensancha. | Recarga por bala. Anchura. | 1 arma, 2 módulos |
| **S14** | Red Squadron + Dynamic Shields | **Ghost Squadron** | Cada escolta deja un fantasma que repite tu recorrido y dispara. | Fantasmas: de 1 a 4. Daño: del 40 al 80 %. | 1 arma, 2 módulos |
| **S15** | Veil Tempest + Mega Magnet | **Veil Maelstrom** | El campo arrastra cristales y enemigos. Cada cristal que entra lo ensancha un momento. | Fuerza. Anchura máxima. | 1 arma, 3 módulos |

### Tercer nivel

Una evolución de evoluciones con otra evolución. Gastan los seis huecos de módulo y entre las dos usan los doce módulos: una es de ataque y la otra, de aguante. Solo se verían en partidas muy largas.

| Código | Se combinan | Nombre | Qué hace | En cada rango | Ocupa |
|---|---|---|---|---|---|
| **U1** | Collapsing Star + Energy Reflector | **Devourer Protocol** | **Ataque.** Cada baja alimenta a la nave. Llena, se vuelve devoradora unos segundos: muerde lo que toca, atraviesa a los pequeños y se cura. | Duración: de 6 a 14 s. Bajas necesarias: de 400 a 200. | 6 módulos |
| **U2** | Living Reactor + Dynamic Shields | **Eternal Voyage** | **Aguante.** Mientras no pares, cada cristal adelanta la recarga del escudo, y con el escudo lleno repara casco. | Adelanto por cristal. Casco por cristal. | 6 módulos |

## 5. Armas nuevas

### Cómo se desbloquean

| | Armas | Cuándo |
|---|---|---|
| **Tier 2** | 5 | Pasas de 3 pantallas en una partida: al entrar en la 4.ª |
| **Tier 3** | 10 | Pasas de 6: al entrar en la 7.ª |
| **Tier 4** | 5 (no me diste número) | Pasas de 10: al entrar en la 11.ª |

Propongo que cuenten solo las pantallas de esa partida, sin las salas secretas, y que el desbloqueo sea para siempre. Salen ya en la misma partida en la que las consigues.

### Tier 2

| Código | Nombre | Qué hace | Al subir de nivel | Evoluciona con | Evolución |
|---|---|---|---|---|---|
| **W1** | **Plasma Thrower** | Un cono corto de fuego hacia delante. Lo que toca sigue ardiendo un rato. | Alcance, daño y duración del fuego. | Area | **Solar Breath**: también dispara hacia atrás y deja llamas en el aire. |
| **W2** | **Rail Driver** | Un disparo lento y enorme que lo atraviesa todo, también las paredes que se rompen. | Daño, recarga y grosor. | Critical | **Planet Cracker**: cada crítico repite el disparo. |
| **W3** | **Proximity Mines** | Va dejando minas detrás de la nave. | Número de minas, daño y explosión. | Luck | **Minefield**: cada mina que explota siembra otras tres. |
| **W4** | **Rift Disc** | Un disco que sale, vuelve y golpea dos veces. | Discos, daño y distancia. | Engines | **Rift Saws**: los discos no vuelven: rebotan por toda la pantalla. |
| **W5** | **Flak Cannon** | Un proyectil que estalla a media distancia en fragmentos. | Fragmentos, daño y recarga. | Fire Rate | **Flak Curtain**: cada fragmento vuelve a estallar. |

### Tier 3

| Código | Nombre | Qué hace | Al subir de nivel | Evoluciona con | Evolución |
|---|---|---|---|---|---|
| **W6** | **Gravity Bomb** | Junta a los enemigos en un punto y luego implosiona. | Fuerza, área y daño. | Magnet | **Black Well**: implosiona dos veces y atrae los cristales. |
| **W7** | **Nanite Swarm** | Una nube de drones que se pega a un enemigo y, cuando muere, pasa al siguiente. | Drones, daño y velocidad. | Learning | **Grey Tide**: la nube se multiplica con cada baja. |
| **W8** | **Cryo Ray** | Un rayo que frena hasta congelar. El congelado recibe el doble de daño. | Tiempo para congelar, duración y alcance. | Shields | **Absolute Zero**: los congelados revientan en esquirlas. |
| **W9** | **Corrosive Spit** | Escupe ácido que se queda flotando en charcos. | Charcos, duración y daño. | Hull | **Living Acid**: cada baja dentro de un charco lo hace crecer. |
| **W10** | **Grav Harpoon** | Engancha al enemigo más grande y lo arrastra contra los demás. | Daño, duración y alcance. | Armor | **Wrecking Ball**: engancha a tres y los hace girar a tu alrededor. |
| **W11** | **Orbital Strike** | Marca el grupo más numeroso y le cae una columna de luz. | Columnas, anchura y daño. | Hope | **Judgment**: la columna recorre la pantalla de lado a lado. |
| **W12** | **Phase Blades** | Tajos rápidos alrededor de la nave cuando algo se acerca. | Tajos, daño y alcance. | Critical | **Thousand Cuts**: los tajos aparecen sobre cualquier enemigo que se vea. |
| **W13** | **Ricochet Rounds** | Balas que rebotan en paredes y enemigos. | Rebotes, balas y daño. | Luck | **Chaos Rounds**: ganan daño con cada rebote. |
| **W14** | **Sonic Pulse** | Una onda que empuja a los enemigos y borra las balas. | Alcance, empuje y recarga. | Area | **Resonance**: dos ondas seguidas; la segunda aturde. |
| **W15** | **Splitter Beam** | Un rayo que al tocar al primer enemigo se divide en tres. | Ramas, daño y alcance. | Base Damage | **Shattered Light**: cada rama se divide otra vez, hasta nueve. |

### Tier 4

| Código | Nombre | Qué hace | Al subir de nivel | Evoluciona con | Evolución |
|---|---|---|---|---|---|
| **W16** | **Singularity Cannon** | Un agujero negro que avanza despacio y se traga lo que encuentra. | Tamaño, duración y daño. | Magnet | **Twin Singularity**: dos agujeros que giran uno alrededor del otro. |
| **W17** | **Precursor Pylon** | Planta un obelisco que dispara en todas direcciones. | Duración, disparos y daño. | Learning | **Pylon Network**: tres obeliscos unidos por rayos. |
| **W18** | **Veil Tear** | Abre una grieta de lado a lado: quien la cruza recibe daño. | Duración, grosor y daño. | Engines | **Broken Sky**: tres grietas a la vez. |
| **W19** | **Time Lance** | Detiene una franja de la pantalla. El daño que reciben los parados llega entero al final. | Duración, anchura y multiplicador. | Fire Rate | **Stolen Hour**: detiene la pantalla entera. |
| **W20** | **Dying Star** | Una onda de luz que llena la pantalla. Cuanto menos casco tienes, más daño hace. | Daño y recarga. | Hull | **Last Star**: además te repara un poco de casco por cada baja. |

### Icono propuesto para cada una

Son de tu Arsenal. El número es el de `art/iconos/arsenal.json`, y se ven todos al final de `docs/evoluciones/index.html`. Cámbialos por número si prefieres otro.

| Arma | Icono |
|---|---|
| **W1** | 180 · Antorcha de plasma |
| **W2** | 051 · Cañón de riel |
| **W3** | 062 · Mina de proximidad |
| **W4** | 069 · Disco de cuchillas |
| **W5** | 053 · Cañón de fragmentación |
| **W6** | 198 · Ancla gravitatoria |
| **W7** | 121 · Células simbióticas |
| **W8** | 058 · Cañón criogénico |
| **W9** | 054 · Proyector de ácido |
| **W10** | 056 · Arpón de arrastre |
| **W11** | 132 · Salva de meteoros |
| **W12** | 055 · Guadaña de plasma |
| **W13** | 141 · Espina de metralla |
| **W14** | 143 · Onda magnética |
| **W15** | 059 · Prisma divisor |
| **W16** | 179 · Impulsor de vacío |
| **W17** | 200 · Esquirla de obelisco |
| **W18** | 136 · Desgarro del Velo |
| **W19** | 196 · Estabilizador temporal |
| **W20** | 145 · Fulgor de eclipse |

## 6. Decisiones que necesito

**D1. Con 28 armas, ¿cómo evitamos que no salga nunca la que buscas?** Solo llevas 4, y cuantas más haya, más difícil es completar una evolución.
- **a) (recomendada)** Antes de salir eliges en el hangar qué 10 armas pueden aparecer.
- b) Aparecen todas, con la misma probabilidad total que ahora.

**D2. El Devorador y los 10 minutos por pantalla.** Una pantalla se pasa en unos 2 minutos y cada una da 10 más, así que quien avanza no lo verá nunca: en la pantalla 10 aún faltarían casi dos horas. Para encontrarlo habría que quedarse parado esperando.
- **a) (recomendada)** Se mantienen los 10 minutos y se añade un objeto en las salas secretas que lo llama en el acto. Tú decides cuándo pelear.
- b) Se dan menos minutos por pantalla.
- c) Se queda así: solo llega a quien se entretiene.

**D3. Las evoluciones de evoluciones, ¿piden rango 5 en las dos?**
- **a) (recomendada)** Sí. Son la meta de una partida larga.
- b) Basta con rango 3. Se verán más a menudo.

## 7. Plantilla para responder

```
T: T1
A: A1 sí / A3 sí, pero ... / A5 no
B:
C:
S:
U:
W: W1 sí / W7 cambiar por ...
D1: a
D2: a
D3: a
Otras ideas:
```

