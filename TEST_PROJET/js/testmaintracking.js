

let ellipsePosX;
let ellipsePosY; 

let distanceMouseEllipse;
let vitesse;

let abstraitImage;

function preload() {
    //refletImage = loadImage("./assets/images/reflet.jpg"); // ./ = reculer/sortir du dossier actuel
    abstraitImage = loadImage("./assets/images/abstrait.jpg"); // ./ = reculer/sortir du dossier actuel
}

function setup() {    
    createCanvas(640, 640);
    abstraitImage.resize(300, 300);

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

        push();
        noStroke();
        ellipse(ellipsePosX, ellipsePosY, 200);
        pop();

        dessinerMain();

        push();
        noFill();
        stroke(255,10,20,50);
        ellipse(mouseX, mouseY, 25, 75);
        pop();

        image(abstraitImage, 100, 100, 50, 50);

}


function doigtPressed() {
     let sx = constrain(doigtX, 0, abstraitImage.width - 10);
    let sy = constrain(doigtY, 0, abstraitImage.height - 10);
    copy(abstraitImage, sx, sy, 10, 10, doigtX, doigtY, 40, 40);
}


function doigtReleased() {
    background(10, 20, 30, 30);


}