const surpriseButton = document.querySelector("#surprise-button");
const surpriseMessage = document.querySelector("#surprise-message");
const wishButton = document.querySelector("#wish-button");
const wishResponse = document.querySelector("#wish-response");
const gameResponse = document.querySelector("#game-response");

function showerPetals(count) {
  const flowers = ["🌸", "✿", "♡", "🌷", "✨"];

  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement("span");
    petal.className = "confetti";
    petal.setAttribute("aria-hidden", "true");
    petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.setProperty("--fall-time", `${2.5 + Math.random() * 2.5}s`);
    petal.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    petal.style.fontSize = `${14 + Math.round(Math.random() * 12)}px`;
    document.body.append(petal);
    petal.addEventListener("animationend", () => petal.remove(), { once: true });
  }
}

surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = "Birthday magic delivered! ♡";
  showerPetals(30);
});

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".game-card").forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });

    card.classList.add("is-selected");
    card.setAttribute("aria-pressed", "true");
    gameResponse.textContent = `${card.dataset.game} it is! Your birthday adventure awaits, Princess ♡`;
  });
  card.setAttribute("aria-pressed", "false");
});

wishButton.addEventListener("click", () => {
  wishResponse.hidden = false;
  wishButton.textContent = "Wish sent! ✨";
  showerPetals(45);
});

document.querySelector(".primary-button").addEventListener("click", () => showerPetals(12));
