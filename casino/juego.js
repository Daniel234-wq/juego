console.log("--- 🎲 INICIA EL JUEGO: PAGA 7 🎲 ---");

// --- TURNO DEL JUGADOR 1 ---
console.log("👉 Turno del JUGADOR 1:");
let d1_j1 = (random() * 6) + 1;
let d2_j1 = (random() * 6) + 1;
let sumaJ1 = d1_j1 + d2_j1;

console.log("Dados: " + d1_j1 + " + " + d2_j1 + " = " + sumaJ1);

if (sumaJ1 === 7) {
    console.log("💀 ¡JUGADOR 1 SACÓ 7! Te toca PAGAR. 💸");
    console.log("--- FIN DEL JUEGO ---");
} else {
    console.log("✅ Jugador 1 se salva. ¡Le toca al JUGADOR 2!");
    console.log("-----------------------------------------");

    // --- TURNO DEL JUGADOR 2 (Solo ocurre si J1 se salvó) ---
    let d1_j2 =(random() * 6) + 1;
    let d2_j2 =(random() * 6) + 1;
    let sumaJ2 = d1_j2 + d2_j2;

    console.log("👉 Turno del JUGADOR 2:");
    console.log("Dados: " + d1_j2 + " + " + d2_j2 + " = " + sumaJ2);

    if (sumaJ2 === 7) {
        console.log("💀 ¡JUGADOR 2 SACÓ 7! Te toca PAGAR. 💸");
        console.log("--- FIN DEL JUEGO ---");
    } else {
        console.log("✅ Jugador 2 se salva. ¡Nadie pagó esta ronda! 🍀");
    }
}