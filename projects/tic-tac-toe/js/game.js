class GameField {

  constructor(gameMode) {
    this.gameMode = gameMode; // 0: multiplayer; 1: you - dash, bot - nill; 2: you - nill, bot - dash
    this.nextPlayer = 2;
    this.gameInfo = document.getElementById('game-info');
    this.nextPlayerSpan = document.getElementById('next-player');
    this.allCells = document.querySelectorAll('.cell');
    this.pp = [
      0, 0, 0,
      0, 0, 0,
      0, 0, 0,
    ] // players positions, 1 - x, 2 - o 
    this.lines = [
      '012', '345', '678', '036', '147', '258', '048', '246'
    ]

    this.red = "rgb(187, 0, 0)";
    this.blue = "rgb(0, 98, 161)";

    this.isWinner = false;
    this.tapSound = new Audio('./sounds/tap_on_cell.mp3');
    this.gameEndWithWinnerSound = new Audio('./sounds/game_end.mp3');
    this.drawSound = new Audio('./sounds/draw.mp3');
  }

  multiplayerGame() {
    this.setNextPlayer();

    this.allCells.forEach((cell, id) => {
      cell.addEventListener("click", () => {
        if (!this.isWinner && cell.classList.length === 1) {
          this.drawPlayer(cell);
          this.playTapSound();
          this.pp[id] = this.nextPlayer === 2 ? 1 : 2;
          this.checkWinner();
        }
      });
    })
  }

  gameWithBot(bot, player) {
    if (bot === 2) this.setNextPlayer();
    else {
      this.setNextPlayer();
      setTimeout(() => this.computerMove(bot, player), 1000);
    }

    this.allCells.forEach((cell, id) => {
      cell.addEventListener("click", () => {
        if (!this.isWinner && cell.classList.length === 1) {
          this.drawPlayer(cell);
          this.playTapSound();
          this.pp[id] = player;
          this.checkWinner();
          if (!this.isWinner) setTimeout(() => this.computerMove(bot, player), 500);
        }
      });
    })
  }

  computerMove(bot, player) {
    const checkLine = (withWhom) => {
      let lineCells, line;
      for (let i = 0; i < 8; i++) {
        line = this.lines[i];
        lineCells = [this.pp[line[0]], this.pp[line[1]], this.pp[line[2]]]
        if (lineCells.filter(el => el === withWhom).length == 2 && lineCells.indexOf(0) !== -1) {
          this.drawPlayer(this.allCells[line[lineCells.indexOf(0)]]);
          this.playTapSound();
          this.pp[line[lineCells.indexOf(0)]] = bot;
          this.checkWinner();
          return true;
        }
      }
      return false;
    }

    if (checkLine(bot)) return;
    if (checkLine(player)) return;

    const freeIndeces = [];
    for (let i = 0; i < 9; i++) {
      if (this.pp[i] === 0) freeIndeces.push(i);
    }
    const randomIndex = Math.floor(Math.random() * (freeIndeces.length - 1));
    this.drawPlayer(this.allCells[freeIndeces[randomIndex]]);
    this.playTapSound();
    this.pp[freeIndeces[randomIndex]] = bot;
    this.checkWinner();
  }

  startGame() {
    if (this.gameMode === 0) this.multiplayerGame();
    else if (this.gameMode === 1) this.gameWithBot(2, 1);
    else this.gameWithBot(1, 2);
  }

  finishGame(winner, lineId) {
    const markWinner = () => {
      const winnerClass = winner === "DASH" ? 'x-lighted' : 'o-lighted';
      const winnedCells = []
      for (let i = 0; i < 3; i++) {
        winnedCells.push(this.allCells[this.lines[lineId][i]]);
      }
      setTimeout(() => {winnedCells.forEach(cell => {cell.style.opacity = 0})}, 500);
      setTimeout(() => {winnedCells.forEach(cell => {cell.classList = 'cell ' + winnerClass})}, 1000);
      setTimeout(() => {winnedCells.forEach(cell => {cell.style.opacity = 1})}, 1000);
    }

    const animateStatus = (text) => {
      this.gameInfo.style.opacity = 0;
      setTimeout(() => {
        this.gameInfo.innerHTML = text;
      }, 250);
      setTimeout(() => {
        this.gameInfo.style.opacity = 1;
      }, 250);
    }

    if (winner === "DRAW") {
      this.drawSound.play();
      animateStatus('DRAW . . .')
    }
    else {
      markWinner();
      this.gameEndWithWinnerSound.play();
      this.isWinner = true;
      animateStatus(`<span style="color: ${winner === "DASH" ? this.red : this.blue}">${winner}</span> IS THE WINNER !`);
    }
  }

  setNextPlayer() {
    if (this.nextPlayer == 2) {
      this.nextPlayer = 1;
      this.nextPlayerSpan.style.opacity = 0;
      setTimeout(() => {
         this.nextPlayerSpan.innerHTML = "DASH";
         this.nextPlayerSpan.style.color = this.red;
      }, 250)
      setTimeout(() => {
        this.nextPlayerSpan.style.opacity = 1;
      }, 250)
      
    }
    else {
      this.nextPlayer = 2;
      this.nextPlayerSpan.style.opacity = 0;
      setTimeout(() => {
         this.nextPlayerSpan.innerHTML = "NILL";
         this.nextPlayerSpan.style.color = this.blue;
      }, 250)
      setTimeout(() => {
        this.nextPlayerSpan.style.opacity = 1;
      }, 250)
    }
  }

  playTapSound() {
    this.tapSound.currentTime = 0; this.tapSound.play();
  }

  drawPlayer(cell) {
    if (cell.classList.length === 1) {
      if (this.nextPlayer === 1) {
        cell.classList.add('x')
      }
      else {
        cell.classList.add('o')
      }
    }
    this.setNextPlayer();
  }

  checkWinner() {
    let mult;
    this.lines.forEach((line, id) => {
      mult = this.pp[line[0]]*this.pp[line[1]]*this.pp[line[2]];
      if (mult === 8) {
        this.finishGame("NILL", id)
      }
      if (mult === 1) {
        this.finishGame("DASH", id)
      }
    })

    if (this.pp.indexOf(0) === -1 && !this.isWinner) {
      this.finishGame("DRAW");
    }

  }
}

// coming back ---------------------------------------------------------
const chooseSound = new Audio('./sounds/choose_mod.mp3');
const disappearance = () => {
  document.body.style.transform = "translateY(100%)";
}
const goToMenu = () => {
  chooseSound.play();
  disappearance();
  setTimeout(() => {location.href = 'index.html';}, 1000);
}
document.getElementById('back-btn').addEventListener('click', () => {
  goToMenu();
})
// ---------------------------------------------------------------------

const mode = Number(decodeURIComponent(location.search.substr(1)).split('&')[1][0]);
let field = new GameField(mode);
field.startGame();