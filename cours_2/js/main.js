
let flowerGif;
let cameraMain;
let modeleMain;
let mains = [];
let connexions = [];
let modeleVisage;
let visages = [];

let pince = false;
let doigtX = 0;
let doigtY = 0;
let mainVisible = false;

let handPose;
let predictions = [];
let img;

function preload() {
  flowerGif = loadImage('./assets/images/flower.gif');
}

function demarrerMain() {
  doigtX = width / 2;
  doigtY = height / 2;

  cameraMain = createCapture(VIDEO, function() {
    // Modèle des mains
    modeleMain = ml5.handPose({ maxHands: 1 }, function() {
      connexions = modeleMain.getConnections();
      modeleMain.detectStart(cameraMain, function(resultats) {
        mains = resultats;
      });
    });
        // Modèle du visage
    modeleVisage = ml5.faceMesh({ maxFaces: 1 }, function() {
      modeleVisage.detectStart(cameraMain, function(resultats) {
        visages = resultats;
      });
    });
  });

  cameraMain.size(640, 480);
  cameraMain.hide();
}

function dessinerVisage() {
  if (visages.length === 0) return;

  let points = visages[0].keypoints.map(function(point) {
    return {
      x: width - point.x * width / cameraMain.width,
      y: point.y * height / cameraMain.height
    };
  });

  push();
  noStroke();

  // Petits points sur tout le visage
  fill(255, 150);
  for (let point of points) {
    circle(point.x, point.y, 3);
  }

  // Le bout du nez (point 1)
  fill(255, 0, 0);
  circle(points[1].x, points[1].y, 12);

  pop();
}
function draw() {
  // ... ton code existant ...
  dessinerVisage();
  dessinerMain();
}

function dessinerMain() {
  mainVisible = mains.length > 0;
  if (!mainVisible) return;

  // Adapter les points au canevas, en miroir.
  let points = mains[0].keypoints.map(function(point) {
    return {
      x: width - point.x * width / cameraMain.width,
      y: point.y * height / cameraMain.height
    };
  });

  doigtX = points[8].x;
  doigtY = points[8].y;

  // Distance entre le pouce et l’index.
  let distanceDoigts = dist(
    points[4].x, points[4].y,
    points[8].x, points[8].y
  );

  if (distanceDoigts < 30 && !pince) {
    pince = true;
    doigtPressed();
  }
  else if (distanceDoigts > 45 && pince) {
    pince = false;
    doigtReleased();
  }
  

  push();

  // Lignes entre les articulations.
  //stroke(0, 255, 0);
  //strokeWeight(2);

  //for (let connexion of connexions) {
    //let a = points[connexion[0]];
    //let b = points[connexion[1]];
    //line(a.x, a.y, b.x, b.y);
  //}

  // Points blancs sur les articulations.
  //noStroke();
  //fill(255);

  //for (let point of points) {
    //circle(point.x, point.y, 8);
  //}

  // Jaune si la pince est fermée, rouge sinon.
  if (pince) {
    image(flowerGif, doigtX - 32, doigtY - 32, 64, 64);
  }
  else {
    fill(0, 0, 255);
  }

  circle(doigtX, doigtY, 16);

  pop();
}
