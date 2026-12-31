alert("JS شغال");
const loading = document.getElementById("loading");
const count = document.getElementById("count");
const message = document.getElementById("message");

let num = 5;

let countdown = setInterval(() => {
    num--;
    count.innerHTML = num;

    if(num <= 0){
        clearInterval(countdown);

        loading.style.opacity = "0";

        setTimeout(()=>{
            loading.style.display="none";
            message.classList.add("show");
            createPetals();
            startFireworks();
        },1500);
    }

},1000);


// THREE JS

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
60,
window.innerWidth/window.innerHeight,
0.1,
100
);

camera.position.z = 7;


const renderer = new THREE.WebGLRenderer({
alpha:true,
antialias:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document.getElementById("scene")
.appendChild(renderer.domElement);


// LIGHT

const light = new THREE.PointLight(
0xff77aa,
5
);

light.position.set(2,3,5);
scene.add(light);


scene.add(
new THREE.AmbientLight(
0xffffff,
1
)
);


// STEM

const stem = new THREE.Mesh(

new THREE.CylinderGeometry(
0.07,
0.07,
4,
32
),

new THREE.MeshStandardMaterial({
color:0x22aa55
})

);

stem.position.y=-2;
scene.add(stem);


// CENTER

const center = new THREE.Mesh(

new THREE.SphereGeometry(
0.25,
32,
32
),

new THREE.MeshStandardMaterial({
color:0xffdd33
})

);

scene.add(center);


// PETALS

const petals=[];

for(let i=0;i<16;i++){

let petal=new THREE.Mesh(

new THREE.SphereGeometry(
0.4,
32,
32
),

new THREE.MeshStandardMaterial({
color:0xff3377
})

);

let angle =
(i/16)*Math.PI*2;


petal.position.x=Math.cos(angle)*0.3;
petal.position.y=Math.sin(angle)*0.3;


petal.scale.set(
0.1,
0.1,
0.1
);


scene.add(petal);

petals.push(petal);

}// ===============================
// Flower Animation
// ===============================

let open = 0;

function animateFlower(){

    open += 0.01;

    if(open > 1){
        open = 1;
    }

    petals.forEach((petal,i)=>{

        let angle = (i/16) * Math.PI * 2;

        let radius = 0.3 + open * 1.2;

        petal.position.x = Math.cos(angle) * radius;
        petal.position.y = Math.sin(angle) * radius;

        petal.scale.set(
            open,
            open,
            open
        );

    });


    if(open < 1){
        requestAnimationFrame(animateFlower);
    }

}

setTimeout(animateFlower,5000);


// ===============================
// Animation
// ===============================

function render(){

    requestAnimationFrame(render);

    center.rotation.y += 0.02;

    scene.rotation.y += 0.001;

    renderer.render(
        scene,
        camera
    );

}

render();


// ===============================
// Fireworks
// ===============================

const canvas =
document.getElementById("fireworks");

const ctx =
canvas.getContext("2d");


canvas.width = innerWidth;
canvas.height = innerHeight;


let fireworks=[];


function startFireworks(){

setInterval(()=>{

let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height/2;


for(let i=0;i<80;i++){

fireworks.push({

x:x,
y:y,

dx:(Math.random()-0.5)*8,
dy:(Math.random()-0.5)*8,

life:100,

color:
`hsl(${Math.random()*360},100%,60%)`

});

}

},800);

}


function fireAnimation(){

requestAnimationFrame(fireAnimation);


ctx.fillStyle="rgba(0,0,0,.15)";
ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);


fireworks.forEach((f,index)=>{


ctx.beginPath();

ctx.arc(
f.x,
f.y,
3,
0,
Math.PI*2
);

ctx.fillStyle=f.color;

ctx.fill();


f.x += f.dx;
f.y += f.dy;

f.dy += 0.04;

f.life--;


if(f.life<=0){

fireworks.splice(index,1);

}


});

}


fireAnimation();


// ===============================
// Petals Falling
// ===============================

function createPetals(){

setInterval(()=>{

let p=document.createElement("div");

p.className="petal";

p.innerHTML="🌸";

p.style.left =
Math.random()*100+"vw";

p.style.animationDuration =
(4+Math.random()*5)+"s";


document.body.appendChild(p);


setTimeout(()=>{

p.remove();

},9000);


},300);

}// ===============================
// Final Effects
// ===============================

// Floating hearts

setInterval(()=>{

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";
heart.style.bottom="-50px";
heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(20+Math.random()*35)+"px";
heart.style.zIndex="20";
heart.style.transition="8s linear";

document.body.appendChild(heart);


setTimeout(()=>{

heart.style.transform="translateY(-120vh)";
heart.style.opacity="0";

},100);


setTimeout(()=>{

heart.remove();

},8000);


},1000);


// ===============================
// Stars Background
// ===============================
// ===============================
// Stars Background
// ===============================

for(let i=0;i<150;i++){

let star=document.createElement("div");

star.style.position="fixed";
star.style.width="3px";
star.style.height="3px";
star.style.background="white";
star.style.borderRadius="50%";

star.style.left =
Math.random()*100+"vw";

star.style.top =
Math.random()*100+"vh";

star.style.boxShadow =
"0 0 10px white";

star.style.opacity =
Math.random();

document.body.appendChild(star);

}

// ===============================
// End Message
// ===============================

setTimeout(()=>{

let end=document.createElement("div");

end.innerHTML="🌹 كل سنة وإنتِ بخير يا جني ❤️";

end.style.position="fixed";
end.style.bottom="25px";
end.style.left="50%";
end.style.transform="translateX(-50%)";

end.style.color="#ff77bb";
end.style.fontSize="28px";
end.style.zIndex="30";
end.style.textShadow="0 0 15px #ff77bb";

document.body.appendChild(end);

},10000);