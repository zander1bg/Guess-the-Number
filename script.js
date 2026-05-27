
let randomNumber = Math.floor(Math.random() * 100) + 1;
let moves = 0;

document.querySelector('.js-input-number').addEventListener('keydown',function(event) {
    if (event.key === 'Enter') {
        guess()
    }
});


function guess() {
    let myGuess = Number(document.querySelector('.js-input-number').value);
    document.querySelector('.js-input-number').value = ''; 
    moves++;
    document.querySelector('.moves').innerHTML = `Опити: ${moves}`;

    if (myGuess === randomNumber) {
        document.querySelector('.result').innerHTML = `Позна! Числото е ${randomNumber}`;
        document.querySelector('.js-input-number').disabled = true;
        document.querySelector('.js-guess-number').disabled = true;
        document.querySelector('.history').innerHTML += `Позна!`;

    } else if (myGuess < randomNumber) {
        document.querySelector('.history').innerHTML += `${myGuess} --> Нагоре!<br>`;
        document.querySelector('.result').innerHTML = `Опитай отново`;
        
    } else {
        document.querySelector('.history').innerHTML += `${myGuess} --> Надолу!<br>`;
        document.querySelector('.result').innerHTML = `Опитай отново`;
        
    }
}
function newGame(){
    location.reload()
}