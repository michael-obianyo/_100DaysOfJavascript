const prompt = require("prompt-sync")();

const sizeOfSeats = [false, false, false, false, false, false, false, false, false, false];

console.log("\n			WELCOME TO CATASTROPHE AIRLINE RESERVATION SYSTEM\n")
let seatsTaken = 0;

while (seatsTaken < 10){

let typeOfSeats = Number(prompt("Please type 1 for First Class, Please type 2 for Economy: "));
let seat = "";
	switch (typeOfSeats){
	case 1:
		for (let index = 0; index < 5; index++){
			if (sizeOfSeats[index] === false){
				seat = index;
				break;
			}
		}
		if (seat === ""){
			let anotherSeatFirst = prompt("First Class is full, you no get level... so book Economy? (yes/no)");
			if (anotherSeatFirst.toLowerCase() === "yes" ){
				for (let i = 0; i < 5; i++){
					if(sizeOfSeats[i] === false){
						seat = i;
						break;
					}
				}
			}
			else{
				console.log("Next Flight leaves in 3 hours.")
			}
		}
		break;

	case 2:
		for(let indexEconomy = 5; indexEconomy < 10; indexEconomy++){
			if (sizeOfSeats[indexEconomy] === false){
				seat = indexEconomy;
				break;
			}
		}
		if (seat === ""){
			let anotherSeatEconomy = prompt("Economy is full, you be odogwu enter First class... (yes/no)");
			if (anotherSeatEconomy.toLowerCase() === "yes"){
				for (let iOfTwo = 0; iOfTwo < 5; iOfTwo++){
					if(sizeOfSeats[iOfTwo] === false){
						seat = iOfTwo;
						break;
					}
				}
			}
			else{
					console.log("Next Flight leaves in 3 hours");
			}
		}
		break;
	default:
		console.log("Invalid choice. Please put 1 or 2.");
		break;
	}
	if (seat !== ""){
	sizeOfSeats[seat] = true;
    seatsTaken++;

    let section = "Economy";
    if (seat < 5) {
      section = "First Class";
    }

    console.log("\n+++*__ BOARDING PASS ___*+++");
    console.log("\nSeat number: " + (seat + 1));
    console.log("\nWhere you are flying: " + section);
    console.log("***************************");
	}

let exitingTheApplication = prompt("Do you want to exit the application? (yes/no): ");
  if (exitingTheApplication.toLowerCase() === "yes") {
    console.log("Thank you for using Catastrophe Airline. Hope you died full of joy!");
    break;
	}
	else if(exitingTheApplication.toLowerCase() === "no"){
		continue;
	}
	else{
		console.log("Invalid input Oga");
		break;
	}
}

