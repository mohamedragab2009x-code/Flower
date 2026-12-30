import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";


const scene = new THREE.Scene();

scene.background =
new THREE.Color(0x05000a);

scene.fog =
new THREE.Fog(0x05000a,5,15);



const camera =
new THREE.PerspectiveCamera(
45,
innerWidth/innerHeight,
0.1,
100
);

camera.position.z=6;



const renderer =
new THREE.WebGLRenderer({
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

scene.add(
new THREE.AmbientLight(
0xffffff,
0.5
)
);


const light =
new THREE.PointLight(
0xff3366,
5
);

light.position.set(2,3,3);

scene.add(light);



// Rose

const rose =
new THREE.Group();


for(let i=0;i<60;i++){

const petal =
new THREE.Mesh(

new THREE.SphereGeometry(
0.7,
32,
32
),

new THREE.MeshStandardMaterial({

color:0xff003c,

roughness:0.25

})

);


const angle =
i*Math.PI*2/60;


petal.scale.set(
0.35,
1.2,
0.18
);


petal.position.x =
Math.cos(angle)*0.5;


petal.position.z =
Math.sin(angle)*0.5;


petal.rotation.y =
angle;


rose.add(petal);

}


scene.add(rose);



// Stars

const geo =
new THREE.BufferGeometry();


let positions=[];


for(let i=0;i<1000;i++){

positions.push(

(Math.random()-0.5)*20,

(Math.random()-0.5)*20,

(Math.random()-0.5)*20

);

}


geo.setAttribute(
"position",
new THREE.Float32BufferAttribute(
positions,3
)
);



const stars =
new THREE.Points(

geo,

new THREE.PointsMaterial({

color:0xffffff,

size:0.02

})

);


scene.add(stars);



// Animation

function animate(){

requestAnimationFrame(animate);


rose.rotation.y +=0.01;


// فتح وحركة البتلات

rose.children.forEach((petal,i)=>{

petal.rotation.x =
Math.sin(Date.now()*0.001+i)*0.15;

});


// نبض الوردة

let scale =
1+Math.sin(Date.now()*0.002)*0.05;

rose.scale.set(
scale,
scale,
scale
);


stars.rotation.y +=0.001;


// حركة كاميرا

camera.position.x =
Math.sin(Date.now()*0.0005)*0.5;

camera.lookAt(0,0,0);



renderer.render(
scene,
camera
);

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

});