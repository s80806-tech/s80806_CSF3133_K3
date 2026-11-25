
// Store game scores and results
let wins = 0;
let losses = 0;
let draws = 0;

let results = [];
let gameStarted = false;
let round = 0;


// Function to start the game
function startGame() {

    let name = document.getElementById("playerName").value;

    // Check if name is empty
    if (name == "") {
        alert("Please enter your name.");
        return;
    }

    // Start the game
    gameStarted = true;

    // Display welcome message
    document.getElementById("welcome").innerHTML =
        "Welcome, " + name + "!";

    // Display start date and time
    document.getElementById("startTime").innerHTML =
        "Game started: " + new Date();
}


// Function to get computer's random choice
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomNumber = Math.floor(Math.random() * 3);

    return choices[randomNumber];
}


// Function to play one round
function playRound(playerChoice) {

    // Check if game has started
    if (gameStarted == false) {
        alert("Click Start Game first.");
        return;
    }

    // Get computer choice
    let computerChoice = getComputerChoice();

    // Increase round number
    round++;

    // Display player and computer images
    document.getElementById("playerImg").src =
        playerChoice + ".jpg";

    document.getElementById("computerImg").src =
        computerChoice + ".jpg";

    // Decide the game result
    let result = "";

    if (playerChoice == computerChoice) {

        result = "Draw";
        draws++;

        document.getElementById("result").style.color = "grey";

    } else if (
        (playerChoice == "rock" && computerChoice == "scissors") ||
        (playerChoice == "scissors" && computerChoice == "paper") ||
        (playerChoice == "paper" && computerChoice == "rock")
    ) {

        result = "Win";
        wins++;

        document.getElementById("result").style.color = "green";

    } else {

        result = "Lose";
        losses++;

        document.getElementById("result").style.color = "red";
    }

    // Display game result
    document.getElementById("result").innerHTML =
        "You chose " + playerChoice +
        ". Computer chose " + computerChoice +
        ". You " + result + "!";

    // Store result in array
    results.push(result);

    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Add new row to history table
    document.getElementById("history").innerHTML +=
        "<tr>" +
        "<td>" + round + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + result + "</td>" +
        "</tr>";
}


// Function to show game summary
function showSummary() {

    // Count total wins using for loop
    let totalWins = 0;

    for (let i = 0; i < results.length; i++) {

        if (results[i] == "Win") {
            totalWins++;
        }
    }

    // Calculate win percentage
    let percentage = 0;

    if (results.length > 0) {
        percentage = Math.round(
            (totalWins / results.length) * 100
        );
    }

    // Display summary
    document.getElementById("summary").innerHTML =
        "You played " + results.length +
        " rounds and won " + percentage + "%.";
}


// Function to reset the game
function resetGame() {

    // Reset all scores
    wins = 0;
    losses = 0;
    draws = 0;
    round = 0;

    // Empty results array
    results = [];

    // Stop the game
    gameStarted = false;

    // Update scoreboard
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear result and summary messages
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("welcome").innerHTML = "";

    // Clear history table except header
    document.getElementById("history").innerHTML =
        "<tr>" +
        "<th>Round</th>" +
        "<th>You</th>" +
        "<th>Computer</th>" +
        "<th>Result</th>" +
        "</tr>";

    // Reset images
    document.getElementById("playerImg").src = "rock.jpg";
    document.getElementById("computerImg").src = "rock.jpg";

    // Clear start time
    document.getElementById("startTime").innerHTML = "";
}
