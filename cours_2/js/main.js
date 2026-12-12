
let images = [];
let camera;

let modeleVisage;
let visages = [];

let etape = "debut";
let pretMilieu = true;

const SEUIL = 150;


function preload() {
  images [0] = loadImage('./assets/images/GreenSun.gif');
  images [1] = loadImage('./assets/images/Combination.png');
  images [2] = loadImage('./assets/images/Background01.jpg');
  images [3] = loadImage('./assets/images/BlueWave.gif');
  modeleVisage = ml5.faceMesh({ maxFaces: 2 });
}

function setup() {
  createCanvas(640, 480);
  //background(124,201,255);
  imageMode(CORNER);
  tint(255, 128);
  image (images[2], 0, 0, width, height,);
  

  camera = createCapture(VIDEO);
  camera.size(640, 480);
  camera.hide();

  modeleVisage.detectStart(camera, function(resultats) {
    visages = resultats;
  });

}

function draw() {
  dessinerVisage();

}

function versCanevas(point) {
  return {
    x: width - point.x * width / camera.width,
    y: point.y * height / camera.height
  };
}

function dessinerVisage() {
  let nez = visages.map(function(visage) {
    return versCanevas(visage.keypoints[1]);
  });

  nez.sort(function(a, b) {
    return a.x - b.x;
  });

  if (etape !== "debut") return;

  imageMode(CENTER);
  //blendMode(BLEND);
  noStroke();

  for (let i = 0; i < nez.length; i++) {
    let n = nez[i];

    if (i === 0) {
      image(images[0], n.x, n.y, 80, 80);
    } else if (i === 1) {
      image(images[3], n.x, n.y, 80, 80);
      //blendMode(BLEND);
      //fill(247, 147, 30);
      //circle(n.x, n.y, 30);
    }
  }

if (nez.length === 2) {
  let d = dist(nez[0].x, nez[0].y, nez[1].x, nez[1].y);

  if (d < SEUIL && pretMilieu) {
    lancerMilieu(nez[0], nez[1]);
}

if (d >= SEUIL * 1.5) {
  pretMilieu = true;
}

}

}

async function lancerMilieu(a, b) {
  etape = "milieu";
  pretMilieu = false;

  let cx = (a.x + b.x) / 2;
  let cy = (a.y + b.y) / 2;

  //blendMode(BLEND);
  imageMode(CENTER);
  image(images[1], cx, cy, 150, 150);

  await attendre(1500);
  etape = "debut";
}

function mousePressed() {
  lancerFin();
}

async function lancerFin() {
  etape = "fin";

  //blendMode(BLEND);
  //background(124, 201, 255);
  imageMode(CORNER);
  image(images[2], 0, 0, width, height);

  await attendre(500);
  etape = "debut";
}

function attendre(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

