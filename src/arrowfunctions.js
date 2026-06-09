//Arrow functions has no name and are always anonymous. They are best suited for non-method functions, and they cannot be used as constructors. They also do not have their own 'this' context, which means they inherit 'this' from the parent scope.
//No function keyword . Used in callback functions
//Example 1: Basic Arrow Function
let printhelloworld= ()=> {
    console.log("Hello, World!");
}
printhelloworld(); // Output: Hello, World!

//Example 2: Arrow Function with Parameters
let add =(a,b) =>
{
return a+b;
}
console.log(add(5,3)); // Output: 8

//if there is only 1 parameter, we can omit the parentheses

let printName = name => console.log(`Hello, ${name}!`);
printName("Alice"); // Output: Hello, Alice!

//give string and convert it to lowercase
let lowerCaseString = str => str.trim().toLowerCase();
console.log(lowerCaseString("HELLO. ")); // Output: hello

//give string and convert it to uppercase

let upperCaseString = s1 => s1.toUpperCase();
console.log(upperCaseString("hello")); // Output: HELLO

// arrow function with spread operator
let printEmployeeDetails = (...empnames) =>{
    console.log(empnames);
   
}
printEmployeeDetails("Alice", "Bob", "Charlie"); // Output: [ 'Alice', 'Bob', 'Charlie' ]

//arrow function with array method
let numbers = [1, 2, 3, 4, 5];

//array function with Objects
let employees = {
     name: "Alice", 
     age: 30 ,
     salary : 50000
}

let printuserinfo = ({name,salary}) => 
    {
console.log (name,salary);
    }

    printuserinfo(employees); // Output: Alice is 30 years old.

    //arrow function with IIFE
    (() =>
    {
console.log("This is an IIFE using an arrow function!");
    }) ();