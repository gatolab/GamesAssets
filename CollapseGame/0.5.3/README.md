# Collapse + Combat 0.5.3

## Probar
Servir esta carpeta mediante HTTP (por ejemplo, `python3 -m http.server 8001`)
y abrir `http://localhost:8001/` en el navegador. También se puede publicar en GitHub Pages.

## Combate
- Tableros independientes del mismo tamaño: el del jugador a la izquierda, el del enemigo a la derecha.
  Ambos usan las dimensiones y los pesos del enemigo seleccionado.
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
  `gameplay.damage`, `gameplay.pointsPerBlock` y `gameplay.specialItems`.
  `showCharacters` muestra los retratos durante el combate (true por defecto).
- `assets/enemies/index.json`: catálogo de rivales.
- Cada JSON de enemigo conserva `name`, `image`, `maxHealth` y agrupa
  `rows`, `columns`, `colorWeights`, `shieldEnabled` y `specialEnabled` en `board`.
  Cero excluye el color correspondiente. Los pesos, dimensiones y flags se aplican
  a ambos tableros del encuentro.
- `shieldEnabled` habilita la creación de corazones por grupos azules y la
  acumulación de escudo; `specialEnabled` habilita la acumulación de energía.
- Los campos obsoletos `attackMoves` y `damage` del enemigo fueron eliminados.

## Interfaz (0.5.3)
- Encabezado fijo: nombre, vida actual/máxima y barra verde del jugador a la
  izquierda; VS en el centro; barra roja y nombre del enemigo a la derecha.
- Ambos personajes se enfrentan debajo de las barras, sin cambiar de posición,
  tamaño ni luminosidad al cambiar de turno. Se respeta `showCharacters`.
- Los dos tableros están uno al lado del otro. El activo ocupa el 78% del ancho
  disponible (sin contar el espacio entre ellos), con un marco gris y una
  flecha hacia su personaje; el otro queda reducido y atenuado. La transición
  dura 350 ms y no desplaza el encabezado ni los controles de abajo.
  Se mantienen el bloqueo de jugadas durante la transición y el soporte de
  movimiento reducido.
- Título, versión y los controles de pantalla completa, pausa, reinicio
  y bombilla se conservan debajo.
- La bombilla de pruebas activa/desactiva los contornos de todos los grupos
  elementales válidos en ambos tableros, independientemente del turno. Cada
  grupo tiene un trazado exterior independiente, sin bordes interiores ni
  relleno. Las bombas y los corazones no forman grupos. Los contornos se
  actualizan al cambiar los bloques; durante la caída se ocultan brevemente
  solo en el tablero que está resolviendo la jugada. El reinicio apaga la ayuda.
- Se conservan los iconos que viajan al objetivo, la vibración, los cambios de
  vida y los números flotantes de daño y curación (1,5 s), así como las
  mecánicas y configuraciones de combate de la versión 0.5.2.
