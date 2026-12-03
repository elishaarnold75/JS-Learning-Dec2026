/* Developer: Elisha Arnold */

// Scenario: A developer is trying to print the value of num3, but the console displays an error message.

//Troubleshoot this cod:

let num1 = 10;
let num2 = 20;

{
    let num3 = 30;
    console.log(num1);
    console.log(num2);
}
console.log(num3);

/* Questions:

Why does console.log(num3) produce an error?
// The error occurs because num3 is declared with let inside a block scope (the curly braces).
// Variables declared with let are only accessible within the block they are defined in.
// Therefore, num3 is not accessible outside of the block, leading to a ReferenceError when trying to log it.   

Why can Num1 and Num2 be accessed inside the curly-brace?
// Num1 and Num2 can be accessed inside the curly braces because they are declared in the outer scope (global scope).
// Variables declared in the outer scope are accessible within inner scopes, including block scopes.

How would you correct the code so that all three variables can be printed?
// To correct the code and allow all three variables to be printed, you can declare num3 in the outer scope (global scope) instead of inside the block. Here's the corrected code:

let num1 = 10;
let num2 = 20;
let num3 = 30; // Declare num3 in the outer scope

*/

// console.log(explain all your logic processes)