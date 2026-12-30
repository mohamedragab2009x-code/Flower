import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


const scene = new THREE.Scene();

scene.background = new THREE.Color(0x020005);


// الكاميرا
const camera = new THREE.PerspectiveCamera(
45,
innerWidth / innerHeight,
0.1,
100
);

camera.position.set(0,1,8);


// الرندر
const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
innerWidth,
innerHeight
);

document.body.appendChild(
renderer.domElement
);


// الإضاءة
scene.add(
new THREE.AmbientLight(
0xffffff,
0.7
)
);


const light = new THREE.PointLight(
0xff5577,
6
);

light.position.set(3,5,3);

scene.add(light);



// الوردة
const rose = new THREE.Group();


// الساق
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



// الرأس
const head = new THREE.Group();


// البتلات المفتوحة
for(let i=0;i<60;i++){

const petal = new THREE.Mesh(

new THREE.SphereGeometry(
0.9,
32,
32
),

new THREE.MeshStandardMaterial({

color:0xff003c,

roughness:0.3

})

);


const angle =
i*Math.PI*2/60;



petal.scale.set(
0.55,
1.3,
0.22
);


// فتح البتلات للخارج
petal.position.x =
Math.cos(angle)*0.85;

petal.position.z =
Math.sin(angle)*0.85;

petal.position.y =
0.15;



petal.rotation.y =
angle