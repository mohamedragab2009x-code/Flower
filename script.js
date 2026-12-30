import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


const scene = new THREE.Scene();

scene.background = new THREE.Color(0x05000a);
scene.fog = new THREE.Fog(0x05000a,5,15);



const camera = new THREE.PerspectiveCamera(
45,
innerWidth/innerHeight,
0.1,
100
);

camera.position.set(0,1,6);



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
0.6
)
);


const light = new THREE.PointLight(
0xff4466,
6
);

light.position.set(2,3,3);

scene.add(light);



// الوردة

const rose = new THREE.Group();


for(let i=0;i<70;i++){

const petal = new THREE.Mesh(

new THREE.SphereGeometry(
0.6,
32,
32
),

new THREE.MeshStandardMaterial({

color:0xff003c,

roughness:0.25

})

);


const angle =
i*Math.PI*2/70;


// شكل وردة مفتوحة

petal.scale.set(
0.45,
1.4,
0.25
);


petal.position.x =
Math.cos(angle)*0.85;


petal.position.z =
Math.sin(angle)*0.85;


petal.position.y =
Math.sin(i)*0.03;


petal.rotation.y =
angle;


petal.rotation.x =
-0.5;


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


center.position.y=0.25;

rose.add(center);


scene.add(rose);



// نجوم

const starGeometry =
new THREE.BufferGeometry();

let starPositions=[];


for(let i=0;i<1200;i++){

starPositions.push(

(Math.random()-0.5)*20,

(Math.random()-0.5)*20,

(Math.random()-0.5)*20

);

}


starGeometry.setAttribute(

"position",

new THREE.Float32BufferAttribute(
starPositions,
3
)

);


const stars = new THREE.Points(

starGeometry,

new THREE.PointsMaterial({

color:0xffffff,

size:0.025

})

);


scene.add(stars);



// حركة

function animate(){

requestAnimationFrame(animate);


rose.rotation.y +=0.008;


// حركة حياة للوردة

rose.rotation.z =
Math.sin(Date.now()*0.002)*0.03;


stars.rotation.y +=0.001;


camera.position.x =
Math.sin(Date.now()*0.0005)*0.5;


camera.lookAt(0,0,0);


renderer.render(
scene,
camera
);

}


animate();



// شاشة مختلفة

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