# Arquitectura vigente v0.32

- Motor: src/engine.ts, estado de siete días y tres finales. Se conserva la versión de guardado 15; flags de deducción ausentes empiezan en cero y puertas ya abiertas se preservan.
- CampaignPuzzles.ts: contenido tipado de los seis enigmas. puzzleView valida posición, mundo y requisitos. answerPuzzle aplica la secuencia; solo la resolución completa permite ejecutar el cambio de mapa original.
- CopyistBrain.ts: percepción compartida por todos los días, con acústica y velocidad ajustadas en estación/depósito/origen. Sin visión a través de paredes; los sonidos pueden delatar una zona.
- BookMode.ts: Canvas y composición de las dos pantallas. Hitos proyectados de capítulos 2–7 con recorte por rayos, también sobre la imagen GPU.
- bootstrap.ts: controles, panel de deducción accesible, audio y persistencia. El guardado automático requiere haber iniciado, recuperado o importado una partida.
- normalize valida flags antes de consultar mapas y clona los datos de entrada. Una carga rechazada conserva el estado vivo.
- build-offline.mjs combina módulos y sincroniza docs. La raíz carga docs/bundle.js para soportar Pages desde rama. El plugin HTML de Vite sustituye esa entrada por main-three.ts y produce dist-vite por separado. Actions compila ambas variantes y publica docs después de las pruebas de motor y navegador.

Se mantienen @ts-nocheck en engine, render y bootstrap. No se afirma una migración estricta completa. Ver QA_V032.md para resultados y límites.
