
function getNumber()
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>
    {
       reject(500)
    },1000)})
}

function getName()
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>
    {
       reject('Ankita')
    },1000)})
}

function getresponsecode()
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>
    {
       reject(500)
    },2000)})
}



//PromiseAll - All or nothing
//if even 1 of the promise fails All of it failed
/*Promise.all([getNumber(),getName(),getresponsecode()])
.then((result)=> console.log(result))
.catch((error)=> console.log(error))
*/

//race - whoever is finishing first it takes value of it either Resolve or Reject does not matter
/*
Promise.race([getNumber(),getName(),getresponsecode()])
.then((result)=> console.log(result))
.catch((error)=> console.log(error))
*/

//All settled - returns the status fullfilled or reject
/*Promise.allSettled([getNumber(),getName(),getresponsecode()])
.then((result)=> console.log(result))
.catch((error)=> console.log(error))
*/

//Promise.any - returns first promise which is resolved and ignores the rejection
/*Promise.any([getNumber(),getName(),getresponsecode()])
.then((result)=> console.log(result))
.catch((error)=> console.log(error))*/

console.log(await Promise.race([getNumber(),getName(),getresponsecode()]))