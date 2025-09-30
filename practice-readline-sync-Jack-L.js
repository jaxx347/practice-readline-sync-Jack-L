const input = require('readline-sync');
let name = input.question("Hello! and thank you for taking my quiz! What is your name? : ");
let answer1 = input.question(("Welcome ") + name + (", please give an example of a boolean value: ")); //True / False
let answer2 = input.question("How many primitive data types are there for Javascript?: "); // 7
let answer3 = input.question("Give an example of an integer that would return a false boolean value: "); // 0
let answer4 = input.question("What operator do you use to determine the type of data of the operand?: "); // typeof
let answer5 = input.question("Which Javascript data type is non-primitive and used to store collections of key-value pairs?: "); // Object
console.log(("Thank you ") + name + (" for taking my quiz! your answers are: " ))
console.log(answer1);
console.log(answer2);
console.log(answer3);
console.log(answer4);
console.log(answer5);


