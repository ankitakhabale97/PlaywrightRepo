
let employee=
{

    name:"John",
    age:30,
    address:
    {
        city:"New York",
        country:"USA",
        location:{
            lat:40.7128,
            lng:74.0060
        }
    }
}
 let {name,address: {city,location:{lat,lng}} } = employee; // Object destructuring to extract name and address from the employee object and assign them to variables with the same names.
console.log(name); // Output: John
console.log(city); // Output: New York
console.log(lat); // Output: 40.7128
console.log(lng); // Output: 74.0060
