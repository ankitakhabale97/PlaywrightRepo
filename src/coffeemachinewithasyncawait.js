


async function startMachine()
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

async function boilWater()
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
async function addCoffee()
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

async function coffeeServed()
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

async function makecoffee()
{
    await startMachine();
    await boilWater();
    await addCoffee();
    await coffeeServed();
}

makecoffee();