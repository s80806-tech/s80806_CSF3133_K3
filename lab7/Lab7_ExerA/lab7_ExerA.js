
/* 1. Automatic Slideshow */

let slideIndex = 0;

function showSlides() {

    let slides = document.querySelectorAll(".slides");

    slides.forEach(function(slide) {
        slide.style.display = "none";
    });

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

}

// Change slide every 3 seconds
showSlides();
setInterval(showSlides, 3000);


/* 2. Volunteer Progress Bar */

let progress = 0;
const maximumProgress = 100;

const joinButton = document.querySelector("#join");
const resetButton = document.querySelector("#reset");
const progressBar = document.querySelector("#bar");
const progressText = document.querySelector("#progress-text");
const fullMessage = document.querySelector("#full-message");

joinButton.addEventListener("click", function() {

    if (progress < maximumProgress) {

        progress += 10;

        if (progress >= maximumProgress) {
            progress = maximumProgress;
            fullMessage.textContent = "Registration full!";
            joinButton.disabled = true;
        }

        updateProgress();

    }

});

// Update progress display
function updateProgress() {

    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";

}

// Reset progress
resetButton.addEventListener("click", function() {

    progress = 0;

    joinButton.disabled = false;
    fullMessage.textContent = "";

    updateProgress();

});


/* 3. Independent FAQ Collapsible Sections */

const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const content = this.nextElementSibling;

        if (content.style.display === "block") {

            content.style.display = "none";

        } else {

            content.style.display = "block";

        }

    });

});
