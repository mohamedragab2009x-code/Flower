import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

import { EffectComposer } from 
"https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/postprocessing/EffectComposer.js";

import { RenderPass } from 
"https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/postprocessing/RenderPass.js";

import { UnrealBloomPass } from 
"https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/postprocessing/UnrealBloomPass.js";


// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020005);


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

renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);


// Cinematic light
const light = new THREE.PointLight(
0xff99aa,
5,
20
);

light.position.set(2,3,4);
scene.add(light);

scene.add(
new THREE.AmbientLight(0xffffff,0.5)
);


// Rose group
const rose = new THREE.Group();


// Petals
for(let i=0;i<40;i++){

const geometry =
new THREE.SphereGeometry(
0.7,
32,
32
);


const material =
new THREE.MeshStandardMaterial({
color:0xff003c,
roughness:0.35,
metalness:0.05
});


const petal =
new THREE.Mesh(
geometry,
material
);


petal.scale.set(
0.35,
1,
0.12
);


const angle =
(i/40)*Math.PI*2;


petal.rotation.y = angle;

petal.position.x =
Math.cos(angle)*0.25;

petal.position.z =
Math.sin(angle)*0.25;


petal.position.y =
Math.sin(i)*0.03;


rose.add(petal);

}


scene.add(rose);


// Stem
const stem = new THREE.Mesh(
new THREE.CylinderGeometry(
0.08,
0.1,
3,
32
),

new THREE.MeshStandardMaterial({
color:0x006600
})
);

stem.position.y=-2;
scene.add(stem);


// Glow effect
const composer =
new EffectComposer(renderer);

composer.addPass(
new RenderPass(scene,camera)
);


composer.addPass(
new UnrealBloomPass(
new THREE.Vector2(
innerWidth,
innerHeight
),
1.5,
0.4,
0.85
)
);


// Animation
function animate(){

requestAnimationFrame(animate);

rose.rotation.y +=0.008;

rose.rotation.x =
Math.sin(Date.now()*0.001)*0.05;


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