
let a:number =10;
let b:string = "Hello";
let c:boolean = true;
console.log(a);

function pageloading(): never{
    while(true)
    {
        console.log('testing');
    }
}
//pageloading();

let array1:number[]=[1,2,3] // typeof Array is Object . Number is data type

console.log(array1[2]);

let employee: (number|string)[] = [1, "John Doe",600]; // using union type for array elements
console.log(employee[1]); 

//Objects
let userobj:{Name:string, Age:number, Job:string, Isactive:boolean} ={Name:'ANkita',
    Age:16,
    Job:'QA',
Isactive:true}
console.log(userobj.Name)

//enums: collection of constants

enum StatusCodes {
  OK = 200,
  BadRequest = 400,
  Unauthorized, // 401 (auto-incremented)

}

console.log(StatusCodes)

//Union Type
let username: string|number= 'user001'

//Literal type
let httpscode:200|400|404
httpscode=200
