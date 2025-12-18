const lamp = document.getElementById("lamp");
const cord = document.getElementById("cord");
const knob = document.getElementById("knob");
const login = document.getElementById("loginBox");
const username = document.getElementById("username");
const loginBtn = document.getElementById("loginBtn");
const flood = document.getElementById("flood");
const crySound = document.getElementById("crySound");
const floodSound = document.getElementById("floodSound");
const talkSound = document.getElementById("talkSound");


let pulling = false;
let startY = 0;
let pullCount = 0;
let crying = false;
function triggerCry() {
  if (crying) return;
  crying = true;
  lamp.classList.add("cry");

  // play crying + water sound
  crySound.currentTime = 0;
  crySound.play().catch(()=>{});
  floodSound.currentTime = 0;
  floodSound.play().catch(()=>{});

  startFlood();

  // after 1 s, lamp says something
  setTimeout(() => {
    talkSound.currentTime = 0;
    talkSound.play().catch(()=>{});
  }, 1000);

  // stop crying + drain after ~2.5 s
  setTimeout(() => {
    lamp.classList.remove("cry");
    crying = false;
    stopFlood();
  }, 2500);
}

function setOn(on) {
  if (on) {
    lamp.classList.remove("off");
    lamp.classList.add("on");
    login.classList.add("visible");
  } else {
    lamp.classList.remove("on");
    lamp.classList.add("off");
    login.classList.remove("visible");
  }
}

function startFlood() {
  flood.classList.remove("draining");
  flood.classList.add("active");
}

function stopFlood() {
  flood.classList.remove("active");
  flood.classList.add("draining");
}

function triggerCry() {
  if (crying) return;
  crying = true;
  lamp.classList.add("cry");
  startFlood();

  // after 2.5s stop crying + drain slowly
  setTimeout(() => {
    lamp.classList.remove("cry");
    crying = false;
    stopFlood();
  }, 2500);
}

function toggleLamp() {
  const isOn = lamp.classList.contains("on");
  pullCount++;

  if (pullCount === 5) {
    triggerCry();
    pullCount = 0;
  }

  setOn(!isOn);
  if (!isOn) username.focus();
}

/* Pull / click logic */
function startPull(y){ pulling=true; startY=y; cord.classList.add("pulling"); }
function movePull(y){
  if(!pulling)return;
  const delta=Math.max(0,y-startY);
  knob.style.transform=`translateY(${Math.min(delta,34)}px)`;
  if(delta>42){ pulling=false; finishPull(true); }
}
function finishPull(trigger){
  cord.classList.remove("pulling");
  knob.style.transform="";
  if(trigger) toggleLamp();
}

cord.addEventListener("mousedown",e=>startPull(e.clientY));
window.addEventListener("mousemove",e=>movePull(e.clientY));
window.addEventListener("mouseup",()=>finishPull(false));
cord.addEventListener("touchstart",e=>startPull(e.touches[0].clientY),{passive:true});
window.addEventListener("touchmove",e=>movePull(e.touches[0].clientY),{passive:true});
window.addEventListener("touchend",()=>finishPull(false));
cord.addEventListener("click",()=>{ if(!pulling) toggleLamp(); });
cord.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toggleLamp(); }});

setOn(false);

loginBtn.addEventListener("click",()=>{
  const u=username.value.trim();
  const p=document.getElementById("password").value.trim();
  if(!u||!p){
    login.animate(
      [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}],
      {duration:200,iterations:1}
    );
  }
});
