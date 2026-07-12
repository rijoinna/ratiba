const pages = document.querySelectorAll(".page");

function nextPage(index){

pages.forEach(page=>page.classList.remove("active"));

pages[index].classList.add("active");

}

let currentSlide=0;

const slides=document.querySelectorAll(".slide");

setInterval(()=>{

if(slides.length===0)return;

slides[currentSlide].classList.remove("active");

currentSlide=(currentSlide+1)%slides.length;

slides[currentSlide].classList.add("active");

},2500);

const noBtn=document.getElementById("noBtn");

if(noBtn){

noBtn.addEventListener("mouseover",()=>{

const x=Math.random()*(window.innerWidth-150);

const y=Math.random()*(window.innerHeight-100);

noBtn.style.position="fixed";

noBtn.style.left=x+"px";

noBtn.style.top=y+"px";

});

}

function yesClicked(){

pages.forEach(page=>page.classList.remove("active"));

document.getElementById("success").classList.add("active");

celebrate();

}

function celebrate(){

for(let i=0;i<80;i++){

const heart=document.createElement("span");

heart.innerHTML="💙";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

document.querySelector(".hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

}