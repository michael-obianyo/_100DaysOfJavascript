const prompt = require("prompt-sync")();

number = prompt("Please enter a number please: ");

if (number < 0){
	let newNumber = number * -1;
			const str = String(newNumber);
			const digit = Number(str[0]);
			let middle = 2 * digit;
			console.log(1 + ((newNumber - middle - 1) % 9));
}
else if (number === 0) {
	console.log(0);
}
else {
	console.log(1 + (number - 1) % 9);
}
