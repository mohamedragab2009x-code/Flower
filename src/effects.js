import { EffectComposer } from 
"https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/postprocessing/EffectComposer.js";

import { RenderPass } from 
"https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/postprocessing/RenderPass.js";

import { UnrealBloomPass } from 
"https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/postprocessing/UnrealBloomPass.js";


export function createEffects(
scene,
camera,
renderer
){

const composer = new EffectComposer(
renderer
);


composer.addPass(
new RenderPass(
scene,
camera
)
);


const bloom = new UnrealBloomPass(
window.innerWidth,
window.innerHeight,
1.5,
0.4,
0.85
);


composer.addPass(bloom);


return composer;

}