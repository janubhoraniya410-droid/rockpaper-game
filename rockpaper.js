let userscore=0;
let compscore=0;

let choices = document.querySelectorAll(".choice");
let msg= document.querySelector("#msg");
let userpara = document.querySelector("#user-score");
let comppara= document.querySelector("#comp-score");


let gencompchioce=()=>{
    const option = ["rock","paper","scissors"];
    const randid = Math.floor(Math.random()*3);
    return option[randid];
}

let drawGame=(userchoice,compchoice)=>{
    msg.innerText="game was draw.Play again";
    msg.innerText=`choices is same ${userchoice} and ${compchoice}`;
    
    
}

let showwinner=(userWin,userchoice,compchoice)=>{
           if(userWin){
            userscore++;
            userpara.innerText = userscore;
        
            msg.innerText=`You win! ${userchoice} beats ${compchoice}` ;
            
           }
           else{
            compscore++;
            comppara.innerText=compscore;
            
            msg.innerText=`You lose. ${compchoice} beats your ${userchoice}`
           }
}

const playgame= (userchoice)=>{
    console.log("user choice= ",userchoice)

    //computer choice

    let compchoice = gencompchioce();
    console.log("computer choice=",compchoice);



    if(userchoice === compchoice)
    {
             drawGame(userchoice,compchoice);
    }
    else{
        let userWin=true;

            if(userchoice==="rock"){
                //paper scisoor
                userWin=compchoice==="paper" ? false:true;
            }
            else if(userchoice==="paper"){
                //rock scissor
                userWin=compchoice==="rock" ? true:false;        /*"scisoors" ? false:true; */
            }
            else{
                //rock paper
               userWin=compchoice==="rock" ?false:true ;
            }

            showwinner(userWin,userchoice,compchoice);
        }

       

};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const choiceId = choice.getAttribute("id");
        
        playgame(choiceId);
    });
});