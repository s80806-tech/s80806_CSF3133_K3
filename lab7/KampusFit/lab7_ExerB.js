
/* KampusFit - Lab 7 Exercise B */

/* Select all form fields and progress elements */
const form = document.querySelector("#join-form");
const fields = form.querySelectorAll("input, select");
const progressBar = document.querySelector("#progress-bar");
const progressMessage = document.querySelector("#progress-message");

/* Update progress when fields are filled or cleared */
function updateProgress() {

    let completedFields = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    /* Calculate progress percentage */
    const percentage = (completedFields / fields.length) * 100;

    /* Update progress bar width and text */
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    /* Display completion message */
    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = percentage + "% completed";
    }

}

/* Listen for changes in every form field */
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);

});

/* Handle form submission */
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (form.checkValidity()) {
        alert("Thank you for joining KampusFit!");
        form.reset();
        updateProgress();
    }

});

/* Set initial progress */
updateProgress();
