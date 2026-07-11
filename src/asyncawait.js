//async await : just syntax on top of JS promise to improve callback hell and promises chain
//async is used with functions - will always return promise
//await is used in function body


async function print()
{
    console.log('aBHBSDHJDS')
}

print();

async function getNumber(num)
{ 
   if (num>10)
   {
    return 100;
}
else{
    throw new Error("Something went wrong");
}
}

//console.log(getNumber()); // Promise {100}

/*getNumber().
then((result)=>console.log(result))*/
try{
let t1= await getNumber(10)
console.log(t1)
}
catch(err)
{
    console.log(err.message)
}

// How to handle catch and finally with Async

