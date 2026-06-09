//function expression stores a function in a variable. It is an anonymous function because it does not have a name.

var add = function getdata(x,y)
{
    return x+y;
}

console.log(add(2,3));

console.log (add.name);