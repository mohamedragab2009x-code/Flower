import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

import { createRose } from "./rose.js";
import { createParticles } from "./particles.js";
import { createEffects } from "./effects.js";


// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050005);


// Camera
const camera = new THREE.PerspectiveCamera(
45,
innerWidth / innerHeight,
0.1,
100
);

camera.position.z = 5;


// Renderer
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


// Lights
const light = new THREE.PointLight(
0xff99aa,
5
);

light.position.set(2,3,4);

scene.add(light);

scene.add(
new THREE.AmbientLight(
0xffffff,
0.5
)
);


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

rose.rotation.y += 0.01;

particles.rotation.y += 0.002;

composer.render();

}

animate();


// Resize
window.addEventListener(
"resize",
()=>{

camera.aspect =
innerWidth / innerHeight;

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