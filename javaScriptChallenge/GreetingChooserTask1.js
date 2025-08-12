const prompt = require('prompt-sync')();
function greetingChooser(){
    let name = prompt("Please enter your name: ");
    if (name === "Alex") {
        return "Hello, friend!";
    } else if (name !== "") {
        return "Hi, Stranger!";
    } else {
        return "Hello, " + name + "!";
    }
}

console.log(greetingChooser());
