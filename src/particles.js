import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


export function createParticles(){

const geometry = new THREE.BufferGeometry();

const count = 500;

const positions = new Float32Array(count * 3);


for(let i=0;i<count*3;i+=3){

positions[i] = (Math.random()-0.5)*10;

positions[i+1] = Math.random()*6-3;

positions[i+2] = (Math.random()-0.5)*10;

}


geometry.setAttribute(
"position",
new THREE.BufferAttribute(
positions,
3
)
);


const material = new THREE.PointsMaterial({

color:0xffddaa,

size:0.03

});


return new THREE.Points(
geometry,
material
);

}