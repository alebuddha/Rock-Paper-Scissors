let userScore = 0;
let botScore = 0;

const choices = document.querySelectorAll(".choice");
const userScorePara = document.querySelector("#user-score");
const botScorePara = document.querySelector("#bot-score");
const msg = document.querySelector("#msg");

const generateBotChoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};

const playGame = (userChoice) => {

    const botChoice = generateBotChoice();

    if(userChoice === botChoice){
        msg.innerText = "Game was a Draw!";
        msg.style.backgroundColor = "#081b31";
    }

    else if(
        (userChoice === "rock" && botChoice === "scissors") ||
        (userChoice === "paper" && botChoice === "rock") ||
        (userChoice === "scissors" && botChoice === "paper")
    ){
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `You Win! ${userChoice} beats ${botChoice}`;
        msg.style.backgroundColor = "green";
    }

    else{
        botScore++; 
        botScorePara.innerText = botScore;

        msg.innerText = `You Lose! ${botChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }

};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});