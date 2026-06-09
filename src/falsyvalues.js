//falsy values in JavaScript
//falsy values are values that are considered false when evaluated in a boolean context. 
//There are 6 falsy values in JavaScript:
//1. false
//2. 0 (zero) -0 0n
//3. "" (empty string)
//4. null
//5. undefined
//6. NaN (Not a Number)

//Example 1: Using falsy values in an if statement
if (10)
{
    console.log("This will be printed because 10 is a truthy value.");
}else
{
    console.log("This will not be printed because 10 is not a falsy value.");
}

if (0)
{
    console.log("This will not  be printed because 0 is a falsy value.");
}else
{
    console.log("This will  be printed because 0 is a falsy value.");
}

if ("")
{
    console.log("This will not  be printed because '' is a falsy value.");
}else
{
    console.log("This will  be printed because '' is a falsy value.");
}