// ===============================
// Happy New Year - Part 1
// ===============================

const loading = document.getElementById("loading");
const count = document.getElementById("count");
const message = document.getElementById("message");

let n = 5;

const timer = setInterval(() => {
    n--;
    count.textContent = n;

    if (n <= 0) {
        clearInterval(timer);

        loading.style.transition = "1.5s";
        loading.style.opacity = "0";

        setTimeout(() => {
            loading.style.display = "none";
            message.classList.add("show");

            createPetals();
            startFireworks();
        }, 1500);
    }
}, 1000);

// ===============================
// Three.js Scene
// ===============================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById("scene").appendChild(renderer.domElement);

// ===============================
// Lights
// ===============================

const ambient = new THREE.AmbientLight(0xffffff, 1.4);
scene.add(ambient);

const point = new THREE.PointLight(0xff77aa, 3);
point.position.set(3,4,5);
scene.add(point);

// =================
// ===============================
// Happy New Year - Part 2
// Fireworks
// ===============================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function startFireworks() {

    setInterval(() => {

        explode(
            Math.random() * canvas.width,
            Math.random() * canvas.height * 0.5
        );

    }, 700);

}

function explode(x, y) {

    for (let i = 0; i < 90; i++) {

        particles.push({

            x,
            y,

            dx: (Math.random() - .5) * 9,
            dy: (Math.random() - .5) * 9,

            life: 100,

            color: `hsl(${Math.random()*360},100%,60%)`

        });

    }

}

function drawFireworks() {

    requestAnimationFrame(drawFireworks);

    ctx.fillStyle = "rgba(0,0,0,.
// ===============================
// Happy New Year - Part 3
// Final Effects
// ===============================

// فتح الوردة تدريجيًا
let bloom = 0;

function bloomFlower(){

    bloom += 0.01;

    if(bloom > 1) bloom = 1;

    petals.forEach((p,i)=>{

        const angle = (Math.PI*2/petals.length)*i;

        const r = 0.35 + bloom*0