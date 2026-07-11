//anonymous function : function with No Name

var test = function (a,b)
{
    let c = a+b;
    return c;
}

console.log(test(2,3));

//calculator

let add = (a,b)=> a+b;
let sub = (a,b)=> a-b;
let mul = (a,b)=> a*b;
let div = (a,b)=> a/b;

//utility function
function calculator(callback,a,b)
{
    console.log('this is calculator')
    return callback(a,b)
}

//user using calculator
console.log(calculator(div,4,5))

function getUserdetails(callback,userobj){
    callback(userobj)
}

getUserdetails((user)=>{
    console.log(user.name)
},{name:'Ankita'})