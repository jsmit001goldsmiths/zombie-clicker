var horde;
let shovel, isGame;

function preload() {
  shovel = loadImage("/assets/shovel.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  textAlign(CENTER);
  

  //create a new horde and add zombies
  horde = new Horde();
  horde.addZombies(7);
  
  isGame = false;
}

function draw() {
  background(77, 112, 107);
  
  if (isGame) {
    noCursor();
    this.horde.drawZombies();
    //the cursor
    image(shovel, mouseX, mouseY, 70, 70);
    text("Damage Taken: " + horde.strength + "/5", windowWidth/2, 40);
    text("Do not let the Zombies reach the right side of the screen!", windowWidth/2, 20);
  } else {
    startMenu();
  }
  
   let isGameOver = horde.checkLocation();
  
  if (isGameOver) {
    isGame = false;
  } 
 
}


function mousePressed(){
  horde.checkClick();
}


function startMenu() {
  //info text
  text("Welcome to Zombie Horde. Press Enter to begin", windowWidth/2, windowHeight/2);
  text("Zombie Types:\nPurple = Regular\nOrange = Strong\nBlue = Fast", windowWidth/2, windowHeight/2 + 30);
  
  if (keyIsPressed && keyCode == ENTER) {
    isGame = true;
  }
  
}
