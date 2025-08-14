
const buttons = document.querySelectorAll('.menu button');

buttons.forEach(option => {
  option.addEventListener('click', () => {
    document.querySelector('button.clicked').classList.remove('clicked')
    option.classList.add('clicked');
  })
})

function myFunction1() {

	document.getElementById("div1").style.display = "block";

	document.getElementById("div2").style.display = "none";
}

function myFunction2() {

	document.getElementById("div1").style.display = "none";

	document.getElementById("div2").style.display = "block";
}

let menu = document.querySelector('.tiger');
let navbar = document.querySelector('.nag');

menu.onclick = () => {
    navbar.classList.toggle('open')
    menu.classList.toggle('dim')
}


const myslide = document.querySelectorAll('.myslide'),
	  dot = document.querySelectorAll('.dot');
let counter = 1;
slidefun(counter);

let timer = setInterval(autoSlide, 8000);
function autoSlide() {
	counter += 1;
	slidefun(counter);
}
function plusSlides(n) {
	counter += n;
	slidefun(counter);
	resetTimer();
}
function currentSlide(n) {
	counter = n;
	slidefun(counter);
	resetTimer();
}
function resetTimer() {
	clearInterval(timer);
	timer = setInterval(autoSlide, 8000);
}

function slidefun(n) {
	
	let i;
	for(i = 0;i<myslide.length;i++){
		myslide[i].style.display = "none";
	}
	for(i = 0;i<dot.length;i++) {
		dot[i].className = dot[i].className.replace(' active', '');
	}
	if(n > myslide.length){
	   counter = 1;
	   }
	if(n < 1){
	   counter = myslide.length;
	   }
	myslide[counter - 1].style.display = "block";
	dot[counter - 1].className += " active";
}


