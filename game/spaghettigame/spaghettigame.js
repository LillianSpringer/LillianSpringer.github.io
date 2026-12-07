var ballx = 300;
var bally = 300;
var ballSize = 40;
var score = 0;
var gameState = "L1";

function preload() {
img1 = loadImage('https://lillianspringer.github.io/game/onemeatball.png');
img2 = loadImage('https://lillianspringer.github.io/game/smallfork.png');
img3 = loadImage('https://lillianspringer.github.io/game/spaghetti.png');
img4 = loadImage('https://lillianspringer.github.io/game/noodles.png');
}

function setup() {
  createCanvas (600, 600);
  textAlign(CENTER);
  textSize(20);
  
} //end of setup========================

function draw() {
  background (img4);
  if(gameState =="L1"){
  levelOne();
  }
  if(gameState == "L2"){
    levelTwo();
  }
  if(gameState == "L3"){
    levelThree();
  }
  
  text(("Score: " + score),width/2,40);
} //end of draw=======================

function levelOne(){
 cursor('https://lillianspringer.github.io/game/smallfork.png');
 
  text("Level 1", width/2,height-20);
  var distToBall = dist(ballx,bally,mouseX,mouseY);
  if(distToBall < ballSize/2){
    ballx = random(width);
    bally = random(height);
    score = score + 1;
}
  if(score>= 10){
    gameState = "L2";
   // background (random(255));
  }
  
  image(img1, ballx, bally, ballSize, ballSize);
 
  
} // end of level 1================================

function levelTwo(){
 cursor('https://lillianspringer.github.io/game/smallfork.png');
  
  background (img4);
  text("Level 2", width/2,height-20);
  var distToBall = dist(ballx,bally,mouseX,mouseY);
  if(distToBall < ballSize/2){
    ballx = random(width);
    bally = random(height);
    score = score + 1;
}
  if(score>15){
    gameState = "L3";
   // background (random(255));
  }
 // line(ballx,bally,mouseX,mouseY);
 //ellipse(ballx,bally, ballSize, ballSize);
 image(img1, ballx, bally, ballSize, ballSize);
  
} // end of level 2==========================================

function levelThree(){
  cursor('https://lillianspringer.github.io/game/smallfork.png');
  
  background(img4);
  text("Level 3", width/2,height-20);
  var distToBall = dist(ballx,bally,mouseX,mouseY);
  if(distToBall < ballSize*2){
    ballx = random(width);
    bally = random(height);
    score = score + 1;
   ;
}
  
  image(img1, ballx, bally, ballSize, ballSize);
 
  if(score>25){
   background (224, 224, 224);
   background(img3);
    text("Enjoy your spaghetti!", width/2,height-20);
  }
} // end of level 3
