const prompt = require('prompt-sync')();
function favoriteNumber(){
   let number = prompt("Guess a number:");
   
   if(number === "7"){
	return ("Thats my favourite number!");
	} else {
	return ("Nice try,guess again!");

	  }
	}

console.log(favoriteNumber());