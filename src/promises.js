//Promises

//Pending 
//resolve
//reject

/*
//promise object
let myPromise= new Promise((resolve,reject)=>
{
    console.log('do something')
    let success=false

    if(success)
    {
        resolve('Pizza');
    }
    else
    {
        reject('Order failed')
    }
})

//then - if promise returns resolve
//catch - if promise returns reject
//finally - will return irrespective
myPromise
.then((result)=>
{
console.log(result)
})
.catch((error)=>
{
console.log(error)
})
.finally(()=>
{
    console.log('Finally')
})*/

function getUserInfo(userid)
{
    return new Promise((resolve,reject)=>{

       setTimeout(()=>
    {
        if(userid<=0)
            {
              reject('Invalid Userid')
            }
        else{

            let userinfo={
                Name:'Ankita',
                Age:10
            }
            resolve(userinfo)
        }
    },4000)
        
    })
    
}

getUserInfo(100)
.then((userinfo)=>console.log(userinfo))
.catch((error)=>console.log(error))
.finally(()=> console.log('App close'))

getUserInfo(0)
.then((userinfo)=>console.log(userinfo))
.catch((error)=>console.log(error))
.finally(()=> console.log('App close'))