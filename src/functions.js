//function is a block of code designed to perform a particular task. It is executed when "something" invokes it (calls it).
//it is reusable, it can be called multiple times with different arguments to produce different results.\
//Function within class is called method.

function demoFunction(x,y) {
    console.log("this is a demo function" + (x+y));
    return 100;

}
//console.log(demoFunction(12,4)); // calling the function to execute it

let result=demoFunction(12,4); // storing the return value of the function in a variable
console.log(result); // printing the result


function launchbrowser()
{
   console.log("launching the browser");
    return false;
}
let browserresult = launchbrowser();

if (browserresult) {
    console.log("browser launched successfully");
}
else {
    console.log("browser launch failed");
}

//No method overloading in JavaScript

