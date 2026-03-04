// ============================================
// 🎯 QUIZ DE 3 PREGUNTAS - CASINO GAMES 🎯
// ============================================

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== 🎯 BIENVENIDO AL QUIZ 🎯 ===");
console.log("Responde las siguientes preguntas:");
console.log("-----------------------------------");

// Variables para el puntaje
let puntaje = 0;
const preguntas = [
    {
        pregunta: "1. ¿Cuál es el juego de casino más popular del mundo?",
        opciones: ["a) Poker", "b) Blackjack", "c) Ruleta", "d) Tragamedas"],
        respuesta: "b"
    },
    {
        pregunta: "2. ¿Cuántas cartas tiene una baraja estándar?",
        opciones: ["a) 48 cartas", "b) 50 cartas", "c) 52 cartas", "d) 54 cartas"],
        respuesta: "c"
    },
    {
        pregunta: "3. ¿En qué juego lanzas dos dados?",
        opciones: ["a) Blackjack", "b) Póker", "c) Craps", "d) Ruleta"],
        respuesta: "c"
    }
];


// Función para realizar el quiz 
function realizarQuiz() {
    let i = 0;
    
    function siguientePregunta() {
        if (i < preguntas) {
            hacerPregunta(preguntas[i].pregunta, preguntas[i].opciones, (respuesta) => {
                if (respuesta && respuesta() === preguntas[i].respuesta) {
                    console.log("✅ ¡Correcto! La respuesta era: " + preguntas[i].respuesta);
                    puntaje++;
                } else {
                    console.log("❌ Incorrecto. La respuesta correcta era: " + preguntas[i].respuesta);
                }
                i++;
                siguientePregunta();
            });
        } else {
            // Resultado final
            console.log("🎯 Tu puntaje final es: " + puntaje + "/3");
            
            // Mensaje según el puntaje
            const mensajes = [
                "💀 ¡Mejor suerte la próxima vez!",  // 0
                "😅 ¡Intenta de nuevo!",   // 1
                "👏 ¡Muy bien! ¡Buen conocimiento del casino!", // 2
                "🏆 ¡Perfecto! ¡Eres un experto del casino!"  // 3
            ];
            console.log(mensajes[puntaje]);
            rl.close();
        }
    }
    
    siguientePregunta();
}
