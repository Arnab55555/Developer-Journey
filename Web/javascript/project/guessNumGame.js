let random = parseInt(Math.random() * 100 + 1)

const form = document.querySelector('form')

const guessNumber = document.querySelector("#guessNumber")

const guessButton = document.querySelector("#guessButton")

const guessedNum = document.querySelector("#guess")

const guessRemaining = document.querySelector("#guessRemaining")

const addMessage = document.querySelector(".p")

const newButton = document.createElement("button")

let previousGuess = []
let attempts = 1

guessRemaining.innerHTML = `${11 - attempts}`

let playGame = true


if(playGame){
    guessButton.addEventListener('click', function(e){
        e.preventDefault()
        const guess = parseInt(guessNumber.value)
        validateGuess(guess)
    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        displayMessage(`Enter a valid number from 1 to 100.`)
    } 
    else if (guess < 1){
        displayMessage(`Enter a valid number from 1 upto 100.`)
    }
    else if (guess > 100){
        displayMessage(`Enter a valid number from 1 to 100`)
    } 
    else{
        previousGuess.push(guess)
        if (attempts === 10){
            displayGuess(guess)
            displayMessage(`GAME OVER! The number was ${random}`)
            endGame()
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess === random){
        displayMessage(`You guessed the number right.`)
        endGame()
    }
    else if (guess > random) {
        displayMessage("You gues too high number")
    }
    else {
        displayMessage("You guess too low number")
    }
}

function displayMessage(message){
    addMessage.innerHTML = message
}

function displayGuess(guess){
    guessNumber.value = ''
    guessedNum.innerHTML = ` ${previousGuess} `
    attempts += 1
    guessRemaining.innerHTML = `${11 - attempts}`
}

function endGame(){
    guessNumber.value = ''
    guessNumber.setAttribute('disabled', ' ')
    guessButton.setAttribute('disabled',' ')
    playGame = false
    newButton.classList.add('button')
    newButton.innerHTML = `New Game`
    form.appendChild(newButton)
    newButton.addEventListener('click', function(e){
    playAgain()
    })

}

function playAgain(){
    random = parseInt(Math.random() * 100 + 1)
    previousGuess = []
    attempts = 1
    guessRemaining.innerHTML = `${11 - attempts}`
    playGame = true
    guessNumber.disabled = false;
    guessButton.disabled = false;
    newButton.remove();
}
