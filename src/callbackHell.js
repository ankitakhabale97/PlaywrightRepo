

//pyramid of Doom

function startmachine(callback)
{ 
    setTimeout(()=>
    { 
        console.log('Machine started')
        callback();
    },3000)
}

function boilWater(callback){
    setTimeout(()=>
    { 
        console.log('Boiling Water')
        callback();
    },5000)

}

function coffeeBrewing(callback)
{
    setTimeout(()=>
    { 
        console.log('Coffee Brewed')
        callback();
    },2000)
}


function ServeCoffee(callback)
{
    setTimeout(()=>
    { 
        console.log('Coffee SERVED')
        callback();
    },2000)
}


// 
startmachine(()=>{
    boilWater(()=>{
        coffeeBrewing(()=>{
            ServeCoffee(()=>{
                console.log('Emjoy your coffee')
            })
        })
    })
})