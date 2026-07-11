// Array built in functions

let arr = [1, 2, 3, 4, 5];

//length property returns the number of elements in an array
console.log(arr.length); // 5
//mutator methods are methods that change the original array, such as push(), pop(), shift(), unshift(), splice(), sort(), reverse() etc.
//push() method adds one or more elements to the end of an array and returns the new length of the array
console.log(arr.push(0)); // 6
console.log(arr); // [1, 2, 3, 4, 5, 0]

//pop() method removes the last element from an array and returns that element
console.log(arr.pop()); // 6
console.log(arr); // [1, 2, 3, 4, 5]

//unshift() method adds one or more elements to the beginning of an array and returns the new length of the array
console.log(arr.unshift(3)); // 7
console.log(arr); // [3, 4, 1, 2, 3, 4, 5]


let arr2=['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

//splice  method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place. It takes three parameters: the starting index, the number of elements to remove, and the elements to add (optional).

//arr2.splice(5,0,'Mango','Pineapple'); // adds 'Mango' and 'Pineapple' at index 5 without removing any elements
console.log(arr2); // ['Mango', 'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']

arr2.splice(10,2,'Mango')
console.log(arr2);

let arr3=['Nick', 'John', 'Doe', 'Smith', 'Jane'];
//slice() method returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.
console.log(arr3.slice(1, 4)); // ['John', 'Doe', 'Smith']
console.log(arr3); // ['Nick', 'John', 'Doe', 'Smith', 'Jane']
console.log(arr3.slice(2)); // ['Doe', 'Smith', 'Jane']
console.log(arr3.slice(0, 3)); // ['Nick', 'John', 'Doe']
console.log(arr3.slice(-5,)); // ['Nick', 'John', 'Doe', 'Smith', 'Jane'] because -5 is the index of the first element in the array 


let arr4=['JavaScript','Python','Ruby','Java', 'C++','Ruby'];
//reverse() method reverses an array in place. The first array element becomes the last, and the last array element becomes the first.  
console.log(arr4.reverse()); // ['Ruby', 'C++', 'Java', 'Python', 'JavaScript']
//indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present.
console.log(arr4.indexOf('Java')); // 2
console.log(arr4.indexOf('C#')); // -1 because 'C#' is not in the array
console.log(arr4.indexOf('Ruby')); // 0 because 'Ruby' is at index 0 in the reversed array
//lastIndexOf() method returns the last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex.
console.log(arr4.lastIndexOf('Ruby',1)); // 5 because 'Ruby' is at index 5 in the reversed array

//includes() method determines whether an array includes a certain value among its entries, returning true or false as appropriate.
let arr3=['Nick', 'John', 'Doe', 'Smith', 'Jane'];
console.log(arr3.includes('John')); // true
console.log(arr3.includes('Jonh')); // false because 'Jonh' is not in the array

//join() method creates and returns a new string by concatenating all of the elements in an array (or an array-like object), separated by commas or a specified separator string. If the array has only one item, then that item will be returned without using the separator. If the array is empty, then an empty string will be returned.
let arr5=['Hello', 'World', 'JavaScript'];
console.log(arr5.join()); // 'Hello,World,JavaScript'
console.log(arr5.join('||')); // 'Hello||World||JavaScript'

//toString() method returns a string representing the specified array and its elements. The elements are converted to strings and are separated by commas.
console.log(arr5.toString()); // 'Hello,World,JavaScript'

//at() method takes an integer value and returns the item at that index, allowing for positive and negative integers. Negative integers count back from the last item in the array.
console.log(arr5.at(6)); // undefined because index 6 is out of bounds
console.log(arr5.at(1)); // 'World' because index 1 is 'World' in the array

//forEach() method executes a provided function once for each array element.
let arr6=['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

arr6.forEach(()=>console.log('I like ' + arr6)); // I like Apple,Banana,Cherry,Date,Elderberry (5 times because there are 5 elements in the array)

arr6.forEach((e)=>
{
if (e==='Apple')
    {
        console.log('I like ' + e); // I like Apple
    }
})
