console.log("Hello World!");
const choices = ["rock", "paper", "scissors"]
let humanScore = 0;
let computerScore = 0;

function getHumanChoice () {
  const humanChoice = prompt("Enter rock, paper, or scissors").toLowerCase();
  if (choices.includes(humanChoice)) {
    return humanChoice
  }
  else {
    return "not valid";
  }
}

function getComputerChoice() {
  // const choices = ["rock", "paper", "scissors"]
  const computerChoice = Math.round((Math.random()) * 10) % 3;
  return choices[computerChoice];
}




function playGame() {
  console.log("Is this thing on?")


  function playRound(humanChoice, computerChoice) {
    if (whoWins(humanChoice, computerChoice) === "tie") {
      console.log("It's a tie, no one wins!")
    }
    else if(whoWins(humanChoice, computerChoice) === "Human Wins") {
      humanScore += 1;
      console.log("You win! " + humanChoice + " beats " + computerChoice)
    }
    else {
      computerScore += 1;
      console.log("You lose! " + computerChoice + " beats " + humanChoice);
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


  for (let i = 0; i < 5; i++){

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    

  }


}

playGame();
console.log("Your score: " + humanScore + ", Computer Score: " + computerScore);


