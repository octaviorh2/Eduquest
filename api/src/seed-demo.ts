// Script de datos de prueba para demo/sustentación: estudiantes, niveles y preguntas
// adicionales en las etapas/materias que quedaron vacías. Es idempotente: usa
// INSERT IGNORE (por eso corre seguro varias veces) y no toca datos reales existentes.
// Uso: npm run seed:demo  (desde api/)
import bcrypt from 'bcryptjs';
import { pool } from './db.js';

type Opcion = { texto: string; correcta: boolean };
type Pregunta = {
  id: string;
  enunciado: string;
  puntos: number;
  explicacion: string;
  pista: string;
  opciones: Opcion[];
};
type Nivel = {
  id: string;
  materiaId: string;
  etapa: 'INFANTIL' | 'SECUNDARIA' | 'AVANZADO';
  orden: number;
  titulo: string;
  descripcion: string;
  xp: number;
  preguntas: Pregunta[];
};

const NIVELES: Nivel[] = [
  // ---------------------------------------------------------------- MATEMÁTICAS
  {
    id: 'niv-mat-sec-01',
    materiaId: 'mat-matematicas',
    etapa: 'SECUNDARIA',
    orden: 1,
    titulo: 'Fracciones y Porcentajes',
    descripcion: 'Cálculo de razones y proporciones aplicadas a la vida diaria.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-mat-sec-01',
        enunciado: '¿Cuánto es el 25% de 160?',
        puntos: 10,
        explicacion: 'El 25% equivale a 1/4. Dividir 160 entre 4 da 40.',
        pista: 'El 25% es lo mismo que dividir entre 4.',
        opciones: [
          { texto: '40', correcta: true },
          { texto: '35', correcta: false },
          { texto: '45', correcta: false },
          { texto: '30', correcta: false }
        ]
      },
      {
        id: 'prg-mat-sec-02',
        enunciado: '¿Cuál fracción es equivalente a 0.75?',
        puntos: 10,
        explicacion: '0.75 equivale a 75/100, que simplificado es 3/4.',
        pista: 'Piensa en 75 de cada 100.',
        opciones: [
          { texto: '3/4', correcta: true },
          { texto: '2/3', correcta: false },
          { texto: '4/5', correcta: false },
          { texto: '5/8', correcta: false }
        ]
      },
      {
        id: 'prg-mat-sec-03',
        enunciado: 'Un pantalón cuesta $80.000 y tiene un descuento del 30%. ¿Cuál es el precio final?',
        puntos: 15,
        explicacion: 'El 30% de 80.000 es 24.000. Restando: 80.000 - 24.000 = 56.000.',
        pista: 'Primero calcula cuánto es el descuento en pesos.',
        opciones: [
          { texto: '$56.000', correcta: true },
          { texto: '$60.000', correcta: false },
          { texto: '$24.000', correcta: false },
          { texto: '$50.000', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-mat-ava-01',
    materiaId: 'mat-matematicas',
    etapa: 'AVANZADO',
    orden: 1,
    titulo: 'Cálculo Diferencial Básico',
    descripcion: 'Límites, derivadas y su interpretación como razón de cambio.',
    xp: 35,
    preguntas: [
      {
        id: 'prg-mat-ava-01',
        enunciado: '¿Cuál es la derivada de f(x) = x³?',
        puntos: 15,
        explicacion: 'Aplicando la regla de la potencia: d/dx(xⁿ) = n·x^(n-1), con n=3 se obtiene 3x².',
        pista: 'Multiplica por el exponente y réstale 1 al exponente.',
        opciones: [
          { texto: '3x²', correcta: true },
          { texto: 'x²', correcta: false },
          { texto: '3x', correcta: false },
          { texto: 'x³/3', correcta: false }
        ]
      },
      {
        id: 'prg-mat-ava-02',
        enunciado: '¿Qué representa la derivada de una función en un punto?',
        puntos: 15,
        explicacion: 'La derivada en un punto es la pendiente de la recta tangente a la curva en ese punto.',
        pista: 'Piensa en la inclinación de la curva.',
        opciones: [
          { texto: 'La pendiente de la recta tangente', correcta: true },
          { texto: 'El área bajo la curva', correcta: false },
          { texto: 'El valor máximo de la función', correcta: false },
          { texto: 'La distancia al origen', correcta: false }
        ]
      },
      {
        id: 'prg-mat-ava-03',
        enunciado: '¿Cuál es el límite de (sen x)/x cuando x tiende a 0?',
        puntos: 20,
        explicacion: 'Es un límite notable fundamental en cálculo: lim(x→0) sen(x)/x = 1.',
        pista: 'Es uno de los límites notables más usados en cálculo.',
        opciones: [
          { texto: '1', correcta: true },
          { texto: '0', correcta: false },
          { texto: 'Infinito', correcta: false },
          { texto: 'No existe', correcta: false }
        ]
      }
    ]
  },

  // ----------------------------------------------------------- CIENCIAS NATURALES
  {
    id: 'niv-cie-inf-01',
    materiaId: 'mat-ciencias',
    etapa: 'INFANTIL',
    orden: 1,
    titulo: 'Los Sentidos y el Cuerpo Humano',
    descripcion: 'Conoce los cinco sentidos y las partes principales del cuerpo.',
    xp: 20,
    preguntas: [
      {
        id: 'prg-cie-inf-01',
        enunciado: '¿Con qué sentido podemos escuchar los sonidos?',
        puntos: 10,
        explicacion: 'El oído es el órgano encargado de captar los sonidos del ambiente.',
        pista: 'Está en los lados de la cabeza.',
        opciones: [
          { texto: 'El oído', correcta: true },
          { texto: 'La vista', correcta: false },
          { texto: 'El olfato', correcta: false },
          { texto: 'El tacto', correcta: false }
        ]
      },
      {
        id: 'prg-cie-inf-02',
        enunciado: '¿Qué órgano usamos principalmente para ver?',
        puntos: 10,
        explicacion: 'Los ojos captan la luz y nos permiten ver los colores y las formas.',
        pista: 'Tenemos dos y parpadean.',
        opciones: [
          { texto: 'Los ojos', correcta: true },
          { texto: 'La nariz', correcta: false },
          { texto: 'La lengua', correcta: false },
          { texto: 'Las manos', correcta: false }
        ]
      },
      {
        id: 'prg-cie-inf-03',
        enunciado: '¿Cuál es el órgano que bombea la sangre por todo el cuerpo?',
        puntos: 10,
        explicacion: 'El corazón bombea la sangre constantemente para que llegue a todo el cuerpo.',
        pista: 'Lo sientes latir si pones la mano en tu pecho.',
        opciones: [
          { texto: 'El corazón', correcta: true },
          { texto: 'El estómago', correcta: false },
          { texto: 'El pulmón', correcta: false },
          { texto: 'El hígado', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-cie-ava-01',
    materiaId: 'mat-ciencias',
    etapa: 'AVANZADO',
    orden: 1,
    titulo: 'Genética y Herencia',
    descripcion: 'ADN, genes y cómo se transmiten las características biológicas.',
    xp: 35,
    preguntas: [
      {
        id: 'prg-cie-ava-01',
        enunciado: '¿Qué molécula contiene la información genética de los seres vivos?',
        puntos: 15,
        explicacion: 'El ADN (ácido desoxirribonucleico) almacena toda la información genética en su secuencia de bases.',
        pista: 'Tiene forma de doble hélice.',
        opciones: [
          { texto: 'ADN', correcta: true },
          { texto: 'ATP', correcta: false },
          { texto: 'Glucosa', correcta: false },
          { texto: 'Colágeno', correcta: false }
        ]
      },
      {
        id: 'prg-cie-ava-02',
        enunciado: 'Si ambos padres son heterocigotos (Aa) para un rasgo dominante, ¿qué proporción de hijos será homocigota recesiva (aa)?',
        puntos: 20,
        explicacion: 'Con un cruce Aa x Aa, el cuadro de Punnett da 1/4 de probabilidad de descendencia aa.',
        pista: 'Dibuja un cuadro de Punnett de 2x2.',
        opciones: [
          { texto: '1/4', correcta: true },
          { texto: '1/2', correcta: false },
          { texto: '3/4', correcta: false },
          { texto: 'Ninguno', correcta: false }
        ]
      },
      {
        id: 'prg-cie-ava-03',
        enunciado: '¿Cómo se llama el proceso de división celular que produce las células sexuales (gametos)?',
        puntos: 15,
        explicacion: 'La meiosis reduce a la mitad el número de cromosomas para formar óvulos y espermatozoides.',
        pista: 'Es distinta de la mitosis; reduce el número de cromosomas a la mitad.',
        opciones: [
          { texto: 'Meiosis', correcta: true },
          { texto: 'Mitosis', correcta: false },
          { texto: 'Fotosíntesis', correcta: false },
          { texto: 'Fermentación', correcta: false }
        ]
      }
    ]
  },
  // Una pregunta más para redondear el nivel de Secundaria ya existente (niv-sec-01)
  {
    id: 'niv-sec-01',
    materiaId: 'mat-ciencias',
    etapa: 'SECUNDARIA',
    orden: 1,
    titulo: 'Leyes de Newton y Movimiento',
    descripcion: 'Principios fundamentales de la cinemática y la dinámica.',
    xp: 60,
    preguntas: [
      {
        id: 'prg-cie-sec-04',
        enunciado: 'Un objeto en reposo permanece en reposo y uno en movimiento sigue en línea recta a velocidad constante, a menos que actúe una fuerza externa. ¿Qué ley es esta?',
        puntos: 15,
        explicacion: 'Es la Primera Ley de Newton, también llamada Ley de Inercia.',
        pista: 'Lleva el nombre de "inercia".',
        opciones: [
          { texto: 'Primera Ley (Inercia)', correcta: true },
          { texto: 'Segunda Ley (Fuerza = Masa x Aceleración)', correcta: false },
          { texto: 'Tercera Ley (Acción y Reacción)', correcta: false },
          { texto: 'Ley de Gravitación Universal', correcta: false }
        ]
      }
    ]
  },

  // --------------------------------------------------------- PROGRAMACIÓN Y ALGORITMOS
  {
    id: 'niv-prog-inf-01',
    materiaId: 'mat-programacion',
    etapa: 'INFANTIL',
    orden: 1,
    titulo: 'Pensamiento Lógico y Secuencias',
    descripcion: 'Ordena pasos e instrucciones para resolver problemas sencillos.',
    xp: 20,
    preguntas: [
      {
        id: 'prg-prog-inf-01',
        enunciado: 'Para preparar un sándwich, ¿qué debes hacer primero?',
        puntos: 10,
        explicacion: 'En un algoritmo el orden de los pasos importa: primero se reúnen los ingredientes antes de armarlo.',
        pista: 'Piensa en qué necesitas antes de empezar a armar algo.',
        opciones: [
          { texto: 'Reunir los ingredientes', correcta: true },
          { texto: 'Comerlo', correcta: false },
          { texto: 'Lavar el plato', correcta: false },
          { texto: 'Guardarlo en la nevera', correcta: false }
        ]
      },
      {
        id: 'prg-prog-inf-02',
        enunciado: 'Si sigues una receta paso a paso en el orden correcto, ¿a eso cómo se le llama en programación?',
        puntos: 10,
        explicacion: 'Una secuencia ordenada de pasos para resolver un problema se llama algoritmo.',
        pista: 'Es una palabra que empieza con "algo..."',
        opciones: [
          { texto: 'Un algoritmo', correcta: true },
          { texto: 'Un error', correcta: false },
          { texto: 'Una variable', correcta: false },
          { texto: 'Un navegador', correcta: false }
        ]
      },
      {
        id: 'prg-prog-inf-03',
        enunciado: '¿Qué figura usamos normalmente para representar una decisión (sí/no) en un diagrama de flujo?',
        puntos: 10,
        explicacion: 'Las decisiones se representan con un rombo (diamante) en los diagramas de flujo.',
        pista: 'Tiene cuatro lados y parece un diamante.',
        opciones: [
          { texto: 'Un rombo', correcta: true },
          { texto: 'Un círculo', correcta: false },
          { texto: 'Un rectángulo', correcta: false },
          { texto: 'Una estrella', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-prog-sec-01',
    materiaId: 'mat-programacion',
    etapa: 'SECUNDARIA',
    orden: 1,
    titulo: 'Variables y Estructuras de Control',
    descripcion: 'Declaración de variables, condicionales y ciclos básicos.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-prog-sec-01',
        enunciado: 'En la mayoría de lenguajes, ¿qué palabra clave se usa para repetir un bloque de código mientras una condición sea verdadera?',
        puntos: 10,
        explicacion: 'El ciclo "while" repite un bloque de instrucciones mientras su condición se evalúe como verdadera.',
        pista: 'Es una palabra en inglés que significa "mientras".',
        opciones: [
          { texto: 'while', correcta: true },
          { texto: 'print', correcta: false },
          { texto: 'return', correcta: false },
          { texto: 'import', correcta: false }
        ]
      },
      {
        id: 'prg-prog-sec-02',
        enunciado: '¿Cuál es el resultado de la expresión 10 % 3 (operador módulo)?',
        puntos: 15,
        explicacion: 'El operador módulo devuelve el residuo de la división: 10 ÷ 3 = 3 con residuo 1.',
        pista: 'El módulo da el "resto" de una división, no el cociente.',
        opciones: [
          { texto: '1', correcta: true },
          { texto: '3', correcta: false },
          { texto: '0', correcta: false },
          { texto: '3.33', correcta: false }
        ]
      },
      {
        id: 'prg-prog-sec-03',
        enunciado: 'En una estructura if/else, ¿cuándo se ejecuta el bloque "else"?',
        puntos: 15,
        explicacion: 'El bloque "else" se ejecuta únicamente cuando la condición evaluada en el "if" es falsa.',
        pista: 'Es lo contrario de la condición del "if".',
        opciones: [
          { texto: 'Cuando la condición del if es falsa', correcta: true },
          { texto: 'Siempre, sin importar la condición', correcta: false },
          { texto: 'Solo al iniciar el programa', correcta: false },
          { texto: 'Cuando hay un error de sintaxis', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-av-01',
    materiaId: 'mat-programacion',
    etapa: 'AVANZADO',
    orden: 1,
    titulo: 'Complejidad Algorítmica y Big O',
    descripcion: 'Análisis de complejidad temporal y espacial de algoritmos.',
    xp: 80,
    preguntas: [
      {
        id: 'prg-prog-ava-02',
        enunciado: '¿Cuál es la complejidad temporal de recorrer un arreglo de N elementos con un solo ciclo for?',
        puntos: 15,
        explicacion: 'Un único recorrido secuencial de N elementos tiene complejidad O(N), lineal.',
        pista: 'Un solo ciclo que recorre todo el arreglo una vez.',
        opciones: [
          { texto: 'O(N)', correcta: true },
          { texto: 'O(1)', correcta: false },
          { texto: 'O(N²)', correcta: false },
          { texto: 'O(log N)', correcta: false }
        ]
      },
      {
        id: 'prg-prog-ava-03',
        enunciado: '¿Qué estructura de datos es más eficiente para buscar si un elemento existe usando únicamente su clave (en promedio O(1))?',
        puntos: 20,
        explicacion: 'Una tabla hash (diccionario/mapa) permite búsquedas en tiempo promedio O(1) gracias a su función de dispersión.',
        pista: 'Es la estructura detrás de los "diccionarios" o "mapas" en muchos lenguajes.',
        opciones: [
          { texto: 'Tabla hash', correcta: true },
          { texto: 'Lista enlazada', correcta: false },
          { texto: 'Arreglo sin ordenar', correcta: false },
          { texto: 'Pila', correcta: false }
        ]
      }
    ]
  },

  // -------------------------------------------------------------- HISTORIA UNIVERSAL
  {
    id: 'niv-hist-inf-01',
    materiaId: 'mat-historia',
    etapa: 'INFANTIL',
    orden: 1,
    titulo: 'Civilizaciones Antiguas',
    descripcion: 'Egipto, Grecia y Roma: sus construcciones y aportes principales.',
    xp: 20,
    preguntas: [
      {
        id: 'prg-hist-inf-01',
        enunciado: '¿En qué país se construyeron las grandes pirámides como la de Keops?',
        puntos: 10,
        explicacion: 'Las pirámides de Keops, Kefrén y Micerino se construyeron en el antiguo Egipto.',
        pista: 'Está atravesado por el río Nilo.',
        opciones: [
          { texto: 'Egipto', correcta: true },
          { texto: 'Grecia', correcta: false },
          { texto: 'China', correcta: false },
          { texto: 'México', correcta: false }
        ]
      },
      {
        id: 'prg-hist-inf-02',
        enunciado: '¿Cada cuántos años se celebraban los Juegos Olímpicos en la antigua Grecia?',
        puntos: 10,
        explicacion: 'Los antiguos Juegos Olímpicos se celebraban cada 4 años en la ciudad de Olimpia.',
        pista: 'Es el mismo número de años que hoy en día.',
        opciones: [
          { texto: 'Cada 4 años', correcta: true },
          { texto: 'Cada año', correcta: false },
          { texto: 'Cada 10 años', correcta: false },
          { texto: 'Cada 2 años', correcta: false }
        ]
      },
      {
        id: 'prg-hist-inf-03',
        enunciado: '¿Cómo se llamaba la gran ciudad capital del Imperio Romano?',
        puntos: 10,
        explicacion: 'Roma fue la capital del Imperio Romano y le dio su nombre.',
        pista: 'El imperio lleva el mismo nombre que su capital.',
        opciones: [
          { texto: 'Roma', correcta: true },
          { texto: 'Atenas', correcta: false },
          { texto: 'Cartago', correcta: false },
          { texto: 'Esparta', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-hist-sec-01',
    materiaId: 'mat-historia',
    etapa: 'SECUNDARIA',
    orden: 1,
    titulo: 'Revoluciones y Cambios Sociales',
    descripcion: 'Revolución Francesa, Industrial y sus consecuencias sociales.',
    xp: 30,
    preguntas: [
      {
        id: 'prg-hist-sec-01',
        enunciado: '¿En qué año comenzó la Revolución Francesa?',
        puntos: 15,
        explicacion: 'La Revolución Francesa comenzó en 1789 con la toma de la Bastilla.',
        pista: 'Terminando el siglo XVIII.',
        opciones: [
          { texto: '1789', correcta: true },
          { texto: '1810', correcta: false },
          { texto: '1750', correcta: false },
          { texto: '1900', correcta: false }
        ]
      },
      {
        id: 'prg-hist-sec-02',
        enunciado: '¿Qué invento se considera central en el inicio de la Revolución Industrial?',
        puntos: 15,
        explicacion: 'La máquina de vapor, perfeccionada por James Watt, impulsó la mecanización de la industria.',
        pista: 'Funciona calentando agua hasta convertirla en vapor a presión.',
        opciones: [
          { texto: 'La máquina de vapor', correcta: true },
          { texto: 'El teléfono', correcta: false },
          { texto: 'La imprenta', correcta: false },
          { texto: 'El automóvil', correcta: false }
        ]
      },
      {
        id: 'prg-hist-sec-03',
        enunciado: '¿Cuál era el lema de la Revolución Francesa?',
        puntos: 15,
        explicacion: '"Libertad, Igualdad, Fraternidad" resumía los ideales centrales de la revolución.',
        pista: 'Son tres palabras, hoy lema oficial de Francia.',
        opciones: [
          { texto: 'Libertad, Igualdad, Fraternidad', correcta: true },
          { texto: 'Paz, Trabajo y Progreso', correcta: false },
          { texto: 'Dios, Patria y Rey', correcta: false },
          { texto: 'Orden y Progreso', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-hist-ava-01',
    materiaId: 'mat-historia',
    etapa: 'AVANZADO',
    orden: 1,
    titulo: 'Guerras Mundiales y Geopolítica',
    descripcion: 'Causas, desarrollo y consecuencias geopolíticas del siglo XX.',
    xp: 35,
    preguntas: [
      {
        id: 'prg-hist-ava-01',
        enunciado: '¿Qué evento se considera el detonante inmediato de la Primera Guerra Mundial?',
        puntos: 15,
        explicacion: 'El asesinato del archiduque Francisco Fernando de Austria en Sarajevo en 1914 desencadenó el conflicto.',
        pista: 'Ocurrió en la ciudad de Sarajevo en 1914.',
        opciones: [
          { texto: 'El asesinato del archiduque Francisco Fernando', correcta: true },
          { texto: 'El ataque a Pearl Harbor', correcta: false },
          { texto: 'La caída del Muro de Berlín', correcta: false },
          { texto: 'La Revolución Rusa', correcta: false }
        ]
      },
      {
        id: 'prg-hist-ava-02',
        enunciado: '¿Qué organismo internacional se creó en 1945 tras la Segunda Guerra Mundial para mantener la paz?',
        puntos: 20,
        explicacion: 'La Organización de las Naciones Unidas (ONU) se fundó en 1945 para promover la paz y cooperación internacional.',
        pista: 'Su sede principal está en Nueva York.',
        opciones: [
          { texto: 'La ONU', correcta: true },
          { texto: 'La OTAN', correcta: false },
          { texto: 'La Liga de las Naciones', correcta: false },
          { texto: 'La Unión Europea', correcta: false }
        ]
      },
      {
        id: 'prg-hist-ava-03',
        enunciado: '¿Cómo se conoce el período de tensión política y militar entre EE. UU. y la URSS tras 1945, sin enfrentamiento directo?',
        puntos: 20,
        explicacion: 'La Guerra Fría fue un período de tensión geopolítica sin confrontación armada directa entre las dos superpotencias.',
        pista: 'No fue un conflicto armado directo entre ambas potencias.',
        opciones: [
          { texto: 'La Guerra Fría', correcta: true },
          { texto: 'La Guerra de los Cien Años', correcta: false },
          { texto: 'La Gran Depresión', correcta: false },
          { texto: 'La Pax Romana', correcta: false }
        ]
      }
    ]
  },

  // -------------------------------------------------------- ROBÓTICA Y MECATRÓNICA
  {
    id: 'niv-mat-robotica-inf-mv4f85iv',
    materiaId: 'mat-robotica',
    etapa: 'INFANTIL',
    orden: 1,
    titulo: 'Nivel 1 de Robótica y Mecatrónica',
    descripcion: 'Partes básicas de un robot y para qué sirven.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-rob-inf-01',
        enunciado: '¿Qué parte de un robot le permite "ver" obstáculos a su alrededor?',
        puntos: 10,
        explicacion: 'Los sensores (como los de distancia o ultrasonido) permiten al robot detectar objetos cercanos.',
        pista: 'No son ojos, pero cumplen una función parecida.',
        opciones: [
          { texto: 'Los sensores', correcta: true },
          { texto: 'Las ruedas', correcta: false },
          { texto: 'La batería', correcta: false },
          { texto: 'Los tornillos', correcta: false }
        ]
      },
      {
        id: 'prg-rob-inf-02',
        enunciado: '¿Qué le da energía a un robot para que pueda moverse?',
        puntos: 10,
        explicacion: 'La batería almacena y entrega la energía eléctrica que necesita el robot para funcionar.',
        pista: 'También la usan los carros de juguete a control remoto.',
        opciones: [
          { texto: 'La batería', correcta: true },
          { texto: 'El sensor', correcta: false },
          { texto: 'La pantalla', correcta: false },
          { texto: 'El tornillo', correcta: false }
        ]
      },
      {
        id: 'prg-rob-inf-03',
        enunciado: '¿Qué parte del robot gira para que pueda desplazarse por el suelo?',
        puntos: 10,
        explicacion: 'Las ruedas (o en algunos casos las patas/orugas) permiten que el robot se desplace.',
        pista: 'Los carros también la usan para moverse.',
        opciones: [
          { texto: 'Las ruedas', correcta: true },
          { texto: 'La cámara', correcta: false },
          { texto: 'El micrófono', correcta: false },
          { texto: 'El cable', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-mat-robotica-sec-mv4f85j3',
    materiaId: 'mat-robotica',
    etapa: 'SECUNDARIA',
    orden: 1,
    titulo: 'Nivel 1 de Robótica y Mecatrónica',
    descripcion: 'Sensores, actuadores y el ciclo básico de control de un robot.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-rob-sec-01',
        enunciado: '¿Cómo se llama el dispositivo que convierte una señal eléctrica en movimiento (por ejemplo, un motor)?',
        puntos: 15,
        explicacion: 'Un actuador transforma energía (eléctrica, neumática, etc.) en movimiento o acción física.',
        pista: 'Es lo opuesto a un sensor: en vez de percibir, actúa.',
        opciones: [
          { texto: 'Actuador', correcta: true },
          { texto: 'Sensor', correcta: false },
          { texto: 'Resistencia', correcta: false },
          { texto: 'Capacitor', correcta: false }
        ]
      },
      {
        id: 'prg-rob-sec-02',
        enunciado: '¿Qué tipo de sensor usaría un robot para medir la distancia a una pared?',
        puntos: 15,
        explicacion: 'Un sensor ultrasónico (o infrarrojo) emite una señal y mide el tiempo que tarda en rebotar para calcular la distancia.',
        pista: 'Funciona de forma parecida al sonar de los murciélagos.',
        opciones: [
          { texto: 'Sensor ultrasónico', correcta: true },
          { texto: 'Sensor de temperatura', correcta: false },
          { texto: 'Micrófono', correcta: false },
          { texto: 'Sensor de humedad', correcta: false }
        ]
      },
      {
        id: 'prg-rob-sec-03',
        enunciado: 'En el ciclo básico de control de un robot (percibir-pensar-actuar), ¿qué hace primero?',
        puntos: 15,
        explicacion: 'El robot primero percibe su entorno con sensores antes de procesar la información y actuar.',
        pista: 'Es la primera palabra del ciclo "percibir-pensar-actuar".',
        opciones: [
          { texto: 'Percibir el entorno con sensores', correcta: true },
          { texto: 'Mover los actuadores', correcta: false },
          { texto: 'Apagarse', correcta: false },
          { texto: 'Cargar la batería', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-mat-robotica-ava-mv4f85j8',
    materiaId: 'mat-robotica',
    etapa: 'AVANZADO',
    orden: 1,
    titulo: 'Nivel 1 de Robótica y Mecatrónica',
    descripcion: 'Control de posición, PID y automatización industrial.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-rob-ava-02',
        enunciado: '¿Qué sigla describe un controlador ampliamente usado para corregir el error entre un valor deseado y el valor real de un sistema?',
        puntos: 20,
        explicacion: 'El controlador PID (Proporcional-Integral-Derivativo) ajusta continuamente la salida para minimizar el error del sistema.',
        pista: 'Tiene tres componentes: una proporcional, una integral y una derivativa.',
        opciones: [
          { texto: 'PID', correcta: true },
          { texto: 'USB', correcta: false },
          { texto: 'PWM sin retroalimentación', correcta: false },
          { texto: 'RAM', correcta: false }
        ]
      },
      {
        id: 'prg-rob-ava-03',
        enunciado: '¿Qué tipo de motor permite controlar con precisión un ángulo específico de giro, muy usado en brazos robóticos?',
        puntos: 15,
        explicacion: 'El servomotor permite posicionar su eje en un ángulo preciso gracias a su sistema de retroalimentación interno.',
        pista: 'Su nombre en inglés recuerda a "servir" con precisión.',
        opciones: [
          { texto: 'Servomotor', correcta: true },
          { texto: 'Motor de combustión', correcta: false },
          { texto: 'Transformador', correcta: false },
          { texto: 'Generador eólico', correcta: false }
        ]
      }
    ]
  },

  // ------------------------------------------------------------- ESTRUTURA DE DATOS
  // (Nombre de la materia tal como la creó el docente; se respeta tal cual está en la BD.)
  {
    id: 'niv-mat-17918104569-inf-mv59ol1y',
    materiaId: 'mat-1791810456980',
    etapa: 'INFANTIL',
    orden: 1,
    titulo: 'Nivel 1 de Estrutura de datos',
    descripcion: 'Primeros pasos: ¿qué es guardar y ordenar información?',
    xp: 25,
    preguntas: [
      {
        id: 'prg-ed-inf-01',
        enunciado: 'Si guardas tus juguetes en una fila, uno detrás de otro, ¿a eso se parece qué estructura de datos?',
        puntos: 10,
        explicacion: 'Una lista guarda elementos uno después de otro, igual que una fila de juguetes.',
        pista: 'Es una palabra que también usamos para "lista de mercado".',
        opciones: [
          { texto: 'Una lista', correcta: true },
          { texto: 'Un árbol', correcta: false },
          { texto: 'Un mapa', correcta: false },
          { texto: 'Un número', correcta: false }
        ]
      },
      {
        id: 'prg-ed-inf-02',
        enunciado: 'Si haces fila para comprar algo y el primero en llegar es el primero en ser atendido, ¿qué estructura es esa?',
        puntos: 10,
        explicacion: 'Esa es una cola (Queue): el primero en entrar es el primero en salir (FIFO).',
        pista: 'Es lo mismo que una fila del supermercado.',
        opciones: [
          { texto: 'Una cola', correcta: true },
          { texto: 'Una pila', correcta: false },
          { texto: 'Un árbol', correcta: false },
          { texto: 'Un grafo', correcta: false }
        ]
      },
      {
        id: 'prg-ed-inf-03',
        enunciado: 'Si apilas platos uno encima del otro y siempre tomas el de arriba primero, ¿cómo se llama esa estructura?',
        puntos: 10,
        explicacion: 'Esa es una pila (Stack): el último que se apila es el primero en salir (LIFO).',
        pista: 'Piensa en una torre de platos limpios.',
        opciones: [
          { texto: 'Una pila', correcta: true },
          { texto: 'Una cola', correcta: false },
          { texto: 'Un árbol', correcta: false },
          { texto: 'Una lista doble', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-mat-17918104569-sec-mv59ol27',
    materiaId: 'mat-1791810456980',
    etapa: 'SECUNDARIA',
    orden: 1,
    titulo: 'Nivel 1 de Estrutura de datos',
    descripcion: 'Pilas, colas y listas enlazadas: operaciones básicas.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-ed-sec-01',
        enunciado: '¿Qué principio sigue una Pila (Stack)?',
        puntos: 15,
        explicacion: 'Una pila sigue el principio LIFO: Last In, First Out (el último en entrar es el primero en salir).',
        pista: 'Sus siglas en inglés son LIFO.',
        opciones: [
          { texto: 'LIFO (el último en entrar es el primero en salir)', correcta: true },
          { texto: 'FIFO (el primero en entrar es el primero en salir)', correcta: false },
          { texto: 'Orden alfabético', correcta: false },
          { texto: 'Orden aleatorio', correcta: false }
        ]
      },
      {
        id: 'prg-ed-sec-02',
        enunciado: 'En una lista enlazada simple, ¿qué información guarda cada nodo además de su dato?',
        puntos: 15,
        explicacion: 'Cada nodo guarda una referencia (puntero) al siguiente nodo de la lista.',
        pista: 'Es una referencia hacia el elemento que sigue.',
        opciones: [
          { texto: 'Una referencia al siguiente nodo', correcta: true },
          { texto: 'El tamaño total de la lista', correcta: false },
          { texto: 'Una copia de todos los demás nodos', correcta: false },
          { texto: 'Nada más, solo el dato', correcta: false }
        ]
      },
      {
        id: 'prg-ed-sec-03',
        enunciado: '¿Cuál es la complejidad de acceder a un elemento por su índice en un arreglo?',
        puntos: 15,
        explicacion: 'Acceder a un elemento de un arreglo por índice es O(1), tiempo constante, gracias al cálculo directo de su dirección de memoria.',
        pista: 'No necesitas recorrer el arreglo para llegar a esa posición.',
        opciones: [
          { texto: 'O(1)', correcta: true },
          { texto: 'O(N)', correcta: false },
          { texto: 'O(N²)', correcta: false },
          { texto: 'O(log N)', correcta: false }
        ]
      }
    ]
  },
  {
    id: 'niv-mat-17918104569-ava-mv59ol2b',
    materiaId: 'mat-1791810456980',
    etapa: 'AVANZADO',
    orden: 1,
    titulo: 'Nivel 1 de Estrutura de datos',
    descripcion: 'Árboles, grafos y algoritmos de recorrido.',
    xp: 25,
    preguntas: [
      {
        id: 'prg-ed-ava-02',
        enunciado: 'En un árbol binario de búsqueda (BST), ¿dónde se ubican los valores menores al nodo actual?',
        puntos: 15,
        explicacion: 'En un BST, todo valor menor al nodo actual se ubica en el subárbol izquierdo.',
        pista: 'Piensa en "menor" como la dirección opuesta a "derecha".',
        opciones: [
          { texto: 'En el subárbol izquierdo', correcta: true },
          { texto: 'En el subárbol derecho', correcta: false },
          { texto: 'Siempre en la raíz', correcta: false },
          { texto: 'En cualquier posición al azar', correcta: false }
        ]
      },
      {
        id: 'prg-ed-ava-03',
        enunciado: '¿Qué algoritmo de recorrido de grafos explora primero todos los vecinos de un nodo antes de ir más profundo?',
        puntos: 20,
        explicacion: 'BFS (Breadth-First Search, búsqueda en anchura) explora nivel por nivel usando una cola.',
        pista: 'Sus siglas en inglés son BFS.',
        opciones: [
          { texto: 'BFS (Búsqueda en Anchura)', correcta: true },
          { texto: 'DFS (Búsqueda en Profundidad)', correcta: false },
          { texto: 'Ordenamiento burbuja', correcta: false },
          { texto: 'Búsqueda binaria', correcta: false }
        ]
      }
    ]
  }
];

interface EstudianteDemo {
  id: string;
  nombre: string;
  correo: string;
  institucion: string;
  etapa: 'INFANTIL' | 'SECUNDARIA' | 'AVANZADO';
  xp: number;
  vidas: number;
  gemas: number;
  racha: number;
}

const ESTUDIANTES: EstudianteDemo[] = [
  { id: 'usr-demo-sofia', nombre: 'Sofia Gómez', correo: 'sofia.gomez@demo.eduquest.com', institucion: 'Colegio San Martín', etapa: 'INFANTIL', xp: 180, vidas: 5, gemas: 60, racha: 4 },
  { id: 'usr-demo-mateo', nombre: 'Mateo Rodríguez', correo: 'mateo.rodriguez@demo.eduquest.com', institucion: 'Universidad Nacional', etapa: 'AVANZADO', xp: 420, vidas: 4, gemas: 150, racha: 9 },
  { id: 'usr-demo-valentina', nombre: 'Valentina Torres', correo: 'valentina.torres@demo.eduquest.com', institucion: 'Colegio San Martín', etapa: 'SECUNDARIA', xp: 260, vidas: 5, gemas: 85, racha: 2 },
  { id: 'usr-demo-samuel', nombre: 'Samuel Pérez', correo: 'samuel.perez@demo.eduquest.com', institucion: 'Instituto Técnico Central', etapa: 'SECUNDARIA', xp: 310, vidas: 3, gemas: 95, racha: 6 },
  { id: 'usr-demo-isabella', nombre: 'Isabella Ramírez', correo: 'isabella.ramirez@demo.eduquest.com', institucion: 'Universidad Nacional', etapa: 'AVANZADO', xp: 95, vidas: 5, gemas: 30, racha: 12 },
  { id: 'usr-demo-juan', nombre: 'Juan Martínez', correo: 'juan.martinez@demo.eduquest.com', institucion: 'Colegio Sagrado Corazón', etapa: 'INFANTIL', xp: 60, vidas: 2, gemas: 20, racha: 1 }
];

async function sembrarNiveles() {
  for (const nivel of NIVELES) {
    await pool.query(
      `INSERT IGNORE INTO niveles (id, materia_id, etapa_academica, numero_orden, titulo, descripcion, xp_recompensa)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nivel.id, nivel.materiaId, nivel.etapa, nivel.orden, nivel.titulo, nivel.descripcion, nivel.xp]
    );

    for (const pregunta of nivel.preguntas) {
      await pool.query(
        `INSERT IGNORE INTO preguntas (id, nivel_id, materia_id, etapa_academica, enunciado, puntos, explicacion_formativa, pista)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [pregunta.id, nivel.id, nivel.materiaId, nivel.etapa, pregunta.enunciado, pregunta.puntos, pregunta.explicacion, pregunta.pista]
      );

      for (let i = 0; i < pregunta.opciones.length; i++) {
        const op = pregunta.opciones[i];
        await pool.query(
          `INSERT IGNORE INTO opciones (id, pregunta_id, texto, es_correcta, numero_orden)
           VALUES (?, ?, ?, ?, ?)`,
          [`${pregunta.id}-op${i + 1}`, pregunta.id, op.texto, op.correcta, i + 1]
        );
      }
    }
  }
  console.log(`✅ Niveles y preguntas de prueba sembrados (${NIVELES.length} niveles revisados).`);
}

async function limpiarPreguntaDePrueba() {
  const [resultado]: any = await pool.query('DELETE FROM preguntas WHERE id = ?', ['prg-1791810496754']);
  if (resultado.affectedRows > 0) {
    console.log('🧹 Eliminada una pregunta de prueba sin contenido real ("a/bx/cx/dx") dejada desde el panel docente.');
  }
}

async function sembrarEstudiantes() {
  const contrasenaHash = await bcrypt.hash('estudiante123', 10);

  for (const est of ESTUDIANTES) {
    await pool.query(
      `INSERT IGNORE INTO usuarios
         (id, nombre, correo, contrasena_hash, rol, nombre_institucion, experiencia_total, vidas, gemas, dias_racha, fecha_ultima_racha, etapa_actual)
       VALUES (?, ?, ?, ?, 'ESTUDIANTE', ?, ?, ?, ?, ?, CURDATE(), ?)`,
      [est.id, est.nombre, est.correo, contrasenaHash, est.institucion, est.xp, est.vidas, est.gemas, est.racha, est.etapa]
    );
  }
  console.log(`✅ ${ESTUDIANTES.length} estudiantes de prueba sembrados (contraseña para todos: "estudiante123").`);
}

async function main() {
  await limpiarPreguntaDePrueba();
  await sembrarNiveles();
  await sembrarEstudiantes();
  await pool.end();
}

main().catch((err) => {
  console.error('❌ Error al sembrar datos de prueba:', err);
  process.exit(1);
});
