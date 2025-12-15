const choices = ["rock", "paper", "scissors"]
let humanScore = 0;
let computerScore = 0;

function getHumanChoice () {
  // const humanChoice = prompt("Enter rock, paper, or scissors").toLowerCase();
  const humanChoice = playButton.getId();
  if (choices.includes(humanChoice)) {
    return humanChoice
  }
  else {
    return "not valid";
  }
}

function getComputerChoice() {
  const computerChoice = Math.round((Math.random()) * 10) % 3;
  return choices[computerChoice];
}

const displayResults = document.querySelector("div");
const score = document.createElement("p")


const result = document.createElement("p")
const winner = document.createElement("h1");

function playRound(humanChoice) {
  winner.remove();
  const computerChoice = getComputerChoice();
  if (whoWins(humanChoice, computerChoice) === "tie") {
    result.textContent = "It's a tie, no one wins!"

  }
  else if(whoWins(humanChoice, computerChoice) === "Human Wins") {
    humanScore += 1;
    result.textContent = "You win! " + humanChoice + " beats " + computerChoice;
  }
  else {
    computerScore += 1;
    result.textContent = "You lose! " + computerChoice + " beats " + humanChoice;
  }
  score.textContent = `The Score is Human: ${humanScore} Computer: ${computerScore}`;
  displayResults.appendChild(result)
  displayResults.appendChild(score)
  if (humanScore >= 5 || computerScore >= 5) {
    
    if (computerScore > humanScore) {
      winner.textContent = "The computer has won!"
    }
    else {
      winner.textContent = "The human has won!"
    }
    humanScore = 0;
    computerScore = 0;
    displayResults.appendChild(winner);
  }
  
}

function whoWins(human, computer) {
  if (human === computer) {
    return "tie";
  }
  else if ((human === "rock" && computer === "scissors") || 
    (human === "scissors" && computer === "paper") || 
      (human === "paper" && computer === "rock") ) {
        return "Human Wins";
      }
  else {
    return "Computer Wins";
  }
}

const rockButton = document.querySelector("#rock");

const paperButton = document.querySelector("#paper");

const scissorsButton = document.querySelector("#scissors");

paperButton.addEventListener("click", () => {
  // console.log("paper");
  playRound("paper")
})

scissorsButton.addEventListener("click", () => {
  // console.log("scissors");
  playRound("scissors");
})


rockButton.addEventListener("click", () => {
  // console.log("rock");
  playRound("rock");
});





// function playGame() {

//   for (let i = 0; i < 5; i++){

//     const humanSelection = getHumanChoice();
//     const computerSelection = getComputerChoice();
//     playRound(humanSelection, computerSelection);
//   }


// }

// playGame();
// console.log("Your score: " + humanScore + ", Computer Score: " + computerScore);


