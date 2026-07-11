
//class is a blueprint for creating objects eg- Laptop
//class object is an instance of a class eg- dell laptop,macbook laptop
//class is a template for creating objects
//class is a user defined data type
//class is a blueprint for creating objects
//class is a template for creating objects
//class is a user defined data type
//for example, we can create a class called 'Person' which will have properties like 'name', 'age', 'email'
 
export class Employee{
    //class variables 
    name;
    age;
    email;
   static comp='Google'


    //constructor is a special method that is called when an object is created
    //in Javascript only 1 constructor is allowed in a class
    constructor(name,age,email){
        //this.global=local;
        this.name=name;
        this.age=age;
        this.email=email;
    }
    
    //methods . Functions inside a class are called methods

    coding()
    {
        console.log(`${this.name} is coding`);
    }
    
    reading()
    {
       console.log(`${this.name} is reading`);
       return 100;
    }

}
let empobj= new Employee('Ankita',23,'abc@test.com')
empobj.coding();

console.log(Employee.comp)