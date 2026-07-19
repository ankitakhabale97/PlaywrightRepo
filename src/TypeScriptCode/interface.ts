//Interface is a structure that defines the contract in your application. It defines the syntax for classes to follow. Interfaces define properties, methods, and events, which are the members of the interface. Interfaces contain only the declaration of the members. The interface does not contain any implementation.
//difference between interface and type alias is that interface can be extended or implemented in other interfaces or classes,
//  while type alias cannot be extended or implemented.
interface Person {
    
    firstName: string;
    lastName: string;
    age: number;
    
}

interface Employee extends Person {
    employeeId: number;
    department: string;
}

let employee: Employee = {
    firstName: "Jane",
    lastName: "Smith",
    age: 25,
    employeeId: 12345,
    department: "HR"
};

let person: Person = {
    firstName: "John",
    lastName: "Doe", age: 30,
    
    }
