const currentPlayer = document.querySelector(".currentPlayer");

let selected;
let player = "X";

const positions = [
    ["1","2","3"], 
    ["4","5","6"], 
    ["7","8","9"],
    ["1","4","7"], 
    ["2","5","8"], 
    ["3","6","9"],
    ["1","5","9"], 
    ["3","5","7"]

];

function init() {
    selected = {};
    player = "X";
    currentPlayer.innerHTML = `Vez do jogador: ${player}`;

    document.querySelectorAll(".game button").forEach((button) => {
        button.innerHTML = "";

        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);

        newButton.addEventListener("click", newMove);
    });
}

function newMove(e) {
    const index = e.target.getAttribute("data-i");

    e.target.innerHTML = player;
    e.target.removeEventListener("click", newMove);
    selected[index] = player;

    setTimeout(check, 100);
}

function check() {
    const items = Object.keys(selected).filter(
        key => selected[key] === player
    );

    for (let pos of positions) {
        if (pos.every(item => items.includes(item))) {
            alert(`O jogador '${player}' GANHOU!`);
            init();
            return;
        }
    }

    if (Object.keys(selected).length === 9) {
        alert("EMPATE!");
        init();
        return;
    }

    player = player === "X" ? "O" : "X";
    currentPlayer.innerHTML = `Vez do jogador: ${player}`;
}

init();