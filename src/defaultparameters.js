

function greet(name = "Guest") 
    {
        console.log(`Hello, ${name}!`);
    }

    greet(); // Output: Hello, Guest!
    greet("Alice"); // Output: Hello, Alice!


    //multiple default parameters
    function createUser(name = "Anonymous", age = 18) 
    {
        console.log(`Name: ${name}, Age: ${age}`);
    }

    createUser();
    createUser("Bob", 25);