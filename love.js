const button = document.querySelector(".btn");
const resultSection = document.getElementById("result-section");
const resultHeading = document.getElementById("result-heading");
const emoji = document.getElementById("emoji");
const resultText = document.getElementById("result-text");
const form = document.getElementById("form");
const tryAgainBtn = document.getElementById("try-again");

button.addEventListener("click", (event) => {
  event.preventDefault();

  let loveInput1 = document.getElementById("input-1").value.trim();

  let loveInput2 = document.getElementById("input-2").value.trim();

  const random = Math.random() * 100 + 1;

  const floor = Math.floor(random);

  if (floor > 50) {
    resultHeading.textContent = "Congratulations  ";
    emoji.textContent = "❤️";
    resultText.textContent = `${loveInput1} ❤️ ${loveInput2} : Your Match is made in Heaven`;
  } else {
    resultHeading.textContent = "Sorry ";
    emoji.textContent = "💔";
    resultText.textContent = `${loveInput1} 💔 ${loveInput2} : Go Find Your Match`;
  }

  form.classList.add("hidden");
  resultSection.classList.remove("hidden");
});

tryAgainBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  form.classList.remove("hidden");

  document.getElementById("input-1").value = "";
  document.getElementById("input-2").value = "";
});
