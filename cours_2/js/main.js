
let flowerGif;

let modeleVisage;
let visages = [];


function preload() {
  flowerGif = loadImage('./assets/images/flower.gif');
  modelVisage = ml5.faceMesh({ maxFaces: 1 });
}

function setup() {
  createCanvas(640, 640);

  camera = createCapture(VIDEO);
  camera.size(640, 480);
  camera.hide();

  modelVisage.detectStart(camera, function(resultats) {
    visages = resultats;
  });
}

function draw() {
  background(0);
  dessinerVisage();
}

function versCanevas(point) {
  return {
    x: width - point.x * width / camera.width,
    y: point.y * height / camera.height
  };
}

function dessinerVisage() {
  if (visages.length === 0) return;

  let points = visages[0].keypoints.map(versCanevas); 
  let nez = points[1]; // Le bout du nez (point 1)

  noStroke();
  fill(255, 0, 0);
  circle(nez.x, nez.y, 12);

  imageMode(CENTER);
  blendMode(LIGHTEST);
  image(flowerGif, nez.x, nez.y - 60, 80, 80); // Ajustez la position et la taille selon vos besoins
  };


  
function draw() {
  // ... ton code existant ...
  dessinerVisage();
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

  pop();
}
