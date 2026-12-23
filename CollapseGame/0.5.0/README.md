# Collapse + Combat 0.5.0

## Probar
Servir esta carpeta mediante HTTP (por ejemplo, `python3 -m http.server 8000`)
y abrir `index.html` en el navegador. También se puede publicar en GitHub Pages.

## Combate
- Tablero del jugador abajo; tablero independiente de la CPU arriba.
- Un movimiento válido por turno. El jugador empieza; la CPU elige
  aleatoriamente entre los grupos válidos (cada grupo cuenta una vez) y los
  ítems activables en su tablero.
- Los cuatro elementos infligen 1 punto de daño por bloque del grupo eliminado.
  Fuego (rojo), hielo (celeste), electricidad (amarillo) y naturaleza (verde).
- Bombas y corazones conservan sus costes y efectos de 0.4.5: la bomba elimina
  su celda y las adyacentes, encadena otras bombas y hace `bombDamage` por
  bomba detonada; el corazón recupera `potionHeal` de vida, sin superar el
  máximo. Los corazones alcanzados por una explosión no curan.
- Como en 0.4.5, si a un tablero no le queda ninguna jugada válida, se genera
  nuevamente antes del siguiente movimiento. Esto no consume un turno.
- No hay todavía recursos, sabotaje, afinidades ni turnos extra.

## Configuración
- `game.json`: `playerRows` y `playerColumns` controlan el tablero propio
  (7 × 7 inicialmente); `showCharacters` permite volver a mostrar los retratos
  durante el combate (false por defecto).
- `assets/enemies/index.json`: catálogo de rivales.
- Cada JSON de enemigo conserva su vida máxima, imagen, dimensiones y
  `colorWeights`. Los pesos se aplican a ambos tableros del encuentro;
  cero excluye ese color.
- Los campos antiguos de ataque periódico, daño por color, escudo y especial
  se conservan en los JSON para futuras iteraciones, pero no gobiernan el combate
  0.5.0. Por compatibilidad, `shieldEnabled` solo conserva su función anterior
  de habilitar la generación de corazones por grupos azules; no activa escudo.
  `specialEnabled` no tiene efecto en este prototipo.
- Los cinco enemigos conservan los parámetros de la última copia 0.4.5;
  el nuevo sistema de daño por bloque todavía requiere balance jugable.
