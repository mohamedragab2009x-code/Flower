import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

import { createRose } from "./rose.js";
import { createParticles } from "./particles.js";
import { createEffects } from "./effects.js";


// Scene
const scene = new THREE.Scene();

scene.background = new THREE.Color(0xff9966);

scene.fog = new THREE.Fog(
0xff9966,
5,
15
);


// Camera
const camera = new THREE.PerspectiveCamera(
45,
innerWidth / innerHeight,
0.1,
100
);

camera.position.set(0,1,6);


// Renderer
const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
innerWidth,
innerHeight
);

renderer.shadowMap.enabled = true;

document.body.appendChild(
renderer.domElement
);


// Lights
const light = new THREE.PointLight(
0xffaa77,
5
);

light.position.set(2,4,3);

scene.add(light);


scene.add(
new THREE.AmbientLight(
0xffffff,
0.6
)
);


// Ground
const ground = new THREE.Mesh(
new THREE.PlaneGeometry(20,20),
new THREE.MeshStandardMaterial({
color:0x123d12,
roughness:1
})
);

ground.rotation.x = -Math.PI/2;
ground.position.y = -2.7;

scene.add(ground);


// Rose
const rose = createRose();

scene.add(rose);


// Particles
const particles = createParticles();

scene.add(particles);


// Effects
const composer = createEffects(
scene,
camera,
renderer
);


// Animation
function animate(){

requestAnimationFrame(animate);


// حركة الوردة
rose.rotation.y +=0.01;

rose.rotation.z =
Math.sin(Date.now()*0.002)*0.03;


// حركة الضوء
particles.rotation.y +=0.002;


// Camera cinematic
camera.position.x =
Math.sin(Date.now()*0.0005)*0.5;

camera.lookAt(0,0,0);


composer.render();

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

composer.setSize(
innerWidth,
innerHeight
);

});