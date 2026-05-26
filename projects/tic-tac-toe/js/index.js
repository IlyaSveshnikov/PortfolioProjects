const chooseSound = new Audio('./sounds/choose_mod.mp3');

document.getElementById('multiplayer-btn').addEventListener("click", () => {
  chooseSound.play();
  disappearance();
  setTimeout(() => {location.href = 'game.html?&' + 0;}, 1000);
})

document.getElementById('dash-bot-btn').addEventListener("click", () => {
  chooseSound.play();
  disappearance();
  setTimeout(() => {location.href = 'game.html?&' + 2;}, 1000);
})

document.getElementById('nill-bot-btn').addEventListener("click", () => {
  chooseSound.play();
  disappearance();
  setTimeout(() => {location.href = 'game.html?&' + 1;}, 1000);
})

const disappearance = () => {
  document.body.style.transform = "translateY(100%)";
}

