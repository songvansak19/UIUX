const min = 1;
const max = 100;

let randomNum = Math.floor(Math.random() * max) + min;
let myBtn = document.getElementById("myBtn");
let answer = document.getElementById("answer");
let attempt = 0;

answer.textContent = `Guess the number between ${min} and ${max}!`;

myBtn.onclick = function() {
    let myInput = document.getElementById("myInput");
    let guess = myInput.value;
    if (guess === "") {
        answer.textContent = `You didn't enter anything!`;
        myInput.value = "";
        myInput.focus();
    }
    else if (isNaN(guess)) {
        answer.textContent = `Please enter number only!`;
        myInput.value = "";
        myInput.focus();
        attempt ++;
    }
    else if (guess < min || guess > max) {
        answer.textContent = `Please enter a number between ${min} and ${max} only!`;
        myInput.value = "";
        myInput.focus();
        attempt ++;
    }
    else if (guess < randomNum) {
        answer.textContent = "Your number is too small";
        myInput.value = "";
        myInput.focus();
        attempt ++;
    }
    else if (guess > randomNum) {
        answer.textContent = "Your number is too big";
        myInput.value = "";
        myInput.focus();
        attempt ++;
    }
    else if (guess == randomNum) {
        answer.textContent = `You are correct! the number is ${randomNum}, it took you ${attempt} attempt(s).`;
        myInput.value = "";
        myInput.disabled = true;
        myBtn.disabled = true;
    }
}

