let x, y, d, r, g, b, xDir, yDir, speed, colorAdj;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = random(width);
  y = random(height);
  d = random(10,100);

  r = 150;
  g = 10;
  b = 70;
  
  xDir = random(-1,1);
  yDir = random(-1,1);

  speed = 1;

  angle = 0;
  aSpeed = 1;

}

function draw() {
  background(230,106,100,30);

  r = sinMap(10,255);
  g = sinMap(10,255);
  b = sinMap(10,255);

  for(i=0;i<50;i++){
    d = i;
    display(r,g,b);
    KeepInCanvas();
    update(speed);

    angle += aSpeed;
  }


// display(r,g,b);
// KeepInCanvas();
// update(speed);

// angle += aSpeed;


/*keep the ball inside the frame
 if ((x > width)||(x < 0)){
   xDir =-xDir;
 }
 if((y > height)||(y < 0)){
   yDir =-yDir;
}
x += xDir*speed;
y += yDir*speed;
*/

}

//////my functions//////

function display(cR, cG, cB){
  print(d)
  fill(cR,cG,cB);
  circle(x,y,d);
  fill(cR+20,cG+10,cB+70);
  circle(x,y,d);

}

function KeepInCanvas()
{
  //keep the ball inside the frame
if ((x > width)||(x < 0)){
  xDir =-xDir;
}
if((y > height)||(y < 0)){
  yDir =-yDir;
}

}

function update(s){

x += xDir*s;
y += yDir*s;

}

function sinMap(start2,stop2){
  
  let myMap;

  myMap = map(sin(angle),-1,1,start2,stop2);

  return myMap;


}