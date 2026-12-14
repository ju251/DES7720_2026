let images = [];
let camera;

let modeleVisage;
let visages = [];

let etape = "debut";
let pretMilieu = true;

const SEUIL = 200;

//detection téléphone
let detecteur;
let telephones = [];

//claude
const FORCE = 1.06; 
//

function preload() {
  images[0] = loadImage('./assets/images/GreenSun.gif');
  images[1] = loadImage('./assets/images/Combination.png');
  images[2] = loadImage('./assets/images/Background01.jpg');
  images[3] = loadImage('./assets/images/BlueWave.gif');
  modeleVisage = ml5.faceMesh({ maxFaces: 2 });
}

function setup() {
  createCanvas(640, 480);
  pixelDensity(1); // AVANT de dessiner : pixelDensity() efface le canevas

  imageMode(CORNER);
  tint(255, 128);
  image(images[2], 0, 0, width, height);

  camera = createCapture(VIDEO);
  camera.size(640, 480);
  camera.hide();

  modeleVisage.detectStart(camera, function(resultats) {
    visages = resultats;
  });

  //detection téléphone (une fois la caméra créée)
  cocoSsd.load().then(function(modele) {
    detecteur = modele;
    detecterTelephones();
  });
}

function draw() {
  liquifierTelephones(); 
  dessinerVisage();      
}

async function detecterTelephones() {
  try {
    let resultats = await detecteur.detect(camera.elt);
    telephones = resultats.filter(r => r.class === "cell phone" && r.score > 0.4);
  } catch (e) {

  }
  setTimeout(detecterTelephones, 100); 
}

//Claude
function liquifierTelephones() {
  let vw = camera.elt.videoWidth || 640;
  let vh = camera.elt.videoHeight || 480;

  for (let t of telephones) {
    let [x, y, w, h] = t.bbox;
   
    let sx = width - (x + w) * width / vw;
    let sy = y * height / vh;
    let sw = w * width / vw;
    let sh = h * height / vh;

  
    let cx = sx + sw / 2;
    let cy = sy + sh / 2;
    let r = floor(max(sw, sh) * 0.6);
    let x0 = floor(cx - r);
    let y0 = floor(cy - r);
    let taille = r * 2;

    let zone = get(x0, y0, taille, taille); 
    zone.loadPixels();
    let sortie = createImage(taille, taille);
    sortie.loadPixels();

    for (let py = 0; py < taille; py++) {
      for (let px = 0; px < taille; px++) {
        let dx = px - r;
        let dy = py - r;
        let d = sqrt(dx * dx + dy * dy) / r; 

        let srcX = px;
        let srcY = py;
        if (d > 0 && d < 1) {
          let f = pow(d, FORCE) / d;
          srcX = r + dx * f;
          srcY = r + dy * f;
        }

        let i = (py * taille + px) * 4;
        let j = (floor(srcY) * taille + floor(srcX)) * 4;
        sortie.pixels[i]     = zone.pixels[j];
        sortie.pixels[i + 1] = zone.pixels[j + 1];
        sortie.pixels[i + 2] = zone.pixels[j + 2];
        sortie.pixels[i + 3] = zone.pixels[j + 3];
      }
    }
    sortie.updatePixels();

    push();
    noTint();          
    imageMode(CORNER);
    image(sortie, x0, y0);
    pop();
  }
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
  noStroke();

  for (let i = 0; i < nez.length; i++) {
    let n = nez[i];

    if (i === 0) {
      image(images[0], n.x, n.y, 80, 80);
    } else if (i === 1) {
      image(images[3], n.x, n.y, 80, 80);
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