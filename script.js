var togglebtn = document.querySelector(".togglebtn");
var nav = document.querySelector(".navlinks");
var links = document.querySelectorAll(".navlinks li");

togglebtn.addEventListener("click", function(){
    this.classList.toggle("click");
    nav.classList.toggle("active");
});

var typed = new Typed(".input", {
    strings: ["OwO developer", "UwUloper", "Nyaaa coder"],
    typeSpeed: 70,
    backSpeed: 55,
    loop: true    
})

