# NAMELESS 404 v0.32 — Memorias cruzadas

Aventura de terror psicológico de siete días y tres finales. Aki investiga el cartucho SIN_NOMBRE.NDS, los recuerdos de Nao y La Copista. Conserva la doble pantalla, el RPG de 8 bits, el movimiento por casillas y los giros de 90°.

[Jugar en GitHub Pages](https://ivan7800.github.io/NAMELESS-404/)

## Cambios de esta versión
- Seis deducciones de dos pasos, con pistas escritas y reintentos sin perder progreso. Abren las puertas y rutas de la campaña existente; no son preguntas opcionales separadas de la historia.
- Día 2: reproducir el eco y leer el número invertido de la habitación 207.
- Día 3: recuperar la hora del billete y dirigir el tren hacia la salida.
- Día 4: desplegar la anatomía del papel desde fuera hacia dentro.
- Día 5: reconstruir la dirección y reconocer a sus dos habitantes.
- Día 6: devolver los minutos robados y detener la rueda en cero.
- Día 7: reconocer la voluntad de la copia antes de elegir libremente entre los tres finales.
- Escenas de resolución propias y seis hitos visuales: puerta 207, panel de estación, radiografía, casa, horno y terminal de origen. Se conservan los mapas y la dirección artística existentes.
- La Copista usa visión, sonido y memoria también en los días 2–7. Se borra su recuerdo al cambiar de capítulo.
- Carga robusta ante banderas inválidas; el estado importado no comparte referencias con su origen. Cerrar la introducción sin iniciar/continuar no borra el autoguardado previo.
- Corregido un error de tipos GLSL que hacía fallar el shader WebGL2 nativo y activaba Canvas silenciosamente.
- CI compila, prueba y publica el mismo artefacto; docs se actualiza automáticamente desde dist. La raíz también carga JavaScript compilado para admitir Pages desde rama; Vite conserva su entrada Three.js.

## Jugar y controles
Linux: `chmod +x INICIAR-LINUX.sh` y `./INICIAR-LINUX.sh`. Mantén la terminal abierta y visita http://127.0.0.1:8765/ . Windows: usa INICIAR-WINDOWS.bat o la página publicada. Los guardados dependen del navegador y del origen; exporta JSON antes de cambiar de equipo, puerto o navegador.

Flechas/WASD: moverse. E/Intro: examinar. X: cambiar mundo. L: linterna. G: guardar. C/V: sigilo y tuercas del Día 1. El ratón/dedo permite mirar sin cambiar la casilla. Las deducciones usan botones accesibles por ratón, táctil y Tab/Intro; en mando, izquierda/derecha eligen y A responde. Arriba/abajo permiten alejarse del objeto. Sonido y destellos son opcionales.

Autoguardado y guardado manual son independientes. Continuar elige el más reciente y prueba el otro si está dañado. Exportar/importar permite conservar copias JSON. Los guardados antiguos con puertas ya abiertas conservan su progreso; los puzles aún pendientes usan las nuevas deducciones.

## Desarrollo y verificación
```sh
npm ci
npm run typecheck:three
npm run build
npm run test:all
node --check dist/bundle.js
pip install -r requirements-qa.txt
python -m playwright install chromium
python tests/campaign-browser032.py
```

`npm run dev` inicia Vite/Three.js. `npm run build:offline` genera WebGL2 nativo con fallback Canvas 2D y sincroniza docs. El build Vite queda en dist-vite. Los tres módulos históricos principales siguen con comprobación TypeScript parcial.

Consulta [QA vigente](QA_V032.md). Esta versión no se declara 1.0: faltan playtests humanos de ritmo, validación en hardware físico y evaluación final de la calidad homogénea de la campaña. No hay duración humana medida.
