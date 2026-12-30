import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


const scene = new THREE.Scene();

scene.background = new THREE.Color(0x111122);


// Camera
const camera = new THREE.PerspectiveCamera(
45,
innerWidth / innerHeight,
0.1,
100
);

camera.position.set(0,1,7);


// Renderer
const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
innerWidth,
innerHeight
);

document.body.appendChild(renderer.domElement);


// Lights
scene.add(
new THREE.AmbientLight(
0xffffff,
1
)
);

const light = new THREE.PointLight(
0xffffff,
4
);

light.position.set(3,5,5);

scene.add(light);


// =================
// CAT 🐱
// =================

const cat = new THREE.Group();

const white = new THREE.MeshStandardMaterial({
color:0xffffff
});

const dark = new THREE.MeshStandardMaterial({
color:0x111111
});


// Body
const body = new THREE.Mesh(
new THREE.SphereGeometry(1,32,32),
white
);

body.scale.set(1,1.3,0.8);
body.position.set(-1,-1,0);

cat.add(body);


// Head
const head = new THREE.Mesh(
new THREE.SphereGeometry(0.75,32,32),
white
);

head.position.set(-1,0.5,0);

cat.add(head);


// Ears
for(let x of [-1.35,-0.65]){

const ear = new THREE.Mesh(
new THREE.ConeGeometry(0.25,0.5,32),
white
);

ear.position.set(x,1.1,0);

cat.add(ear);

}


// Eyes
for(let x of [-1.25,-0.75]){

const eye = new THREE.Mesh(
new THREE.SphereGeometry(0.08,16,16),
dark
);

eye.position.set(x,0.55,-0.65);

cat.add(eye);

}


scene.add(cat);



// =================
// ROSE 🌹
// =================

const rose = new THREE.Group();


// Stem

const stem = new THREE.Mesh(
new THREE.CylinderGeometry(
0.06,
0.1,
2,
20
),

new THREE.MeshStandardMaterial({
color:0x087a20
})
);

stem.position.set(1.5,-1.8,0);

rose.add(stem);



// Petals

for(let i=0;i<25;i++){

const petal = new THREE.Mesh(

new THREE.SphereGeometry(
0.35,
24,
24
),

new THREE.MeshStandardMaterial({
color:0xff0033
})

);


let a=i*Math.PI*2/25;


petal.position.set(
1.5+Math.cos(a)*0.35,
-0.8,
Math.sin(a)*0.35
);


petal.scale.set(
0.6,
1,
0.25
);


rose.add(petal);

}


// Center

const center = new THREE.Mesh(
new THREE.SphereGeometry(
0.15,
20,
20
),

new THREE.MeshStandardMaterial({
color:0xffcc00
})
);

center.position.set(1.5,-0.8,0);

rose.add(center);


scene.add(rose);



// Animation

function animate(){

requestAnimationFrame(animate);


cat.rotation.y =
Math.sin(Date.now()*0.001)*0.1;


rose.rotation.y +=0.005;


camera.lookAt(0,0,0);


renderer.render(
scene,
camera
);

}


animate();



// Resize

window.addEventListener(
"resize",
()=>{

camera.aspect =
innerWidth/innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
innerWidth,
innerHeight
);

});