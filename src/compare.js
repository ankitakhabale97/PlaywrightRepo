//== : loose equality . Will just check the value
//=== :strict equality . will check value and type

console.log(10==10);
console.log('10'==23);

console.log('10'===10);
// anything empty JS will consider 0

console.log("" == 0);

console.log(null == undefined); // true

console.log(null === undefined); //false
console.log([]==[]); //false it will compare memory address
