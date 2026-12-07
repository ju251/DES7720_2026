
let font;
//let number = 0;
let points;


//function preload() {


async function setup() {

    createCanvas(400, 400);
    //background(0);

    //setTimeout(showNumber, 2000);
    //setInterval(showNumber, 3000);
   
    font = await loadFont("./assets/fonts/Yarndings20Charted-Regular.ttf");
   textSize(100);
   textFont("Yarndings 20 Charted");
   textAlign(CENTER, CENTER);
   fill(0);
   points = font.textToPoints("Hello World", width/2, height/2, {sampleFactor: 0.2});
   console.log(points);
}

function draw() {

    background(255);

    //fill(255);
    //textFont("Yarndings 20 Charted");
    //textSize(100);
   // textAlign(CENTER, CENTER);
    //text(number, width/2, height/2);

    //showNumber();
    clear();

    for (let p of points) {
        let d = dist(mouseX, mouseY, p.x, p.y);
        ellipseSize = map(d, 0, 100, 3, 10);
       ellipse(p.x, p.y, ellipseSize);
    };

};



//function showNumber() {

    //background(0);
   // text(number, width/2, height/2);
   // number = number + 1;

   // console.log("wow");

//}

//function mousePressed() {
//}
