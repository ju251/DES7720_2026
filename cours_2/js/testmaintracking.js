

let ellipsePosX;
let ellipsePosY; 

let distanceMouseEllipse;
let vitesse;

function setup() {
createCanvas(640, 640);

    ellipsePosX = width / 2;
    ellipsePosY = height / 2;

    demarrerMain();

    background(99, 191, 8);

}

function draw() {

    if (pince) {

        ellipsePosX = lerp(ellipsePosX, doigtX, 0.2);
        ellipsePosY = lerp(ellipsePosY, doigtY, 0.2);
        

        push();
        fill(255, 0, 0);
        rect(0,0, width, height);
        pop();
    }
 ellipse(ellipsePosX, ellipsePosY, 20); 

}
