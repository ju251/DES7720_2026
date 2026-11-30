// DES7720 — EXERCICE 3 — Conditions, animations et sons

let ellipsePosX;
let ellipsePosY; 

let distanceMouseEllipse;
let vitesse;

//son
let osc;
let enveloppe;
let reverb;
let frequency;


// roule 1 fois au début du script         
function setup() {



    createCanvas(640, 640);

    ellipsePosX = width / 2;
    ellipsePosY = height / 2;

    demarrerMain();

    //SETUP SYNTH
    enveloppe = new p5.Envelope();
    reverb = new p5.Reverb(5);
    enveloppe.setADSR(0.05, 1.0, 1.0, 1.0);

    osc = new p5.Oscillator('sawtooth');
    osc.disconnect(); //retirer la sortie directe
    osc.connect(enveloppe); //faire passer le son par l'enveloppe
    reverb.wet(0.5);  //melange : 40% d'effet

    enveloppe.disconnect();
    enveloppe.connect(reverb); 
    osc.amp(0.3); //volume du son
    osc.start();

    background(99, 191, 8);


}

// Dessiner en boucle.
function draw() {
    //background(99, 191, 8, 25);

    distanceMouseEllipse = dist(doigtX, doigtY, ellipsePosX, ellipsePosY);

    //console.log(distsanceMouseEllipse);

    vitesse = map(distanceMouseEllipse, 0, width, 5, 0.001);

    //ellipsePosX = constrain(ellipsePosX, 100, width - 100);
    //ellipsePosY = constrain(ellipsePosY, 100, height - 100);

    if (doigtX > ellipsePosX) {
        ellipsePosX = ellipsePosX - vitesse;
    }
    else if (doigtX < ellipsePosX) {
        ellipsePosX = ellipsePosX + vitesse;
    }

     if (doigtY > ellipsePosY) {
        ellipsePosY = ellipsePosY - vitesse;
    }
    else if (doigtY < ellipsePosY) {
        ellipsePosY = ellipsePosY + vitesse;
    }

    if (pince) {
        ellipsePosX = lerp(ellipsePosX, doigtX, 0.2);
        ellipsePosY = lerp(ellipsePosY, doigtY, 0.2);

        //push();
        //fill(255, 0, 0);
        //rect(0,0, width, height);
        //pop();
    }

    else {

        push();
        fill(255, 0, 0);
        rect(0,0, width, height);
        pop();

    }


noStroke();

    //ellipsePosX = ellipsePosX +1;
    //ellipsePosY = ellipsePosY +1;
ellipse(ellipsePosX, ellipsePosY, 20);


dessinerMain();

}

function mousePressed() {
    //console.log('clik');

}

function mouseReleased() {
    
}

function doigtPressed() {
        frequency = map(distanceMouseEllipse, 0, width, 820, 60);
    osc.freq(frequency);
    enveloppe.play();

}

function doigtReleased() {
    osc.freq(280);
    enveloppe.play();

}


