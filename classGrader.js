const prompt = require("prompt-sync")();


let numberOfStudents = Number(prompt("Enter number of students: "));
while (isNaN(numberOfStudents) || numberOfStudents < 1 || !Number.isInteger(numberOfStudents)){
	console.log("Invalid input. Enter a number from 1 above");
	let numberOfStudents = Number(prompt("Enter number of students: "));
}

let numberOfQuiz = Number(prompt("Enter number of Quizzes taken: "));
while (isNaN(numberOfQuiz) || numberOfQuiz < 1){
	console.log("Invalid input. Enter a number from 1 above");
	let numberOfQuiz = Number(prompt("Enter number of Quizzes taken: "));
}

const scores = [];
// I'd use this one to handle collection of the scores for student
for (let student = 0; student < numberOfStudents; student++){
	console.log("\n----Student" + (student + 1) + "----");
scores[student] = [];

  for (let quiz = 0; quiz < numberOfQuiz; quiz++){
    let score = Number(prompt("Score for Quiz " + (quiz+ 1) + ": "));

    while (isNaN(score) || score < 0 || score > 100) {
    	console.log("Invalid score. Enter a number between 0 and 100.");
    	score = Number(prompt("Score for Quiz " + (quiz+ 1) + ": "));
    }
	scores[student][quiz] = score;
    }
}

let header = "STUDENT\t\t";
for (let quiz = 0; quiz < numberOfQuiz; quiz++) {
  header += "QZ" + (quiz + 1) + "\t";
}
header += "AVG";
console.log(header);
console.log("--------------------------------------");

for (let student = 0; student < numberOfStudents; student++) {
  let studentTotal = 0;
  let row = "Student " + (student + 1) + "\t";

  for (let quiz = 0; quiz < numberOfQuiz; quiz++) {
    row += scores[student][quiz] + "\t";
    studentTotal += scores[student][quiz];
  }

  let studentAverage = studentTotal / numberOfQuiz;
  row += Math.round(studentAverage * 10) / 10;
  console.log(row);
}
console.log("--------------------------------------");

const quizAverages = [];
let bestQuiz = 0;
let quizLine = "\nQuiz averages:";

for (let quiz = 0; quiz < numberOfQuiz; quiz++) {
  let quizTotal = 0;

  for (let student = 0; student < numberOfStudents; student++) {
    quizTotal += scores[student][quiz];
  }

  quizAverages[quiz] = quizTotal / numberOfStudents;
  quizLine += "  QZ" + (quiz + 1) + ": " + Math.round(quizAverages[quiz] * 10) / 10;

  if (quizAverages[quiz] > quizAverages[bestQuiz]) {
    bestQuiz = quiz;
  }
}

console.log(quizLine);
console.log("Best quiz: Quiz " + (bestQuiz + 1) + " (avg " + Math.round(quizAverages[bestQuiz] * 10) / 10 + ")");