
// Part 1: Variables and Scope

// 1. Explain how var works in JavaScript. What is variable hoisting? Give a code example.

/**
 * var is a kwyword used to define a variable in js
 * it\s a function scope the variable define by var take the scobe of it's neerest function it belons and if it's
 * defined in the global it be global scobe and can be accessed from any wher
 *
 * - variable hoisting is a behavior in js where the variable declaration is hoiste  to the top of the file so that can be used
 * before the line at which it initialized in
 * and the value of it is undefined if you try to initalize ig
 */
console.log(x); // undefined
var x = 10;
console.log(x); // 10

// 2. What is the scope of a variable declared with var inside a function? What about inside a block (e.g., an if statement)?

/**
 *
 * it\s a function scope the variable define by var take the scobe of it's neerest function it belons and if it's
 * defined in the global it be global scobe and can be accessed from any where
 *
 * the var not block scpe it's a function so the variable defined by var in block can be accessed out of the block
 *
 *
 */
// 3. List all JavaScript primitive types in ES5. Give an example of each.
/**
 * number : 1,1.2
 * string : "abdelfattah"
 * boolean : true, false
 * null : null
 * undefined : undefined
 *
 */
// 4. What is the difference between a primitive type and an object type?
//  Give an example where this difference is important.
/**
 *
 * the primative types comparasion occur by value but in object get by the reference
 * and in object there's a pointer refer to the data at which the object containing
 * but in primative : the variable refer to the data
 *
 *
 *
 */
// primiative
var x = 10;
var y = 10;
console.log(x == y); // true
console.log(x != y); // false
// object
var x = [];
var y = [];
console.log(x == y); // flase
console.log(x != y); // true

// 5. Create a number, string, and boolean using both literal and constructor syntax.
//  Show the difference in their types using typeof.

// literal
var num = 10;
console.log(typeof num); // number
var name2 = "abdeldfattah";
console.log(typeof name2); // string
var isAdult = true;
console.log(typeof isAdult); // boolean

// constructor

var num = new Number(10);
console.log(typeof num); // object
var name1 = new String("abdeldfattah");
console.log(typeof name1); // object
var isAdult = new Boolean(true);
console.log(typeof isAdult); // object

// 6. Why is it generally recommended to use literals instead of constructors for primitive types?
/**
 * faster, cleaner, get expected output in comparasion
 */

// 7. Given the following code, what will be the output? Explain why.
//    var x = 123.4567;
//    console.log(x.toFixed(2));
//    console.log(x.toPrecision(4));

var x = 123.4567;
console.log(x.toFixed(2)); // 123.46
console.log(x.toPrecision(4)); // 123.5

// 8. What is NaN? How can you check if a value is NaN? Give an example.
/**
 * NaN ; number value represents the output of a wrong casting or mathmatical of number
 * indecating that the output is not a valid number
 *
 * you can use isNaN method
 */

// 9. What is the difference between parseInt, parseFloat, and Number? Give an example for each.
/**
 * parseInt(x) : explicit cast the value of x to integer value and return NaN if it
 * not valid operation
 *
 *  parseFloat(x) : explicit cast the value of x to float value and return NaN if it
 *  not valid operation
 *
 * Number(x) : same as  parseFloatbut less restrict as it make trim to the input is it string and
 * parse the first digits and remove the triling non digit chars
 */

// 10. What is the difference between implicit and explicit type casting? Give an example of each.
/**
 * implicit : casting done without interaction of me
 * like mathmaical operations on different types or comparasion operators
 *
 * explicit : when i want to case value to specific value by using one of the casting methods like parseInt
 *
 */

//implicit
console.log("ahmed" + 2); // ahmed2
console.log(true + 2); // 3
console.log("3" - 2); // 1
console.log("3" == 3); // true

//explicit

x = prompt("enter your birth year : ");
console.log("age = " + String(2025 - Number(x))); // age = 24

// 11. What will be the result and type of the following expressions? Explain your answer.
// 	- true + 5
// 	- "10" - 2
// 	- 12 - "1a"
// 	- 5 / 0
// 	- 5 + undefined

/**
 * true + 5 = 6
 *      EXBLICIT CASTING FOT TRUE TO NUMBER VALUE TO BE 1
 *      AND SUMMTION OF 5 + 1 BECOME 6
 *
 * "10" - 2  = 8
 *      exblicit casting of "10" to be 10as number and do subtraction 10 - 2 become 8
 *
 * 12 - "1a"  = NaN
 *      exblicit casting of "1a" to be number but fail and get NaN and do subtraction 12 - NaN become NaN
 *
 * 5 / 0 : Infinity
 *
 * 5 + undefined : NaN :
 *      invalid number operation
 */

// 12. What will be logged to the console in the following code? Explain each step.
// 	var a = "15.5";
// 	var b = +a;
// 	console.log(b, typeof b);
/**
 * var a = "15.5";
 *
 * 	var b = +a; // exblicit casting to a from string to number value and be 15.5 number
 *
 * console.log(b, typeof b); : 15.5 number
 */

// 13. What will be the output of:
// var result = 20 > true < 5 == 1;
// console.log(result);
// Explain why.
/**
 * var result = 20 > true < 5 == 1;  > true
 * evaluatethe expression from left to right and de imblicit casting to get better results and goes as follow
 *  (20 > true < 5 == 1) => (true < 5 == 1) => (true == 1) => true
 */

// 14. Write a function that takes a string and returns true if it
// can be converted to a valid number, and false otherwise.

function valid_str(text) {
  return isFinite(text);
  //  return !isNaN(text);
}

// 15. Write a program that prints all numbers from 1 to 20 using a while loop.
var i = 1;
while (i < 21) {
  console.log(i);
  i++;
}

// 16. Write a program that asks the user to enter numbers
// until they enter 0, using a do...while loop. After the loop ends,
// print the sum of all entered numbers (excluding 0).

var sum = 0;
do {
  var num = Number(prompt());
  sum += num;
} while (num != 0);

console.log(sum);

// 17. Write a program that takes a number from 1 to 7 and
// prints the corresponding day of the week using a switch statement.
//  Use a for loop to test your program with all numbers from 1 to 7.

var weekDays = {
  1: "suterday",
  2: "sunday",
  3: "monday",
  4: "tuseday",
  5: "wendsday",
  6: "thursday",
  7: "friday",
};

function printWeekDay(num) {
  switch (num) {
    case 1:
      return "suterday";
      break;
    case 2:
      return "sunday";
      break;
    case 3:
      return "monday";
      break;
    case 4:
      return "tuseday";
      break;
    case 5:
      return "wendsday";
      break;
    case 6:
      return "thursday";
      break;
    case 7:
      return "friday";
      break;

    default:
      return "";
      break;
  }
}

for (var i = 1; i < 8; i++) {
  console.log(printWeekDay(i));
}
