
let images = [];
let camera;

let modeleVisage;
let visages = [];


function preload() {
  images [0] = loadImage('./assets/images/flower.gif');
  images [1] = loadImage('./assets/images/philosophe.jpg');
  modeleVisage = ml5.faceMesh({ maxFaces: 2 });
}

function setup() {
  createCanvas(640, 480);

  camera = createCapture(VIDEO);
  camera.size(640, 480);
  camera.hide();

  modeleVisage.detectStart(camera, function(resultats) {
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
  let nez = visages.map(function(visage) {
    return versCanevas(visage.keypoints[1]); 
});
 nez.sort(function(a, b) {
    return a.x - b.x;
  });

  imageMode(CENTER);
  noStroke();

  for (let i = 0; i < nez.length; i++) {
    let n = nez[i];


  fill(255, 0, 0);
  circle(n.x, n.y, 12);

  image(images[i], n.x, n.y - 60, 80, 80); // Ajustez la position et la taille selon vos besoins
  } 
}

  
function draw() {
  // ... ton code existant ...
  dessinerVisage();
}

