
// 1. Automatic Slideshow

const images = [
    {
        src: "images/travel1.jpg",
        caption: "Pulau Redang"
    },
    {
        src: "images/travel2.jpg",
        caption: "Langkawi Island"
    },
    {
        src: "images/travel3.jpg",
        caption: "Cameron Highlands"
    }
];

let currentSlide = 0;

function showSlide() {

    const slideImage = document.getElementById("slide-image");
    const slideCaption = document.getElementById("slide-caption");

    slideImage.src = images[currentSlide].src;
    slideCaption.textContent = images[currentSlide].caption;

    currentSlide++;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }
}

// Change image every 3 seconds
showSlide();
setInterval(showSlide, 3000);


// 2. Collapsible Section

const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function(button) {

    button.addEventListener("click", function() {

        const content = this.nextElementSibling;

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }

    });

});


// 3. Sign Up Form

const signupForm = document.querySelector(".login-box form");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for joining our Travel Community!");

    signupForm.reset();

});
