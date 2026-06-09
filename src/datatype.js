//primitive datatype - size is fixed /memory is fixed
//primitive type - number ,string,boolean,bigint,undefined,null

//non primitive - dynamic size in memory
//array,object,functions,map,list

//identifier - var,let,const

// number = 8 bytes (1byte=8bits)

var x=45.7;
console.log(typeof x);

//string = 2 bytes each character

var a='abc';
var b="uuuu";
console.log(b);

//undefined - if not initialised
//0 byte

var p;
console.log(typeof p);

//boolean - 4 byte

var a =false
console.log(a);

//let
//redeclaration = no
//reassignment = Yes

//var
//redeclaration = Yes
//reassignment = Yes

//Const
//redeclaration = no
//reassignment = no
//undefined = No

//Hoisting - Accessing variable before declaring
//with let and const it will give console.error
//with var it gives undefined 


console.log(m);
//let m=10;
//const m=10;
var m =10;