
let images = [];
let camera;

let modeleVisage;
let visages = [];


function preload() {
  images [0] = loadImage('./assets/images/Forme02.gif');
  modeleVisage = ml5.faceMesh({ maxFaces: 2 });
}

function setup() {
  createCanvas(640, 480);
  background(0,0,255);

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

  imageMode(CENTER);
  blendMode(MULTIPLY);
  noStroke();

  for (let i = 0; i < nez.length; i++) {
    let n = nez[i];

    if (i === 0) {
      // First face: image only
      image(images[0], n.x, n.y, 80, 80);
    } else if (i === 1) {
      // Second face: red dot only
      fill(0, 255, 0);
      circle(n.x, n.y, 12);
    }
  }
}

