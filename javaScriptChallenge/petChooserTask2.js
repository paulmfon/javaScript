const prompt = require('prompt-sync')();
function petChooser(){
	let name = prompt("Enter a pet name:");

	if(name === "dog"){

return ("Woof! Dogs are awesome!");
	} else {
	   return ("Cool choice, but i love dogs!");
	
	}
    }

console.log(petChooser());