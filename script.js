import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
45,
innerWidth/innerHeight,
0.1,
1000
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(innerWidth,innerHeight);
document.body.appendChild(renderer.domElement);


// إضاءة
const light = new THREE.PointLight(0xffffff,3);
light.position.set(2,3,4);
scene.add(light);


// البتلات
const petals = new THREE.Group();

for(let i=0;i<18;i++){

 let geo = new THREE.SphereGeometry(
 0.8,
 32,
 32
 );

 let mat = new THREE.MeshStandardMaterial({
 color:0xff0033,
 roughness:0.4
 });

 let petal = new THREE.Mesh(geo,mat);

 petal.scale.set(
 0.5,
 1,
 0.15
 );

 petal.rotation.z =
 i * Math.PI/9;

 petal.position.y =
 Math.sin(i)*0.15;

 petals.add(petal);
}

scene.add(petals);


// الساق
const stem = new THREE.Mesh(
 new THREE.CylinderGeometry(.08,.08,3),
 new THREE.MeshStandardMaterial({
 color:0x008000
 })
);

stem.position.y=-1.8;
scene.add(stem);


// حركة
function animate(){

 requestAnimationFrame(animate);

 petals.rotation.y +=0.01;

 renderer.render(scene,camera);

}

animate();
