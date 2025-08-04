const words = ["totebag", "esternocleidomastoideo", "tina", "ornitorrinco", "pescado", "cartuchera", "parangaricutirimicuaro"];

let currentWord = "";
let correctCount = 0;
let incorrectCount = 0;

const scrambledWord = document.getElementById("scrambled-word");
const input = document.getElementById("user-input");
const messageDiv = document.getElementById("message");
const correctCountDiv = document.getElementById("correct-count");
const incorrectCountDiv = document.getElementById("incorrect-count");

function shuffleWord(word) { // desordenar las letras
  return word
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}

// Fisher-Yates
// function shuffleWord(word) {
//   const arr = word.split("");
//   for (let i = arr.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [arr[i], arr[j]] = [arr[j], arr[i]];
//   }
//   return arr.join("");
// }


document.getElementById("check-button").addEventListener("click", () => {
  const userAnswer = input.value.trim().toLowerCase(); // obtener la respuesta del usuario, eliminar espacios y pasar a minúsculas

  if (userAnswer === currentWord) {
    messageDiv.textContent = "🎉 ¡Correcto!";
    correctCount++;
    correctCountDiv.textContent = correctCount;
  } else {
    messageDiv.textContent = "❌ Inténtalo de nuevo!";
    incorrectCount++;
    incorrectCountDiv.textContent = incorrectCount;
  }
});

function pickNewWord() {
  const word = words[Math.floor(Math.random() * words.length)];
  currentWord = word; // guardar la palabra actual en un string
  scrambledWord.textContent = shuffleWord(word); //Le mando la palabra actual a la función de desordenar y la muestro en el HTML
  input.value = ""; // limpiar el input
  input.focus(); // poner el foco en el input
  messageDiv.textContent = ""; // limpiar el mensaje
}

document.getElementById("random-button").addEventListener("click", pickNewWord);

window.addEventListener("load", pickNewWord); // Iniciar con una palabra al recargar la página

let randomNumber = words [math.floor(math.random()* words.length)]
