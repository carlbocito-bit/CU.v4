let health = 20;
let ap = 6;
let currentTurn = "You";

const startingAttributes = {
  might: 3,
  speed: 4,
  resolve: 3,
  focus: 4,
  influence: 2
};

let attributes = { ...startingAttributes };

function setText(id, value) {
  document.getElementById(id).innerText = value;
}

function changeHealth(amount) {
  health += amount;
  if (health < 0) health = 0;
  setText("health", health);
}

function changeAP(amount) {
  ap += amount;
  if (ap < 0) ap = 0;
  setText("ap", ap);
}

function changeAttribute(attribute, amount) {
  attributes[attribute] += amount;

  if (attributes[attribute] < 0) {
    attributes[attribute] = 0;
  }

  setText(attribute, attributes[attribute]);
}

function rollAttribute(attribute) {
  const roll = Math.floor(Math.random() * 20) + 1;
  const bonus = attributes[attribute];
  const total = roll + bonus;
  const name = attribute.charAt(0).toUpperCase() + attribute.slice(1);

  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.classList.remove("nat20", "nat1");

  if (roll === 20) {
    resultBox.classList.add("nat20");
    resultBox.innerText = "NAT 20! " + name + " Total: " + total;
  } else if (roll === 1) {
    resultBox.classList.add("nat1");
    resultBox.innerText = "NAT 1! " + name + " Total: " + total;
  } else {
    resultBox.innerText = name + " Total: " + total;
  }

  formulaBox.innerText = "d20 roll " + roll + " + " + name + " " + bonus + " = " + total;
}

function endTurn() {
  currentTurn = currentTurn === "You" ? "Opponent" : "You";
  setText("turnText", "Current Turn: " + currentTurn);
}

function resetGame() {
  health = 20;
  ap = 6;
  currentTurn = "You";
  attributes = { ...startingAttributes };

  setText("health", health);
  setText("ap", ap);
  setText("turnText", "Current Turn: " + currentTurn);

  for (const attribute in attributes) {
    setText(attribute, attributes[attribute]);
  }

  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");
  resultBox.classList.remove("nat20", "nat1");
  resultBox.innerText = "Select an attribute to roll.";
  formulaBox.innerText = "d20 + attribute = total";
}

function newGame() {
  resetGame();
}
