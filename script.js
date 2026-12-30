import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


const scene = new THREE.Scene();

scene.background = new THREE.Color(0x050005);


// Camera
const camera = new THREE.PerspectiveCamera(
45,
window.innerWidth / window.innerHeight,
0.1,
100
);

camera.position.set(0,0,10);


// Renderer
const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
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
0xff5577,
5
);

light.position.set(3,5,5);

scene.add(light);


// Rose group
const rose = new THREE.Group();


// Stem
const stem = new THREE.Mesh(
new THREE.CylinderGeometry(
0.12,
0.18,
4,
32
),
new THREE.MeshStandardMaterial({
color:0x087a20
})
);

stem.position.y=-2;

rose.add(stem);



// Flower head
const head = new THREE.Group();


// Open petals
for(let i=0;i<36;i++){

const petal = new THREE.Mesh(

new THREE.SphereGeometry(
0.7,
32,
32
),

new THREE.MeshStandardMaterial({
color:0xff0033,
roughness:0.4
})

);


let angle =
(i/36)*Math.PI*2;


petal.scale.set(
0.6,
1.3,
0.25
);


petal.position.x =
Math.cos(angle)*0.7;


petal.position.z =
Math.sin(angle)*0.7;


petal.position.y =
0.2;


petal.rotation.y =
angle;


petal.rotation.x =
-0.9;


head.add(petal);

}


// Center

const center = new THREE.Mesh(

new THREE.SphereGeometry(
0.35,
32,
32
),

new THREE.MeshStandardMaterial({
color:0xffcc00
})

);

center.position.y=0.3;

head.add(center);


head.position.y=0.8;

rose.add(head);


scene.add(rose);



// Animation

function animate(){

requestAnimationFrame(animate);


rose.rotation.y +=0.005;


head.rotation.z =
Math.sin(Date.now()*0.002)*0.03;


renderer.render(
scene,
camera
);

}


animate