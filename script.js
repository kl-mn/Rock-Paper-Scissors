let getHumanChoice = () => prompt("Rock, Paper, Scissors, SHOOT!");

function getComputerChoice(){
    let x=Math.random();
    if(x<=0.33) return "rock";
    else if(x<=0.66) return "scissors";
    else return "paper";
}

// function playRound(humanChoice, computerChoice){
//     let hc=humanChoice.toLowerCase();
//     let cc=computerChoice.toLowerCase();
//     console.log("Your Choice: "+hc);
//     console.log("Computer's choice: "+cc);

//     if(cc==hc){
//         return "DRAW! play again..";
//     }
//     else if((cc=="rock" && hc=="paper") || (cc=="paper" && hc=="scissors") || (cc=="scissors" && hc=="rock")){
//         humanScore++;
//         return "Yay ! you win";
//     }
//     else{
//         computerScore++;
//         return "oh no, the computer wins this time..";
//     }
// }


//5 games of rock-paper-scissors and final score display
function playGame(){

    let humanScore=0;
    let computerScore=0;

    function playRound(hc, cc){
        
        if(cc==hc){
            return "DRAW! play again..";
        }
        else if((cc=="rock" && hc=="paper") || (cc=="paper" && hc=="scissors") || (cc=="scissors" && hc=="rock")){
            humanScore++;
            return "Yay ! you win";
        }
        else{
            computerScore++;
            return "oh no, the computer wins this time..";
        }
    }
    

    for(let i=0;i<5;i++){
        let humanChoice=getHumanChoice().toLowerCase();
        let computerChoice=getComputerChoice().toLowerCase();
        //logging choices
        console.log("Your Choice: "+humanChoice);
        console.log("Computer's choice: "+computerChoice);

        console.log(playRound(humanChoice,computerChoice));
    }
        
    console.log("Final Score:");
    console.log("Your score: "+humanScore);
    console.log("Computer score: "+computerScore);
    if(humanScore==computerScore){
        console.log("DRAW!")
    }
    else if(humanScore<computerScore){
        console.log("Final Winner: Computer");
    }
    else{
        console.log("Final Winner: You");
    }
}

playGame();