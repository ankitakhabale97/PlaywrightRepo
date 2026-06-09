//++ and --

//post incremental

let a = 1;
let b = a++;

//post increment means first assign then increase value
//here first a is 1 and that value is given to b and then a is increased by 1
console.log(a);
console.log(b);

let x = -99;
let y = x++;

console.log(x);
console.log(y);

let m=10;
console.log(m++);
console.log(m);


//pre increment
//first increase then assign

let p = 1;
let p2 = ++p;
console.log(p);
console.log(p2);


//post decrement
let w= 2;
let v= w--;
console.log(w);
console.log(v);

//pre decrement

let c = 100;
let d = --c;
console.log(c);
console.log(d);