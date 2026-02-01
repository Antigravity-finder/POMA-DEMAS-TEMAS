
import { Question } from "./questions"

export const itlaQuestions: Question[] = [
    // --- LÓGICA (10 Questions - NIVEL AVANZADO) ---
    {
        id: 1001,
        text: "Si todos los A son B, y ningún B es C, entonces podemos concluir que:",
        options: ["Algún A es C", "Ningún A es C", "Todo C es A", "Algún B no es A"],
        correctAnswer: 1,
        points: 4,
        category: "logica"
    },
    {
        id: 1002,
        text: "¿Cuál es el siguiente número en la serie: 2, 6, 12, 20, 30, ...?",
        options: ["40", "42", "36", "38"],
        correctAnswer: 1, // +4, +6, +8, +10, +12 -> 30+12=42
        points: 4,
        category: "logica"
    },
    {
        id: 1003,
        text: "Cinco personas (Ana, Beto, Carla, David, Elena) están sentadas en fila. Ana no está al lado de Beto. Carla está en un extremo. David está a la izquierda de Elena. Si Beto está en el centro, ¿quién está en el otro extremo?",
        options: ["Ana", "David", "Elena", "No se puede determinar"],
        correctAnswer: 0,
        points: 4,
        category: "logica"
    },
    {
        id: 1004,
        text: "Si el ayer de mañana es el lunes, ¿qué día será el mañana de ayer de pasado mañana?",
        options: ["Miércoles", "Jueves", "Viernes", "Martes"],
        correctAnswer: 0,
        points: 4,
        category: "logica"
    },
    {
        id: 1005,
        text: "Determine la palabra que rompe el patrón: ESTRIDENTE, RETUMBANTE, ATROZ, SONORO, RUIDOSO.",
        options: ["ATROZ", "SONORO", "RETUMBANTE", "ESTRIDENTE"],
        correctAnswer: 0, // Todos se refieren a sonido excepto ATROZ
        points: 4,
        category: "logica"
    },
    {
        id: 1006,
        text: "Si un reloj da campanadas en un número igual a la hora marcada. Para marcar las 4 tarda 6 segundos. ¿Cuánto tardará para marcar las 8?",
        options: ["12 segundos", "14 segundos", "10 segundos", "16 segundos"],
        correctAnswer: 1, // 4 campanadas = 3 intervalos. 3 int = 6s => 1 int = 2s. 8 campanadas = 7 intervalos => 7*2=14s.
        points: 4,
        category: "logica"
    },
    {
        id: 1007,
        text: "Complete la analogía: EPIDEMIA es a ENFERMEDAD como HAMBRUNA es a...",
        options: ["ALIMENTO", "ESCASEZ", "SEQUÍA", "POBREZA"],
        correctAnswer: 1,
        points: 4,
        category: "logica"
    },
    {
        id: 1008,
        text: "En una habitación hay 2 padres y 2 hijos. ¿Cuál es la menor cantidad de personas posible?",
        options: ["4", "2", "3", "5"],
        correctAnswer: 2, // Abuelo, Padre, Hijo (El padre es hijo del abuelo y padre del hijo)
        points: 4,
        category: "logica"
    },
    {
        id: 1009,
        text: "Si P entonces Q. Si no R entonces no Q. Ocurre no R. ¿Qué podemos deducir?",
        options: ["No P", "P", "Q", "R"],
        correctAnswer: 0, // No R -> No Q. P -> Q equiv No Q -> No P. Entonces No P.
        points: 4,
        category: "logica"
    },
    {
        id: 1010,
        text: "¿Qué número falta en la serie lógica? 3, 5 -> 34; 2, 7 -> 53; 4, 3 -> ?",
        options: ["18", "9", "25", "12"],
        correctAnswer: 2, // 3^2 + 5^2 = 9+25=34. 4^2+3^2=16+9=25
        points: 4,
        category: "logica"
    },

    // --- MATEMÁTICAS (10 Questions - NIVEL AVANZADO) ---
    {
        id: 2001,
        text: "Si x² - y² = 20 y x - y = 4, ¿cuál es el valor de x + y?",
        options: ["4", "5", "16", "24"],
        correctAnswer: 1, // (x-y)(x+y)=20 => 4(x+y)=20 => x+y=5
        points: 4,
        category: "matematica"
    },
    {
        id: 2002,
        text: "Un artículo costaba $100. Subió un 20% y luego bajó un 20% sobre el nuevo precio. ¿Cuál es el precio final?",
        options: ["$100", "$96", "$104", "$90"],
        correctAnswer: 1, // 100 -> 120 -> 120 - 24 = 96
        points: 4,
        category: "matematica"
    },
    {
        id: 2003,
        text: "¿Cuál es la probabilidad de sacar un número primo al lanzar un dado de 6 caras?",
        options: ["1/2", "1/3", "2/3", "1/6"],
        correctAnswer: 0, // Primos: 2, 3, 5. (3/6 = 1/2)
        points: 4,
        category: "matematica"
    },
    {
        id: 2004,
        text: "Si f(x) = 2x + 3 y g(x) = x², ¿cuánto es f(g(3))?",
        options: ["15", "21", "18", "81"],
        correctAnswer: 1, // g(3)=9. f(9)=18+3=21
        points: 4,
        category: "matematica"
    },
    {
        id: 2005,
        text: "Resuelve para x: log₂(x) = 5",
        options: ["10", "25", "32", "64"],
        correctAnswer: 2, // 2^5 = 32
        points: 4,
        category: "matematica"
    },
    {
        id: 2006,
        text: "En un triángulo rectángulo, si un cateto mide 3 y la hipotenusa mide 5, ¿cuánto mide el otro cateto?",
        options: ["2", "4", "6", "8"],
        correctAnswer: 1, // 3-4-5 triangle
        points: 4,
        category: "matematica"
    },
    {
        id: 2007,
        text: "La suma de tres números consecutivos es 60. ¿Cuál es el número mayor?",
        options: ["19", "20", "21", "22"],
        correctAnswer: 2, // x + x+1 + x+2 = 60 => 3x+3=60 => 3x=57 => x=19. Mayor = 21.
        points: 4,
        category: "matematica"
    },
    {
        id: 2008,
        text: "¿Cuántas permutaciones posibles hay de las letras de la palabra 'SOL'?",
        options: ["3", "6", "9", "27"],
        correctAnswer: 1, // 3! = 6
        points: 4,
        category: "matematica"
    },
    {
        id: 2009,
        text: "Si el radio de un círculo se duplica, ¿cuántas veces aumenta su área?",
        options: ["2 veces", "3 veces", "4 veces", "8 veces"],
        correctAnswer: 2, // r->2r => A=pi(r^2) -> pi(2r)^2 = 4pi*r^2
        points: 4,
        category: "matematica"
    },
    {
        id: 2010,
        text: "Si 5 máquinas hacen 5 artículos en 5 minutos, ¿cuánto tiempo necesitarán 100 máquinas para hacer 100 artículos?",
        options: ["100 minutos", "5 minutos", "1 minuto", "50 minutos"],
        correctAnswer: 1, // Cada máquina hace 1 artículo en 5 minutos. 100 máquinas harán 100 arts en 5 mins.
        points: 4,
        category: "matematica"
    },

    // --- LENGUAJE (10 Questions - NIVEL AVANZADO) ---
    {
        id: 3001,
        text: "Identifique la oración que está en modo Subjuntivo:",
        options: ["Juan come manzanas.", "Ojalá que llueva café.", "El perro corre rápido.", "Mañana iré al cine."],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3002,
        text: "Sinónimo contextual de 'INEFABLE':",
        options: ["Desagradable", "Indescriptible", "Borrable", "Increíblemente malo"],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3003,
        text: "Señale la palabra parónima de 'APTITUD':",
        options: ["Inteligencia", "Capacidad", "Actitud", "Altitud"],
        correctAnswer: 2,
        points: 4,
        category: "verbal"
    },
    {
        id: 3004,
        text: "¿Cuál es el vicio de dicción en: 'Subir para arriba'?",
        options: ["Cacofonía", "Pleonasmo", "Solecismo", "Barbarismo"],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3005,
        text: "Complete la oración con el conector adecuado: 'No estudió, _______ aprobó el examen.'",
        options: ["por lo tanto", "sin embargo", "debido a que", "entonces"],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3006,
        text: "La palabra 'AÉREO' tiene un hiato. ¿Cuál es la separación silábica correcta?",
        options: ["A-é-re-o", "Aé-re-o", "Aé-reo", "A-é-reo"],
        correctAnswer: 0,
        points: 4,
        category: "verbal"
    },
    {
        id: 3007,
        text: "¿Qué figura literaria se usa en: 'Sus cabellos de oro'?",
        options: ["Símil", "Metáfora", "Hipérbole", "Anáfora"],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3008,
        text: "Antónimo de 'ALTRUISTA':",
        options: ["Generoso", "Egoísta", "Bondadoso", "Idealista"],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3009,
        text: "Elija la corrección ortográfica adecuada:",
        options: ["La desición fue tomada.", "La decisión fue tomada.", "La decición fue tomada.", "La desisión fue tomada."],
        correctAnswer: 1,
        points: 4,
        category: "verbal"
    },
    {
        id: 3010,
        text: "En la frase 'El veloz murciélago hindú comía feliz cardillo y kiwi', la característica especial es que es un:",
        options: ["Palíndromo", "Pangrama", "Oximoron", "Verso libre"],
        correctAnswer: 1, // Contiene todas las letras del alfabeto
        points: 4,
        category: "verbal"
    }
]
