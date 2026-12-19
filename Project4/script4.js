let randomNumber = parseInt((Math.random()*10)+1);
const submit = document.querySelector("#submit");
const userInput = document.querySelector("#guessField");
// .value laga sakte ho value lene keliye but dusra aaroach try kro
const guessSlot = document.querySelector(".guesses");
const remaining = document.querySelector(".lastResult");
const low0rHi = document.querySelector(".low0rHi");
const startOver = document.querySelector(".resultParas");
const p = document.createElement('p');
let prevGuess = [];
let numGuess = 1;
let playGame = true;
if(playGame){
submit.addEventListener('click', function(e){
    e.preventDefault()
    const guess = parseInt(userInput.value)
    validateGuess(guess)
})
}
function validateGuess(guess){
    // check krega ki input value valid h ki nahi
    if(isNaN(guess)){
        alert('Please Enter a Valid Number')
    }else if(guess<1){
         alert('Please Enter a Number Greater than 1')
    }else if(guess>100){
         alert('Please Enter a Number Less than 100')
    }else{
        prevGuess.push(guess)
        if(numGuess===11){
            displayGuess(guess)
            displayMessage(`Game Over. Random number was ${randomNumber}`)
            endGame()
        }else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}
function checkGuess(guess){
    // batayega input value equal h low h ki high h random number ke
    if(guess===randomNumber){
        displayMessage(`You guessed it right. Number is ${randomNumber}`)
        endGame()
    }else if(guess<randomNumber){
        displayMessage(`Number is too low`)
    }else if(guess>randomNumber){
        displayMessage(`Number is too high`)
    }
}
function displayGuess(guess){
    // array of previous value and remaining chances and value ko display or clean krega
    userInput.value = ""
    guessSlot.innerHTML+= `${guess}  `
    numGuess++
    remaining.innerHTML= `${11-numGuess}`
}
function displayMessage(message){
    // ye batayega ki entered value low h ki high h
    low0rHi.innerHTML =`<h2>${message}</h2>`
}
function endGame (){
    // conditon for ending game
     userInput.value=""
     userInput.setAttribute('disabled',"")
     p.classList.add('button')
     p.innerHTML= `<h2 id="newGame">Start new game</h2>`
     startOver.appendChild(p)
     playGame= false
     newGame()
}
function newGame (){
    // condition for starting new game
    const newGameButton = document.querySelector('#newGame')
    newGameButton.addEventListener('click', function(e){
                randomNumber=parseInt((Math.random()*10)+1);
                prevGuess=[]
                numGuess=1
                guessSlot.innerHTML=''
                 remaining.innerHTML= `${10-numGuess}`
                 userInput.removeAttribute('disabled')
                 startOver.removeChild(e)
                 playGame=true
    })

}
