//access modifiers
//public, private, protected

class Car{
    name: string='Honda'; // public by default
   protected model: string='City'; // can be accessed in the class and its subclasses
   private year: number=2020; // can be accessed only in the class
   readonly color: string='Red'; // can be accessed only in the class and its subclasses, but cannot be modified
}

class Honda extends Car{
    display(): void {
       // this.color='Blue'; // not accessible, will throw an error
        console.log(this.name); // accessible
        console.log(this.model); // accessible
        console.log(this.color); // accessible
        //console.log(this.year); // not accessible, will throw an error
    }}

    let car1:Honda=new Honda();
    console.log(car1.name); // accessible
    //console.log(car1.model); // not accessible, will throw an error
    //console.log(car1.year); // not accessible, will throw an error