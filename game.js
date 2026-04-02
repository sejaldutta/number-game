let rannum = parseInt(Math.random()*100 +1);
const submit= document.querySelector("#sbt");
const Userguess=document.querySelector('#Userguess');
const prevguess=document.querySelector('.prevguess')
const guessremain=document.querySelector('.guessremain')
const loworhi=document.querySelector('.loworhi')
const startover=document.querySelector('.result')
const p = document.createElement('p')
p.setAttribute('class','growmore')
let playGame=true;
let guessnum=1;
let guessslot=[];
if(playGame){
    submit.addEventListener('click',function(e){
        e.preventDefault();
        const UserInput = parseInt(Userguess.value);
        // console.log(UserInput)
        Valdiation(UserInput);
    })
}
function Valdiation(input){
    
    if(isNaN(input) ){
        alert('Please enter a valid number')
    }else if(input<1)
        {alert ("Please enter a number greater than one")}
    else if(input>100)
        {alert("Please enter a number less than 100")}
    else{
        guessslot.push(input);
if( guessnum>10){
   message(`<p id="grow">GameOver</p> <br> Random number was ${rannum}`);
   endgame()
}
else{
    displayguess(input);
    check(input)
}
    }
}
function displayguess(guess){
  
    Userguess.value = ''
    prevguess.innerHTML += `${guess}, `
    guessremain.innerHTML = `${10-(guessnum)}`
    guessnum++
}

function check(guess){
    if(guess===rannum){
        message(`Yay! You Won`);
        endgame()
    }
    else if(guess > rannum){
        message(`number is too high`)
    }else if(guess < rannum){
        message(`number is too low`)
    }

}
function message(input){
    loworhi.innerHTML=`<h2>${input}</h2>`
}
function endgame(){
    Userguess.value='';
    Userguess.setAttribute('disabled','');
    submit.setAttribute('disabled','')
    p.classList.add('button');
    p.innerHTML= `<h2 id="newGame">Start new Game</h2>`;
    startover.appendChild(p);
    p.style.cursor="pointer"
    playGame=false;
    newgame()
    
}
function newgame(){
    const startgame=document.querySelector('#newGame')
    startgame.addEventListener('click',function(e){
        rannum = parseInt(Math.random()*100 +1);
        guessslot=[];
        guessnum=1;
        loworhi.innerHTML='';
        prevguess.innerHTML='';
        guessremain.innerHTML= `10`;
        Userguess.removeAttribute('disabled');
        submit.removeAttribute('disabled')
        startover.removeChild(p)
        playGame=true;
    })
}