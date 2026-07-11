// callback

function test (callback)
{
    console.log('Hello')
    callback();
}

function print()
{
    console.log('Print')
}

function print2()
{
     console.log('Print2')
}

let coding = function doCoding(){
    console.log('this is coding')
}
test(print);
test(coding);

test(function (){
    console.log('This is Anon function callback')
})

test(()=>
{
    console.log('This is arrow function callback')
})




function getUserData(callback)
{
    setTimeout(()=>
    {
let user ={
    name:'ANkita',
    job:'asffgf',
    age:43
}
callback(user);
    }, 4000 )
}

getUserData((user)=>
{
    console.log(user)
})