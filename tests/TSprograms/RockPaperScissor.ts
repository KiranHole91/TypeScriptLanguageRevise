function rockPaperScissor(player: string, computer: string): string {
    if (player === computer) {
        return "Draw";
    } else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "Player wins";
    } else {
        return "Computer wins";
    }
}

let computer = "scissors";

for (let player of ["rock", "paper", "scissors"]) {
    console.log(`Player : ${player} | Computer : ${computer} => ${rockPaperScissor(player, computer)}`);
}
