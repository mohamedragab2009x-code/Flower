import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050005);

const camera = new THREE.PerspectiveCamera(
45,
innerWidth / innerHeight,
0.1,
100
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);


// الضوء
const light = new THREE.PointLight(0xffffff,3);
light.position.set(2,3,4);
scene.add(light);

scene.add(
new THREE.AmbientLight(0xffffff,0.5)
);


// الوردة
const flower = new THREE.Group();

for(let i=0;i<20;i++){

const petal = new THREE.Mesh(
new THREE.SphereGeometry(0.7,32,32),
new THREE.MeshStandardMaterial({
color:0xff0044
})
);

petal.scale.set(0.35,1,0.15);

let angle = i * Math.PI * 2 / 20;

petal.position.x = Math.cos(angle)*0.3;
petal.position.z = Math.sin(angle)*0.3;

petal.rotation.y = angle;

flower.add(petal);

}

scene.add(flower);


// الساق
const stem = new THREE.Mesh(
new THREE.CylinderGeometry(0.08,0.08,3),
new THREE.MeshStandardMaterial({
color:0x008000
})
);

stem.position.y=-2;
scene.add(stem);


// حركة
function animate(){

requestAnimationFrame(animate);

flower.rotation.y +=0.01;

renderer.render(scene,camera);

}

animate();