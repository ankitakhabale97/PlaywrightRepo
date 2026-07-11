// functions within object
let person = {
    name: "Alice",
    age: 30,
    // function without parameters
    test() {
        console.log('Hello world'+ this.name + this.age);
    },
    // function with parameters
    printempdata(x,y)
    {
        return x+y;
    },
    //anonymous function
    test1 : function()
    {
        this.test2();
        console.log("This is anonymous function");
    },
    // arrow function
     test2: () => {
        //person.test1();
        console.log("This is arrow function");
        //console.log(this.name); // Output: undefined, because arrow functions do not have their own 'this' context
        console.log(person.name); // Output: Alice, accessing the name property of the person object
     }

};

person.test(); // Output: Hello worldAlice30
console.log(person.printempdata(10,20)); // Output: 30
person.test1(); // Output: This is anonymous function
person.test2(); // Output: This is arrow function


