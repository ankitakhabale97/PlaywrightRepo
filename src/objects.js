//objects in Javascript are collections of key-value pairs.
//objects in JS are non primitive


let user = {
    name:'Ankita',
    age:'27',
    city:'Pune'}
//user is object reference variable which is storing the reference of the object in memory
//object is name ,age and city are keys and Ankita, 27 and Pune are values of those keys respectively
    console.log(user.name) ;//accessing the value of name key

    //user=null;

user.city='Mumbai';//updating the value of city key
console.log(user.city);


//Nested objects

let customer = {
    name:'Ankita',
    age:27,

    address:{
        city:'Pune',
        state:'Maharashtra',
        country:'India'
    }
}

console.log(customer.address.country);

JSON.stringify(customer);   //converting the customer object to JSON string
console.log(JSON.stringify(customer));
//type of json is string

//serialization is the process of converting an object into a format that can be easily stored or transmitted, such as a string or a byte stream. In JavaScript, we can use JSON.stringify() to serialize an object into a JSON string. This is useful for sending data over a network or storing it in a file.


let employee = {
    name:'Ankita',
    age:27,
    city:'Pune',
    device :[ 'laptop' ,'mobile', 'tablet']

}
console.log(employee.device[1]);//accessing the second element of the device array which is mobile


let employee1 = {
    name:'Ankita',
    age:27,
    city:'Pune',
    device :[ 'laptop' ,'mobile', 'tablet']}

    for (let x in employee1){
        console.log(employee1[x]);
    }


    //cpoying an object

    let emp2= {...employee1};//using spread operator to copy the employee1 object to emp2 . This will create shallow copy
    console.log(emp2);

    employee1.age=45;
console.log(emp2.age);
console.log(employee1.age);
//emp2 is a shallow copy of employee1, which means that it creates a new object with the same properties and values as employee1. However, if any of the properties in employee1 are objects or arrays, they will be shared between emp2 and employee1.
//  In this case, since age is a primitive value (number), it is copied by value, so changing employee1.age does not affect emp2.age.

let emp3= structuredClone(employee1);//using structuredClone to create a deep copy of employee1 to emp3
console.log(emp3);