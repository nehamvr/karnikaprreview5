
const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(){
slides.forEach(slide => slide.classList.remove("active"));
slides[current].classList.add("active");
current = (current + 1) % slides.length;
}

setInterval(showSlide,4000);

window.addEventListener("scroll",()=>{
document.querySelectorAll(".reveal").forEach(sec=>{
const top = sec.getBoundingClientRect().top;
if(top < window.innerHeight - 100){
sec.classList.add("active");
}
});
});
