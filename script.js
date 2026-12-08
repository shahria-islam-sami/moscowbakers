
const mobileMenuToggle = document.getElementById("menu-toggle");
const mobileDropdown = document.getElementById("mobile-dropdown");

mobileMenuToggle.addEventListener("click", function () {

    const isOpen = mobileDropdown.classList.toggle("show");

    mobileMenuToggle.setAttribute("aria-expanded", isOpen);

    mobileMenuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});





let slides = document.querySelectorAll(".slide");

let currentSlide = 0;

// Display the selected image
function showSlide(index) {

    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

// Show the first image
showSlide(currentSlide);


// Manual image changing
function changeSlide(direction) {

    currentSlide = currentSlide + direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}

// Automatic image changing
setInterval(function() {
    changeSlide(1);
}, 6000);



