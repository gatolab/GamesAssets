# Collapse + Combat 0.5.12

## Probar
Servir esta carpeta mediante HTTP (por ejemplo, `python3 -m http.server 8001`)
y abrir `http://localhost:8001/` en el navegador. También se puede publicar en GitHub Pages.

## Combate
- Tableros independientes del mismo tamaño: el del jugador a la izquierda, el del enemigo a la derecha.
  Ambos usan las dimensiones y los pesos del enemigo seleccionado.
- Los grupos válidos contienen al menos `gameplay.min_group_size` bloques del mismo
  color conectados horizontal o verticalmente (no en diagonal).
- Un movimiento válido por turno. El jugador empieza; la CPU elige
  aleatoriamente entre grupos válidos e ítems activables en su propio tablero.
- Los cuatro elementos infligen 1 punto de daño por bloque del grupo eliminado.
  Fuego (rojo), hielo (celeste), electricidad (amarillo) y naturaleza (verde).
- Las bombas eliminan su celda y las adyacentes, encadenan otras bombas y hacen
  `gameplay.damage.bomb` por bomba detonada. Los corazones recuperan
  `gameplay.specialItems.potionHeal` de vida, sin superar el máximo.
  Los corazones alcanzados por una explosión no curan.
- Si un tablero se queda sin jugadas válidas, se regenera sin consumir un turno.
- Los grupos azules y amarillos acumulan puntos internos de escudo y energía,
  respectivamente, cuando sus flags están habilitados. Los puntos se limitan por
  `player.maxShield` y `player.maxEnergy` (límites compartidos por ambos combatientes).
  Todavía no existe absorción de daño ni ejecución de ataques especiales.
  `damage.red` y `damage.special` se reservan para iteraciones futuras.

## Configuración
- `game.json`: versión y datos de jugador en `player`; parámetros de juego en
  `gameplay.min_group_size`, `gameplay.damage`, `gameplay.pointsPerBlock` y `gameplay.specialItems`.
- `gameplay.min_group_size`: cantidad mínima de bloques por grupo (entero positivo;
  3 por defecto si se omite). Se aplica a ambos tableros, a la CPU, a la ayuda
  visual y a la regeneración de tableros sin jugadas. Por ejemplo, 2 permite
  parejas y 4 requiere cuatro bloques conectados. No puede superar el número
  de celdas de ningún tablero del catálogo (actualmente, 25). Bombas y corazones
  ya existentes se activan individualmente y sus reglas de creación no cambian.
  `showCharacters` muestra los retratos durante el combate (true por defecto).
- `assets/enemies/index.json`: catálogo de rivales.
- Cada JSON de enemigo conserva `name`, `image`, `maxHealth` y agrupa
  `rows`, `columns`, `colorWeights`, `shieldEnabled` y `specialEnabled` en `board`.
  Cero excluye el color correspondiente. Los pesos, dimensiones y flags se aplican
  a ambos tableros del encuentro.
- `shieldEnabled` habilita la creación de corazones por grupos azules y la
  acumulación de escudo; `specialEnabled` habilita la acumulación de energía.
- Los campos obsoletos `attackMoves` y `damage` del enemigo fueron eliminados.

## Interfaz (0.5.12)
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
  Todos los enemigos salen configurados con blur 0.
  `background.playerHeightPercent` y `background.enemyHeightPercent` determinan
  la altura independiente de cada sprite como porcentaje del alto total de la
  imagen del escenario (por ejemplo, 50 significa la mitad). Se conserva la
  proporción original de ancho y alto, y la posición del suelo.
  Los valores deben ser mayores que 0 y como máximo 100; si una figura excede los
  límites del fondo, se recorta visualmente en sus bordes. Para que una figura
  quepa por completo en altura, su porcentaje más el offset no debe superar 100.
  Los valores iniciales aproximan el tamaño de la versión anterior (44 % en
  desierto y volcán; 35 % en nieve). Los nombres se muestran en formato título
  sobre las barras y las cantidades centradas dentro de ellas.
  VS se alinea con el borde inferior. Hay 18 px hasta los tableros, dejando 8 px
  libres por encima de la flecha de 10 px. Se respeta `showCharacters`.
- Los dos tableros están uno al lado del otro. El activo ocupa el 78% del ancho
  disponible (sin contar el espacio entre ellos), con un marco gris y una
  flecha hacia su personaje; el otro queda reducido y atenuado. La transición
  dura 350 ms y no desplaza los retratos, las barras ni los controles.
  Se mantienen el bloqueo de jugadas durante la transición y el soporte de
  movimiento reducido.
- Un botón circular oscuro de tres puntos blancos está superpuesto en la esquina
  superior izquierda del escenario. Su círculo visible mide 28 px, tiene borde
  claro y sombra, y conserva un área táctil de 36 px. Abre directamente el menú
  modal Pausa, con Restaurar (confirmación de pérdida de progreso), Elegir enemigo
  (selección directa) y Ayuda (al cambiar el interruptor, el menú se cierra y
  se reanuda el combate). El menú y la confirmación suspenden las animaciones
  y los turnos e impiden jugar. Cerrar el menú reanuda el combate. No hay pantalla completa.
  Si showCharacters está desactivado, el menú queda encima de las barras. Debajo del tablero solo figura la versión en gris,
  de 10 px y sin negrita (`version 0.5.12`), centrada horizontalmente y
  tomada de `game.json`.
- El interruptor de ayuda activa/desactiva los contornos de todos los grupos
  elementales válidos en ambos tableros, independientemente del turno. Cada
  grupo tiene un trazado exterior independiente del color de su elemento y
  un relleno translúcido más visible del mismo tono (opacidad del 40 %, antes
  24 %), sin bordes interiores. Las bombas y los corazones no forman grupos.
  En el tablero activo, los bloques sin jugada válida se oscurecen; los ítems
  activables conservan su brillo. Al apagar la ayuda se elimina ese oscurecimiento.
  Los contornos se
  actualizan al cambiar los bloques; durante la caída se ocultan brevemente
  solo en el tablero que está resolviendo la jugada. El reinicio apaga la ayuda.
- Los iconos que viajan al objetivo, la vibración y los cambios de vida se
  conservan. Los números flotantes (1,5 s) salen hacia el lado exterior de
  cada personaje, aproximadamente a la altura del hombro, sin tapar la barra.
- Después del impacto de una jugada del jugador hay una pausa de 550 ms antes
  del cambio de tamaños. Tras expandirse el tablero enemigo, la CPU espera
  aleatoriamente 350–650 ms antes de resaltar su jugada (330 ms) y ejecutarla.
  Las esperas respetan pausa y reinicio, y no permiten jugar fuera de turno.
- Las mecánicas y configuraciones de combate se conservan.
