
//encapsulation means 

class Employee
{
    name;
    role;
    #salary;


    constructor(name,role,salary)
    {
        this.name=name;
        this.role=role;
        this.#salary=salary;
    }

    //public getter and setter

    setSalary(salary){
    this.#salary=salary;
    }

    getSalary()
    {
        return this.#salary;
    }
}

let emp1=new Employee('Ankita','QA','34555')
console.log(emp1.name);
console.log(emp1.role);
emp1.setSalary('456666')
console.log(emp1.getSalary())