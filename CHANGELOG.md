# v0.32 — 2026-11-26

Seis deducciones integradas en las puertas de la campaña; escenas y hitos visuales por capítulo; percepción no omnisciente en días 2–7; corrección de transición hospital→calle; carga sin alias ni acceso prematuro a flags; protección del autoguardado en la introducción; compilación Three.js comprobada; lockfile y despliegue del artefacto validado; recorridos integrales con los tres finales y recargas.

La recuperación de partidas prueba también copias históricas cuando la más reciente está dañada; Continuar sin guardado inicia correctamente el autoguardado.

Corregidos además el arranque desde la raíz en Pages (no se sirve TypeScript como ejecutable) y una llamada GLSL vec2→vec3 inválida que impedía crear el renderer WebGL2 nativo. La prueba de navegador exige renderer nativo y framebuffer válido, fuerza Canvas para la ruta de compatibilidad y comprueba Three.js por separado.

No se declara versión 1.0. Ver QA_V032.md.

---

# Historial de desarrollo — NAMELESS 404 Premium

## v0.31 — Cinematic Camera — 29/10/2026

- Cámara visual con transiciones de giro/posición, movimiento reducido y bobbing tenue.
- Mirada parcial con ratón y pantalla táctil; botones para mirar y centrar; modo clásico instantáneo.
- Escena continua del modo libro adaptada a ángulos intermedios y movimientos verticales de cámara.
- Variables comunes de cámara conectadas a WebGL2 GLSL y al renderizador Three.js.
- Guardados y motor de los siete capítulos **sin modificaciones**.
- 13 tests unitarios añadidos y pruebas de interfaz en Chromium escritorio y móvil emulado.
- Actualizados el lanzador Linux, la ayuda y el diagnóstico de versión.

Los cambios de las v0.01–v0.30 y su documentación histórica permanecen disponibles en las versiones anteriores y en el repositorio de fuentes del proyecto. Ese apartado describe la v0.31 histórica; la documentación vigente corresponde a la v0.32.
