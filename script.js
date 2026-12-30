import * as THREE from 
"https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020005);


const camera = new THREE.PerspectiveCamera(
45,
innerWidth/innerHeight,
0.1,
100
);

camera.position.set(0,2,7);


const renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(innerWidth,innerHeight);
document.body.appendChild(renderer.domElement);


// إضاءة
scene.add(new THREE.AmbientLight(0xffffff,0.6));

const light = new THREE.PointLight(
0xff5577,
5
);

light.position.set(3,5,3);
scene.add(light);


// الوردة كاملة
const rose = new THREE.Group();


// الساق (الجسم)
const stem = new THREE.Mesh(
new THREE.CylinderGeometry(
0.12,
0.18,
4,
32
),
new THREE.MeshStandardMaterial({
color:0x087a20
})
);

stem.position.y=-2;

rose.add(stem);


// الرأس
const head = new THREE.Group();


// البتلات الكبيرة
for(let i=0;i<45;i++){

const petal = new THREE.Mesh(
new THREE.SphereGeometry(
0.8,
32,
32
),
new THREE.MeshStandardMaterial({
color:0xff003c,
roughness:0.3
})
);


let a=i*Math.PI*2/45;


petal.scale.set(
0.55,
1,
0.25
);


petal.position.x=Math.cos(a)*0.45;
petal.position.z=Math.sin(a)*0.45;
petal.position.y=0.2;


petal.rotation.y=a;
petal.rotation.x=-0.7;


head.add(petal);

}


// قلب الرأس

const center = new THREE.Mesh(
new THREE.SphereGeometry(
0.35,
32,
32
),
new THREE.MeshStandardMaterial({
color:0xffcc00
})
);

center.position.y=0.4;

head.add(center);


head.position.y=0.4;

rose.add(head);


// ورقة
const leaf = new THREE.Mesh(
new THREE.SphereGeometry(
0.6,
32,
32
),
new THREE.MeshStandardMaterial({
color:0x0a8f20
})
);

leaf.scale.set(
1.5,
0.2,
0.4
);

leaf.position.set(
0.5,
-1.5,
0
);

rose.add(leaf);



scene.add(rose);


// حركة
function animate(){

requestAnimationFrame(animate);

rose.rotation.y+=0.005;

renderer.render(
scene,
camera
);

}

animate();