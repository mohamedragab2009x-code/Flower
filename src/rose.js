import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


export function createRose(){

const rose = new THREE.Group();


// البتلات
for(let i=0;i<24;i++){

const geometry = new THREE.SphereGeometry(
0.6,
32,
32
);


const material = new THREE.MeshStandardMaterial({
color:0xff003c,
roughness:0.4
});


const petal = new THREE.Mesh(
geometry,
material
);


petal.scale.set(
0.4,
1,
0.15
);


const angle =
(i/24)*Math.PI*2;


petal.rotation.y = angle;


petal.position.x =
Math.cos(angle)*0.35;


petal.position.z =
Math.sin(angle)*0.35;


petal.position.y =
Math.sin(i)*0.05;


rose.add(petal);

}


// قلب الوردة
const center = new THREE.Mesh(
new THREE.SphereGeometry(
0.25,
32,
32
),

new THREE.MeshStandardMaterial({
color:0xffcc00
})
);

center.position.y = 0.3;

rose.add(center);


return rose;

}