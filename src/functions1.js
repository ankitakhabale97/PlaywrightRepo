
/**
 * Adds two values together.
 * @param {number} x 
 * @param {number} y 
 * @returns number
 */
function addition(x,y) 
{
    return x+y;
}

//console.log(addition(5,'Abc')); // 5Abc'));// calling the function will be in stack memory

function add()
{
    console.log(addition(5,8)); // these are called arguments
}
add();
/*
function login()
{
    console.log('Login successful');
    login();
}

login(); // stack overflow error because of infinite recursion. Each time the function calls itself, a new frame is added to the call stack, and if there is no base case to stop the recursion, it will keep adding frames until the stack limit is reached, resulting in a stack overflow error.*/