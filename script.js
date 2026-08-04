let userScore=0;
let compScore=0;
let gameEnd=false;
const msg=document.querySelector(".msg");
const userScorePara=document.querySelector(".user-score");
const compScorePara=document.querySelector(".comp-score");
 alert(
    "First Player to score 5 points wins."

 );


const choices=document.querySelectorAll(".choice");
choices.forEach((choice)=> {
    choice.addEventListener("click",()=>{
       let userChoice= choice.getAttribute("id");
       
        playGame(userChoice);
    });
});
 
const playGame=(userChoice) =>{
    if(gameEnd){
        return;
    }
    console.log("userChoice= ",userChoice);
  const compChoice=  computerChoice();
    console.log("compChoice=",compChoice);
 
    if(userChoice==="rock" && compChoice==="scissors" || userChoice==="paper" && compChoice==="rock" || userChoice==="scissors" && compChoice==="paper"){
        userScore++;
        userScorePara.innerText=userScore;
        if(userScore===5){
    gameOver("user");
    return;

}
        
        msg.innerText=`You WON this round! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="Green";
       

    }
    else if(userChoice===compChoice){
       ;
        msg.innerText=`It is a TIE this round! You both chose ${compChoice}`;
        msg.style.backgroundColor="gray";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        if(compScore===5){
    gameOver("comp");
    return;
}
      
       msg.innerText=`You LOST this round! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor="red";
    }

}
const computerChoice=()=>{
    const options=["rock","paper","scissors"];
    const idx=Math.floor(Math.random()*3);
    return options[idx];
}


function gameOver(winner) {
    gameEnd=true;
    if (winner === "user") {
        msg.style.backgroundColor="#FFD700";
        msg.innerText = " Congratulations! You won the game!";
        msg.style.color="violet";
        confetti({
            particleCount: 250,
            spread: 180
        });
    } else {
        msg.style.backgroundColor="black";
        msg.style.color="white";
        msg.innerText = " Computer wins the game!";
    }
}