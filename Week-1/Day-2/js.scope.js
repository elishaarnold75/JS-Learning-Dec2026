/* Developer: Elisha Arnold */

//Scopes within JavaScript

//Types of scope

//Global Scope ***
// Global Scope refers to variables that are accessible from anywhere in the code.
//Example:

var globalVar = "I am Global";
//beggining of a Block Function
function checkGlobalScope() {
    console.log(globalVar); // accesible here
}
//End of Block function
console.log(globalVar); // accessible here also

//2. Block Scope ***
// Block Scope refers to variables that are only accessible within the block they are defined in.
//Example:

{
    let blockVar = "I am Block Scoped";
    console.log(blockVar); // accessible here

}
console.log(blockVar); // not accessible here, will throw an error


//3. function/local scope
//function scope refers to variables that are accessible only within the function or block where they are defined.
//Example:

function checkLocalScope() {
    var localVar = "I am Local";
    console.log(localVar); // accessible here
}
console.log(localVar); // not accessible here, will throw an error

