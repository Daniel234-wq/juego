// 1. Generamos valores aleatorios para las primeras cartas (entre 1 y 10)
let carta1 =(random() * 10) + 1;
let carta2 =(random() * 10) + 1;
let total = carta1 + carta2;

console.log("Tus primeras dos cartas son: " + carta1 + " y " + carta2);
console.log("Tu total actual es: " + total);

// 2. Llegamos al Turno 3: El momento de la verdad
("¿Quieres una tercera carta? (Escribe 'si' o 'no'): ", (decision) => {
    decision = decision.toLowerCase();
    
    if (decision === "si") {
        let carta3 = (random() * 10) + 1;
        total = total + carta3; // Sumamos la nueva carta
        
        console.log("Tu tercera carta es: " + carta3);
        console.log("Tu total final es: " + total);

        // 3. Evaluamos si ganaste o perdiste
        if (total === 21) {
            console.log("¡BLACKJACK! Ganaste a la perfección. 🏆");
        } else if (total > 21) {
            console.log("Te pasaste de 21. ¡Perdiste! 💀");
        } else {
            console.log("Te plantaste con " + total + ". ¡Nada mal!");
        }

    } else {
        // Si el usuario dijo que 'no'
        console.log("Te plantaste con tus primeras cartas. Tu total es: " + total);
        
        if (total >= 18) {
            console.log("Buena decisión, estabas cerca del límite.");
        } else {
            console.log("podrías haber arriesgado más.");
        }
    }
    
    close();
});
