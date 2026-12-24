# Collapse + Combat 0.5.2

## Probar
Servir esta carpeta mediante HTTP (por ejemplo, `python3 -m http.server 8001`)
y abrir `http://localhost:8001/` en el navegador. También se puede publicar en GitHub Pages.

## Combate
- Tableros independientes del mismo tamaño: el del enemigo arriba, el del jugador abajo.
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

## Cambios visuales
- Retrato enemigo a la derecha de su tablero; retrato del jugador a la izquierda
  del suyo. Los retratos se atenúan junto con el tablero inactivo.
- Título, versión y controles de pantalla completa, pausa y reinicio debajo de
  los tableros.
- Los iconos viajan desde los bloques eliminados (o las bombas detonadas) al
  objetivo. Al impactar, el personaje tiembla, la barra cambia y aparece el valor
  real de daño o curación durante 1,5 segundos. Los golpes definitivos completan
  este feedback antes de mostrar el resultado.

### Novedades 0.5.2
- Las barras de vida están debajo de los retratos, con nombre y vida actual/máxima;
  cada conjunto queda centrado verticalmente junto a su tablero.
- VS entre los tableros. El tablero activo se amplía y el inactivo se reduce
  (60% del ancho activo) en 350 ms; todo el lado inactivo se atenúa.
  Los retratos y sus barras mantienen el tamaño. Se bloquean las jugadas
  durante la transición. Con movimiento reducido se omite la transición.
- El daño aparece más pequeño por encima del retrato. Los corazones muestran
  la vida realmente recuperada, con signo + y color verde (incluso +0 a vida llena).
- Botón temporal de pruebas (bombilla): activa/desactiva el resaltado de grupos
  elementales válidos del jugador. Se actualiza al volver a su turno, no consume
  jugadas y se desactiva al reiniciar. Las bombas/corazones no son grupos.
