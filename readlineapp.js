cosnt readline = require('readline');

let userName = readline.question("What is your name?");

let questionNumberOne =readline.question("What confuses you about conversions?");

let questionNumberTwo =readline.question("What do you think is the best naming convention for JavaScript and why?");

let questionNumberThree =readline.question("What are the data types used in JavaScript?");

let questionNumberFour =readline.question("Why are vague and nondescriptive variable names bad in Javascript?");

let questionNumberFive =readline.questionInt("What number is an example of one of the numerical data types in JavaScript?");

console.log("Hello " + userName + "!");
console.log("You said that " + questionNumberOne + " confuses you about conversions.");
console.log("You think that " + questionNumberTwo + " is the best naming convention for JavaScript because of its readability.");
console.log("You said that the data types used in JavaScript are " + questionNumberThree + ".");
console.log("You said that vague and nondescriptive variable names are bad in JavaScript because " + questionNumberFour + ".");
console.log("You said that an example of one of the numerical data types in JavaScript is " + questionNumberFive + ".");            
