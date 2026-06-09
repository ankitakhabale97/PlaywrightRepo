let u1 ={
    name:'Ankita',
    age:27,
    city:'Pune'
}

let u2 ={
    name:'Shivaji',
    age:30,
    city:'Mumbai'
}

let u3 ={
    name:'Henry',
    age:45,
    city:'Bangalore'
}

/*u1=u2; // u1 is now referencing the same object as u2
console.log(u1); // Output: { name: 'Shivaji', age: 30, city: 'Mumbai' }
console.log(u2);
console.log(u3);
console.log('------------------');
u2=u3; // u2 is now referencing the same object as u3
console.log(u1); // Output: { name: 'Shivaji', age: 30, city: 'Mumbai' }
console.log(u2);
console.log(u3);*/
u1=u2=u3;
console.log(u1); // Output: { name: 'Henry', age: 45, city: 'Bangalore' }
console.log(u2);
console.log(u3);    