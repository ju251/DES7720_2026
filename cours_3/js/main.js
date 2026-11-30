
let font;
let number = 0;

function preload() {

}

function setup() {

    createCanvas(400, 400);
    //background(0);

    setTimeout(showNumber, 2000);
    setInterval(showNumber, 3000);
   
}

function draw() {

    fill(255);
    textFont("Yarndings 20 Charted");
    textSize(100);
    textAlign(CENTER, CENTER);
    //text(number, width/2, height/2);

    //showNumber();

}

function showNumber() {

    background(0);
    text(number, width/2, height/2);
    number = number + 1;

    console.log("wow");

}

function mousePressed() {
}
