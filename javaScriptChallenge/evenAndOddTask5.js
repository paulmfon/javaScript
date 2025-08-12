const prompt = require('prompt-sync')();

let input = prompt("Enter a whole number:");

let number = parseInt(input);
if (isNaN(number) || !Number.isInteger(Number(input))) {
    console.log("Please enter a valid whole number!");
} else {
    if (number % 2 === 0) {
        console.log("Even!");
    } else {
        console.log("Odd!");
    }
}