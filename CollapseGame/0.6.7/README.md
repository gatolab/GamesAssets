# Collapse + Combat 0.6.7

## Probar
Servir esta carpeta mediante HTTP (por ejemplo, `python3 -m http.server 8001`)
y abrir `http://localhost:8001/` en el navegador. También se puede publicar en GitHub Pages.

## Combate
- Tableros independientes del mismo tamaño: el del jugador a la izquierda, el del enemigo a la derecha.
  Ambos usan las dimensiones y los pesos del enemigo seleccionado.
- Los grupos válidos contienen al menos `gameplay.min_group_size` bloques del mismo
  color conectados horizontal o verticalmente (no en diagonal).
- El jugador empieza. Cada combatiente tira un dado de seis caras al comenzar su
  tanda y obtiene de una a seis jugadas consecutivas, equiprobables. Un clic inválido
  no consume jugadas. La CPU elige aleatoriamente entre grupos válidos e ítems
  activables de su tablero, una vez por cada jugada disponible.
- Los cuatro elementos infligen daño progresivo en ambos combatientes:
  `cantidad × (common_block + common_block_increment × max(0, cantidad - min_group_size))`.
  Con mínimo 2 y ambos parámetros en 1, eliminar grupos de 2, 3, 4, 5 y 10
  bloques produce 2, 6, 12, 20 y 90 puntos de daño, respectivamente.
  Rojo (círculo), azul (cuadrado), amarillo (triángulo) y verde (equis).
- Los grupos de cualquier color generan una bomba desde `gameplay.specialItems.bombGroupSize`
  (6) y una orbe desde `gameplay.specialItems.orbGroupSize` (9). La orbe tiene prioridad.
  El símbolo de cada bloque anticipa el ítem que se creará en la celda pulsada, aun sin ayuda.
  Se conserva el efecto normal del grupo al generarse el ítem.
- Las bombas eliminan su celda y las adyacentes, encadenan otras bombas y hacen
  `gameplay.damage.bomb` por bomba detonada (35). Una bomba puede destruir una orbe
  sin activarla. Los corazones ya no se generan por grupos; se conserva su lógica histórica.
- Una orbe elimina todos los bloques normales de su color, sin incluir otras orbes.
  El daño se calcula como cantidad de bloques × `gameplay.damage.common_block` ×
  `gameplay.damage.orbMultiplier` (1.5). El efecto habitual de esos bloques se multiplica por ese mismo factor
  y se redondea al entero más cercano, tanto para el daño como para los recursos habilitados.
  El ítem consumido no suma daño por sí solo.
- Si un tablero se queda sin jugadas válidas, se regenera sin consumir un turno.
- Los grupos azules y amarillos acumulan puntos internos de escudo y energía,
  respectivamente, cuando sus flags están habilitados. Los puntos se limitan por
  `player.maxShield` y `player.maxEnergy` (límites compartidos por ambos combatientes).
  Los recursos internos todavía no absorben daño ni ejecutan ataques especiales;
  el escudo de prueba funciona por separado.
  `damage.special` se reserva para iteraciones futuras. Se eliminó el antiguo
  parámetro `damage.red`.

## Menú temporal de ítems (0.6.5)
Pulsá sobre el personaje del jugador o su globito con mochila durante su turno, cuando no se esté resolviendo
una jugada. Se abre un diálogo vertical con cinco opciones de prueba
de uso ilimitado, sin inventario ni sistema de obtención. Elegir un ítem cierra
el diálogo. La poción, la piedra y el escudo consumen el turno completo (incluida
una jugada extra pendiente del reloj); el reloj y la espada no lo consumen.
- **Poción**: cura según `gameplay.specialItems.potionHeal`, sin superar la vida máxima; inmediatamente juega el enemigo.
- **Reloj**: agrega una jugada a la tanda actual y al contador (una adicional
  por activación; no se acumula mientras el efecto extra siga pendiente).
- **Piedra**: reemplaza al azar una celda no ocupada por otra piedra del tablero
  enemigo. El bloque gris con grietas no forma grupos, no se activa y no lo
  destruyen las bombas ni las orbes. Cae junto con los demás bloques y permanece
  incluso si el tablero se regenera por falta de jugadas. Para evitar un tablero
  imposible, no se permite ocupar la última celda no pétrea y, si las piedras
  aíslan todos los grupos posibles, la regeneración garantiza una bomba activable.
  Al colocar la piedra, el enemigo inicia su turno.
- **Espada**: duplica el daño total del próximo ataque del jugador (grupo, bomba
  u orbe). No modifica los puntos internos de energía o escudo, no afecta curación,
  y no acumula multiplicadores al activarla repetidamente.
- **Escudo**: termina el turno (también si había una jugada extra pendiente)
  y reduce exactamente a la mitad el daño del próximo ataque enemigo, una sola vez.
  No utiliza los puntos internos de escudo.
El menú indica cuándo están activos el reloj y la espada. Los efectos pendientes
y las piedras se eliminan al reiniciar o cambiar de enemigo.

## Configuración
- `game.json`: versión y datos de jugador en `player`; parámetros de juego en
  `gameplay.min_group_size`, `gameplay.damage`, `gameplay.pointsPerBlock` y `gameplay.specialItems`.
- `gameplay.damage.common_block`: daño base no negativo por bloque de un grupo
  del tamaño mínimo; también es el daño base por bloque al activar una orbe.
- `gameplay.damage.common_block_increment`: incremento no negativo del daño por
  bloque por cada bloque adicional al mínimo válido. El valor 1 activa la curva
  progresiva indicada arriba, 0 restaura el cálculo lineal anterior y 0.5 la
  suaviza. No afecta las bombas ni las orbes.
- `gameplay.min_group_size`: cantidad mínima de bloques por grupo (entero positivo;
  3 por defecto si se omite). Se aplica a ambos tableros, a la CPU, a la ayuda
  visual y a la regeneración de tableros sin jugadas. Por ejemplo, 2 permite
  parejas y 4 requiere cuatro bloques conectados. No puede superar el número
  de celdas de ningún tablero del catálogo (actualmente, 25). Bombas y orbes
  se activan individualmente.
- `visual.characterOutline`: `thickness` (0–5 píxeles CSS; 0 desactiva el contorno),
  `color` (#RRGGBB) y `opacity` (0–1). Valores iniciales: 2, #000000 y 0.8.
  Ambos personajes se muestran siempre, y las animaciones se dirigen a ellos.
- `versions.json`: historial de versiones con un array `versions`, cada entrada con
  `version` y un array de textos `changes`. La interfaz ordena las versiones de más
  reciente a más antigua.
- `assets/enemies/index.json`: catálogo de rivales.
- Cada JSON de enemigo conserva `name`, `image`, `maxHealth` y agrupa
  `rows`, `columns`, `colorWeights`, `shieldEnabled` y `specialEnabled` en `board`.
  Cero excluye el color correspondiente. Los pesos, dimensiones y flags se aplican
  a ambos tableros del encuentro.
- `shieldEnabled` habilita la acumulación de escudo; `specialEnabled` habilita la acumulación de energía.
- Los campos obsoletos `attackMoves` y `damage` del enemigo fueron eliminados.

## Interfaz (0.6.7)
- El contenedor tiene un ancho exterior máximo de 464 px y proporción vertical
  9:16 (aprox. 825 px de alto a su ancho máximo), incluyendo el padding.
  En pantallas más estrechas conserva la proporción y se adapta al ancho.
- La composición comienza directamente con el fondo, tras el padding del contenedor,
  con 8 px hasta las barras. La imagen ocupa todo el ancho y conserva su
  proporción natural. Cada enemigo define `background.image` (ruta relativa a
  la raíz del juego), `background.blur` (desenfoque de la imagen en píxeles CSS)
  y `background.offsetYPercentFromBottom` (porcentaje del alto
  del fondo desde su borde inferior). Los escenarios y offsets configurados se conservan.
  El desenfoque afecta solo a la imagen del escenario; los personajes y el resto
  de la interfaz permanecen nítidos. Admite decimales, con mínimo y valor por
  defecto 0 (sin desenfoque). Valores orientativos: 0.5 apenas perceptible,
  1 muy sutil, 2.5 suave, 5 moderado, 7.5 pronunciado y 10 intenso.
  10 es el máximo recomendado para probar, no un límite impuesto por el juego.
  Se mantienen los valores de blur de cada escenario de 0.5.12.
  `background.playerHeightPercent` y `background.enemyHeightPercent` determinan
  la altura independiente de cada sprite como porcentaje del alto total de la
  imagen del escenario (por ejemplo, 50 significa la mitad). Se conserva la
  proporción original de ancho y alto, y la posición del suelo.
  Los valores deben ser mayores que 0 y como máximo 100; si una figura excede los
  límites del fondo, se recorta visualmente en sus bordes. Para que una figura
  quepa por completo en altura, su porcentaje más el offset no debe superar 100.
  Se conservan los tamaños y posiciones configurados en 0.5.12. Los nombres se muestran en formato título
  en negrita sobre las barras, sin cambiar el tamaño de los nombres. Las barras tienen
  18 px de alto (antes 16 px), con las cantidades centradas dentro de ellas (10 px).
  Una franja inferior de 3 px oscurece únicamente el relleno de color de cada barra.
  VS se alinea con el borde inferior. Hay 18 px hasta los tableros, dejando 8 px
  libres por encima de la flecha de 10 px.
- Los dos tableros están uno al lado del otro. El activo ocupa el 78% del ancho
  disponible (sin contar el espacio entre ellos), con un marco gris y una
  flecha hacia su personaje; el otro queda reducido y atenuado. La transición
  dura 350 ms y no desplaza los retratos, las barras ni los controles.
  Se mantienen el bloqueo de jugadas durante la transición y el soporte de
  movimiento reducido.
- Una tirada automática abre un diálogo modal centrado sobre la pantalla, con
  el nombre del turno, un dado animado (560 ms) y el resultado visible (600 ms).
  El diálogo se cierra solo y no admite interacción con el tablero ni los
  controles mientras aparece. Con movimiento reducido se muestra directamente
  el resultado. En cada tanda, debajo del tablero pequeño inactivo se muestra
  un recuadro con «Turno» y el número actual del total; los círculos llenos son
  jugadas disponibles y los vacíos son jugadas ya utilizadas. El recuadro cambia
  de lado al alternar los tableros y no altera su tamaño ni sus flechas.
- Se oculta el botón original de tres puntos sobre el escenario mediante el
  atributo `hidden`, conservando su código y su acceso al menú. En su lugar,
  el engranaje de abajo a la derecha (área táctil de 36 px) abre el mismo menú
  Pausa, alineado con la versión en gris de 10 px, centrada horizontalmente
  y tomada de `game.json`. En pantallas compactas se reducen ligeramente
  los espacios verticales y el alto del botón para mantenerlo accesible.
  El menú contiene Restaurar (confirmación de pérdida de progreso), Elegir enemigo
  (selección directa), Ayuda (el menú se cierra al cambiarla) e Historial
  (diálogo desplazable a pantalla completa). Los diálogos suspenden las
  animaciones y los turnos e impiden jugar. Cerrar el menú reanuda el combate.
- Durante el turno interactivo del jugador aparecen dos globitos de historieta
  con una pequeña punta hacia cada personaje: mochila (ítems) y mira (zonas
  de ataque). Tanto el personaje como el globo abren su diálogo. El de zonas
  de ataque es provisional, no modifica el combate ni permite seleccionar
  zonas todavía. Los globitos flotan suavemente, sin animación si está
  activada la preferencia de movimiento reducido, y se ocultan durante los
  turnos del enemigo, la resolución de jugadas y los diálogos. Ambos sprites
  mantienen su opacidad completa aun cuando sus botones están deshabilitados.
- El interruptor de ayuda activa/desactiva los contornos de todos los grupos
  elementales válidos en ambos tableros, independientemente del turno. Cada
  grupo tiene un trazado exterior independiente del color de su elemento y
  un relleno translúcido más visible del mismo tono (opacidad del 40 %, antes
  24 %), sin bordes interiores. Los ítems no forman grupos.
  En el tablero activo, los bloques sin jugada válida se oscurecen; los ítems
  activables conservan su brillo. Al apagar la ayuda se elimina ese oscurecimiento.
  Los contornos se
  actualizan al cambiar los bloques; durante la caída se ocultan brevemente
  solo en el tablero que está resolviendo la jugada. El reinicio apaga la ayuda.
- Los iconos que viajan al objetivo, la vibración y los cambios de vida se
  conservan. Los números flotantes (1,5 s) salen hacia el lado exterior de
  cada personaje, aproximadamente a la altura del hombro, sin tapar la barra.
- Después del impacto de cada jugada del jugador hay una pausa de 550 ms antes
  de habilitar la siguiente jugada o cambiar de tamaños si la tanda terminó.
  Una vez expandido el tablero enemigo y completada su tirada, la CPU espera
  aleatoriamente 350–650 ms antes de resaltar cada jugada (330 ms) y ejecutarla.
  Las esperas respetan pausa y reinicio, y no permiten jugar fuera de turno.
- Las demás mecánicas y configuraciones de combate se conservan.

## Acabado de bloques e ítems (0.6.3)
- Los cuatro símbolos geométricos son formas sólidas hundidas, con el color del bloque oscurecido un 25 %, sombra interna un 50 % más oscura y un reflejo inferior un 18 % más claro. Los desplazamientos verticales de ambos rebordes se duplicaron (de 0,24 a 0,48 y de 0,65 a 1,30 unidades SVG). Los bloques incorporan un brillo superior.
- Los grupos que generan una bomba se identifican con un símbolo radiactivo tallado; los grupos que generan una orbe, con un átomo tallado. Ambos indicadores usan tonos derivados del color del bloque.
- La bomba generada usa una ilustración sombreada con mecha. Las orbes generadas usan una ilustración de átomo con volumen y el color de los bloques que eliminan.
- Los cinco recursos SVG se encuentran en `assets/items/`. Las ilustraciones y la lógica de creación y activación de ítems se conservan.

- Los proyectiles elementales son círculos de color, sin símbolos interiores. Se conservan las animaciones y los efectos de combate.
