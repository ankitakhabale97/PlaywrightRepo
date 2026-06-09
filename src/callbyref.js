
//this is call by value, not call by reference because the value of name is passed to the function, not the reference to the variable name.
function test1(name)
{
    console.log("test1: " + name);
    name = "Jerry";
}

test1("Tom");



//call by reference, the reference to the variable name is passed to the function, so the value of name can be changed inside the function.

let user ={
    name: "Tom",
    age: 20,
    city: "New York"
};

function getuserInfo(userobj)
{
    console.log("getuserInfo: " + user.name);
    
}
getuserInfo(user);

//destructuring :it is a way to extract values from an object or an array and assign them to variables. It is a convenient way to access the properties of an object or the elements of an array without having to use the dot notation or the index. 
//Partial values can be extracted from an object or an array using destructuring. In this example, we are extracting only the name and age properties from the person object and assigning them to variables with the same name.

let person = {
    name: "Tom",
    age: 20,
    city: "New York"
};

function getPersondata({name,age})
{
    console.log("getPersondata: " + name + " " + age);
}

getPersondata(person);


//destructing an array, we can extract values from an array and assign them to variables. In this example, we are extracting the first and second elements of the array and assigning them to variables with the same name.


let arr = [1, 2, 3, 4, 5];

function getArraydata([first, second,,,fifth])
{
    console.log("getArraydata: " + first + " " + second + " " + fifth);
}

getArraydata(arr);