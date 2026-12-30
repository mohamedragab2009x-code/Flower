import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

import { createRose } from "./rose.js";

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

renderer.setSize(
innerWidth,
innerHeight
);

document.body.appendChild(
renderer.domElement
);


// إضاءة
const light = new THREE.PointLight(
0xffffff,
3
);

light.position.set(2,3,4);

scene.add(light);

scene.add(
new THREE.AmbientLight(
0xffffff,
1
)
);


// إضافة الوردة
const rose = createRose();

scene.add(rose);


// حركة
function animate(){

requestAnimationFrame(animate);

rose.rotation.y +=0.01;

renderer.render(
scene,
camera
);

}

animate();