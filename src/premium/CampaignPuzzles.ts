/** Deducciones escritas para los seis capítulos; sin azar ni pistas exclusivamente sonoras. */
export interface CampaignPuzzle {day:number; title:string; requires:string; gate:string; x:number; y:number; clues:string[]; questions:string[]; options:string[][]; answers:number[]; scene:string}
export const CAMPAIGN_PUZZLES: CampaignPuzzle[] = [
  {
    "day": 2,
    "title": "El huésped del agua",
    "requires": "d2Frequency",
    "gate": "d2Reflection",
    "x": 11,
    "y": 4,
    "clues": [
      "El interfono conserva tres golpes: dos breves y uno largo.",
      "El agua invierte los números, pero nunca el orden de los golpes."
    ],
    "questions": [
      "Reproduce la llamada que llega desde el cuarto.",
      "El reflejo escribe 702. ¿Qué número queda fuera del agua?"
    ],
    "options": [
      [
        "Breve · breve · largo",
        "Largo · breve · breve",
        "Tres golpes largos"
      ],
      [
        "702",
        "207",
        "270"
      ]
    ],
    "answers": [
      0,
      1
    ],
    "scene": "En el agua aparece Nao de espaldas. Aki levanta una mano; ella no lo imita. Por primera vez, alguien al otro lado hace un gesto propio."
  },
  {
    "day": 3,
    "title": "La salida que recuerda",
    "requires": "d3Schedule",
    "gate": "d3Signal",
    "x": 10,
    "y": 6,
    "clues": [
      "Billete: salida 00:13. El reloj del cartucho retrocede.",
      "Panel: el tren anunciado como LLEGADA conduce al archivo. SALIDA devuelve al viajero."
    ],
    "questions": [
      "El reloj empieza en 00:14. ¿Cómo recuperas la hora del billete?",
      "La megafonía anuncia tu llegada. ¿Qué señal debe obedecer el tren?"
    ],
    "options": [
      [
        "Avanzar un minuto",
        "Detener el reloj",
        "Retroceder un minuto"
      ],
      [
        "LLEGADA",
        "SALIDA",
        "Ambas señales"
      ]
    ],
    "answers": [
      2,
      1
    ],
    "scene": "El último pasajero deja su billete en el asiento. Lleva el nombre de Aki, pero una letra distinta. «Yo también quería volver», dice antes de que se cierre la puerta."
  },
  {
    "day": 4,
    "title": "La anatomía del papel",
    "requires": "d4Xray",
    "gate": "d4Fold",
    "x": 11,
    "y": 5,
    "clues": [
      "La radiografía muestra tres capas: piel, hueso y una habitación vacía.",
      "Nota de Nao: abrir desde fuera hacia dentro; nunca cortar lo que todavía recuerda."
    ],
    "questions": [
      "¿Qué capa debe desplegarse primero?",
      "Tras levantar la piel, ¿qué separas de la habitación?"
    ],
    "options": [
      [
        "La habitación",
        "La piel",
        "Quemar la placa"
      ],
      [
        "El hueso",
        "La memoria",
        "La firma"
      ]
    ],
    "answers": [
      1,
      0
    ],
    "scene": "Una enfermera alisa la sábana. Debajo no hay nadie. «Se acuerda del dolor», dice. Nao escribió en el margen: eso basta para que importe."
  },
  {
    "day": 5,
    "title": "Una dirección compartida",
    "requires": "d5Plot",
    "gate": "d5Street",
    "x": 11,
    "y": 5,
    "clues": [
      "Libro del barrio: el portal azul queda entre la panadería y el pozo.",
      "En el solar persisten tres sombras: horno a la izquierda, brocal a la derecha y mesa en medio."
    ],
    "questions": [
      "Reconstruye la calle de izquierda a derecha.",
      "Hay dos llaves sobre la mesa. ¿Qué recuerdo admite a los dos habitantes?"
    ],
    "options": [
      [
        "Pozo · casa · panadería",
        "Panadería · casa · pozo",
        "Casa · pozo · panadería"
      ],
      [
        "Solo quien llegó primero",
        "Ninguno existió",
        "Los dos vivieron aquí"
      ]
    ],
    "answers": [
      1,
      2
    ],
    "scene": "La mesa aparece con dos tazas usadas. Aki reconoce una grieta en ambas. La casa no elige a su dueño; conserva el sitio que cada uno dejó."
  },
  {
    "day": 6,
    "title": "Los minutos devueltos",
    "requires": "d6Furnace",
    "gate": "d6Vent",
    "x": 11,
    "y": 5,
    "clues": [
      "Etiqueta: faltan tres minutos. Índice: las urnas guardan tiempo, no cuerpos.",
      "El horno cuenta hacia delante. La rueda inversa devuelve un minuto por vuelta; el cero abre la compuerta."
    ],
    "questions": [
      "El contador marca tres. ¿En qué dirección giras?",
      "Tras devolver los tres minutos, ¿dónde detienes la rueda?"
    ],
    "options": [
      [
        "En sentido inverso",
        "En el sentido del horno",
        "Romper la rueda"
      ],
      [
        "En siete",
        "En cero",
        "En tres"
      ]
    ],
    "answers": [
      0,
      1
    ],
    "scene": "El polvo vuelve a formar una mano infantil sobre el vidrio. Se abre lentamente y deja caer una llave. Nao no guardó aquel instante por su valor; no soportaba perderlo."
  },
  {
    "day": 7,
    "title": "El derecho a un nombre",
    "requires": "d7Voice",
    "gate": "d7Name",
    "x": 11,
    "y": 5,
    "clues": [
      "La terminal registra a Nao y a su copia con recuerdos distintos.",
      "La prueba de voz contiene dos respuestas diferentes a la misma pregunta. Un nombre identifica una vida; no acredita su propiedad."
    ],
    "questions": [
      "¿Qué demuestra la segunda respuesta?",
      "¿Qué debe reconocer el nombre original antes de abrir la cámara?"
    ],
    "options": [
      [
        "Una grabación idéntica",
        "Una vida con voluntad propia",
        "Un error que borrar"
      ],
      [
        "Quién merece poseer a Nao",
        "Quién fue primero",
        "El derecho de ambas vidas a existir"
      ]
    ],
    "answers": [
      1,
      2
    ],
    "scene": "Aki pronuncia su nombre. Del otro lado llega otro, dicho con miedo. La Copista deja de repetirlo. Los altares aguardan: comprender lo ocurrido no elimina el precio de elegir."
  }
];
