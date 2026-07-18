let slides = document.querySelectorAll(".slide");
let nextBtn = document.querySelector(".right");
let prevBtn = document.querySelector(".left");

let current = 0;

function showSlide(index) {

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[index].style.display = "block";
}
showSlide(current);


// Next Button
nextBtn.onclick = function () {

    current++;

    if (current >= slides.length) {
        current = 0;
    }

    showSlide(current);
}


// Previous Button
prevBtn.onclick = function () {
    current--;

    if (current < 0) {
        current = slides.length - 1;
    }

    showSlide(current);

}

// All Button
document.querySelector(".all").onclick = function () {

    current = 0;
    showSlide(current);
}

// Nature Button
document.querySelector(".nature-btn").onclick = function () {

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    document.querySelector(".nature").style.display = "block";
}

// Cars Button
document.querySelector(".cars-btn").onclick = function () {

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    document.querySelector(".cars").style.display = "block";
}

// Animals Button
document.querySelector(".animals-btn").onclick = function () {

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    document.querySelector(".animals").style.display = "block";
}

// lightbox Sectoin

let lightbox = document.querySelector(".lightbox");

let lightboxImg = document.querySelector(".lightbox-img");

let closeBtn = document.querySelector(".close");

for (let i = 0; i < slides.length; i++) {

    slides[i].onclick = function () {

        lightbox.style.display = "flex";

        lightboxImg.src = this.src;

    }

}

closeBtn.onclick = function () {

    lightbox.style.display = "none";

}