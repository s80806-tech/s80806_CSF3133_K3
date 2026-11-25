
// Error 1 (grade.js): Corrected document.forms syntax.
// Error 2 (grade.js): Changed name = "" to name == "".
// Error 3 (grade.js): Corrected isNan to isNaN.
// Error 4 (grade.js): Added missing closing braces.
// Error 5 (grade.js): Corrected mark validation from && to ||.
// Error 6 (grade.js): Corrected getElementByID to getElementById.
// Error 7 (grade.js): Corrected colour to color.
// Error 8 (grade.js): Added missing closing braces for grade conditions.
// Error 9 (grade.js): Corrected showTable function name.
// Error 10 (grade.js): Corrected tableHTML variable spelling.
// Error 11 (grade.js): Corrected loop index from i to j.
// Error 12 (grade.js): Corrected innerHtml to innerHTML.


// Function to check student mark
function checkMark() {

    // Get student name and mark
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    // Check if name is empty
    if (name.trim() == "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check if mark is empty
    if (mark.trim() == "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check if mark is a valid number
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    // Convert mark into a number
    mark = Number(mark);

    // Check if mark is between 0 and 100
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine student grade
    let grade;

    if (mark >= 80) {
        grade = "A";

    } else if (mark >= 65) {
        grade = "B";

    } else if (mark >= 50) {
        grade = "C";

    } else {
        grade = "F";
    }

    // Display student result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Change result colour according to grade
    if (grade == "A" || grade == "B") {
        document.getElementById("result").style.color = "green";

    } else if (grade == "C") {
        document.getElementById("result").style.color = "orange";

    } else {
        document.getElementById("result").style.color = "red";
    }

    // Display date and time
    document.getElementById("checkTime").innerHTML =
        "Checked on: " + new Date();

    return false;
}


// Function to display grade table
function showTable() {

    // Store grade and mark ranges
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    // Create table heading
    let tableHTML =
        "<table>" +
        "<tr><th>Grade</th><th>Mark Range</th></tr>";

    // Loop through all grades
    for (let j = 0; j < grades.length; j++) {

        tableHTML +=
            "<tr><td>" + grades[j] +
            "</td><td>" + ranges[j] +
            "</td></tr>";
    }

    // Close table
    tableHTML += "</table>";

    // Display grade table
    document.getElementById("tableContainer").innerHTML =
        tableHTML;
}


// Function to generate random mark
function randomMark() {

    // Generate random whole number from 0 to 100
    let randomNumber = Math.floor(Math.random() * 101);

    // Put random mark into mark input
    document.getElementById("mark").value = randomNumber;
}
