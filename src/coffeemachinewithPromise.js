


function startMachine()
{   
    //returning Promise with resolve function
   //return Promise.resolve(100)


   // this is called returning object of Promise
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            console.log('Machine Started')
             resolve();
        },4000);
       
    });

}

function boilWater()
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            console.log('Water boiled')
            resolve();
        },2000);
        
    });

}
function addCoffee()
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            console.log('Coffee powder Added')
            resolve();
        },2000);
        
    });

}

function coffeeServed()
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            console.log('Coffee Served')
            resolve();
        },2000);
        
    });

}

startMachine()
.then(()=> boilWater())
.then(()=>addCoffee())
.then(()=> coffeeServed())
.then(()=> console.log('Enjoy your coffee'))