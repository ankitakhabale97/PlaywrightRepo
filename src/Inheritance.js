

class Car
{
speed=100;

start()
{
    console.log('This is Start method')
}
stop()
{
    console.log('This is stop method')
}
refuel()
{
    console.log('This is Refuel')
}
}

class BMW extends Car{
    speed=200

   start()
{
    console.log('This is child Start method')
}
}
/*
let bmw1=new BMW();
console.log(bmw1.speed) // If same variable is present is child then the preference is given to Child class
bmw1.start()// method overriding
bmw1.stop() // inheritance

*/
let car=new Car();
console.log(car.speed) 
car.start()