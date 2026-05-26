const dialogWindow = document.getElementById('gameInfo');
dialogWindow.style.top = (document.body.offsetHeight / 2) - (dialogWindow.offsetHeight / 2) + "px";

const dialogBtn = document.getElementById('dialogBtn');
dialogBtn.addEventListener("click", () => {
  runGame();
  dialogWindow.close();
})

function runGame() {
  // generate item
  const itemSize = 50; let n = 0; const gotAudio = new Audio("audioes/got.mp3")
  function generateItem() {
    const rnd_top = Math.ceil(Math.random() * document.body.offsetHeight);
    let rnd_left = Math.ceil(Math.random() * document.body.offsetWidth);

    const item = document.createElement('div');
    item.className = 'item';
    item.style.top = rnd_top + 'px';
    item.style.left = rnd_left + 'px';
    document.body.append(item); 
    n++;

    function checkCollision() {
      if ((rnd_left <= LEFT + SIZE 
        && rnd_top <= TOP + SIZE 
        && rnd_left >= LEFT
        && rnd_top >= TOP)
        ||
        (rnd_left + itemSize <= LEFT + SIZE 
        && rnd_top + itemSize <= TOP + SIZE 
        && rnd_left + itemSize >= LEFT
        && rnd_top + itemSize >= TOP)) {
          gotAudio.currentTime = 0;
          gotAudio.play();
          item.remove();
          rise();
          clearInterval(intervalId);
        }
    }
    let intervalId = setInterval(checkCollision, 1);
  }
  const itemGenerator = setInterval(generateItem, 1500);

  // generate bombs
  n = 0; 
  const failAudio = new Audio("audioes/fail.mp3");
  let generatingBombSpeed = 2000;
  function generate_bomb() {
    const rnd_top = Math.ceil(Math.random() * document.body.offsetHeight);
    let left = document.body.offsetWidth;

    const bomb = document.createElement('div');
    bomb.className = 'bomb'; bomb.id = 'bomb' + n;
    bomb.style.top = rnd_top + 'px';
    document.body.append(bomb); 
    n++;

    function move_bomb() {
      left -= 1;
      bomb.style.left = left + 'px';

      if (left <= LEFT + SIZE 
        && rnd_top <= TOP + SIZE 
        && left >= LEFT
        && rnd_top >= TOP) {
          failAudio.play();
          clearInterval(intervalId);
          clearInterval(itemGenerator);
          clearInterval(bombsGenerator);
          stopMoving();
          const resInfo  = document.getElementById('resInfo');
          resInfo.innerHTML = "You could escape " + score + " people.";
          resInfo.show();
          resInfo.style.top = (document.body.offsetHeight / 2) - (resInfo.offsetHeight / 2) + "px";
          document.addEventListener("click", () => location.reload());
        }
      if (left === 0) {
        clearInterval(intervalId);
        bomb.remove();
      }
    }
    let intervalId = setInterval(move_bomb, 1);

    generatingBombSpeed += 10;
  }
  const bombsGenerator = setInterval(generate_bomb, generatingBombSpeed);

  // main variable
  const player = document.getElementById("player");
  let TOP = 0, LEFT = 0, SIZE = 80; 
  const STEP = 1.5;


  // keyboard pressed buttons handler
  let nn = 0;
  document.addEventListener("click", (e) => {
    stopMoving(); 
    nn++;
    if (nn === 1) {
      startMoving('r');
    } 
    if (nn === 2) {
      startMoving('d');
    } 
    if (nn === 3) {
      startMoving('l');
    } 
    if (nn === 4) {
      startMoving('t'); 
      nn = 0;
    } 
  })

  document.addEventListener("keydown", (e) => {
    if (e.code == "KeyW") startMoving('t');
    if (e.code == "KeyS") startMoving('d');
    if (e.code === "KeyD") startMoving('r');
    if (e.code == "KeyA") startMoving('l');
  })
  
  let score = 0;
  const scoreSpan = document.getElementById("score");
  function rise() {
    score++;
    scoreSpan.innerHTML = score;
  }

  // manage moving 
  let moveInterval; 
  const changingDelay = 1;
  function startMoving(t) {
    stopMoving(); 
    if (!moveInterval) {
      if (t === 'r') {
        moveInterval = setInterval(moveObjectToRight, changingDelay);
        player.style.backgroundImage = "url(skins/player_right.png)";
      } 
      if (t === 'l') {
        moveInterval = setInterval(moveObjectToLeft, changingDelay);
        player.style.backgroundImage = "url(skins/player_left.png)";
      } 
      if (t === 't') {
        moveInterval = setInterval(moveObjectToTop, changingDelay);
        player.style.backgroundImage = "url(skins/player_top.png)";
      } 
      if (t === 'd') {
        moveInterval = setInterval(moveObjectToDown, changingDelay);
        player.style.backgroundImage = "url(skins/player_down.png)";
      } 
    }
  }

  function stopMoving() { 
    clearInterval(moveInterval);
    moveInterval = null;
  }

  // moving functions
  function moveObjectToLeft() {
    if (LEFT - STEP >= 0) {
      LEFT -= STEP;
      player.style.left = LEFT + 'px';
    }
  }

  function moveObjectToRight() {
    if (LEFT + STEP <= document.body.offsetWidth - SIZE) {
      LEFT += STEP;
      player.style.left = LEFT + 'px';
    }
  }

  function moveObjectToTop() {
    if (TOP - STEP >= 0) {
      TOP -= STEP;
      player.style.top = TOP + 'px';
    }
  }

  function moveObjectToDown() {
    if (TOP + STEP <= document.body.offsetHeight - SIZE) {
      TOP += STEP;
      player.style.top = TOP + 'px';
    }
  }
}




