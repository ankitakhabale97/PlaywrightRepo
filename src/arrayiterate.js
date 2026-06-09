let products=['Laptop','Mobile','Tablet','Monitor','Keyboard'];

for (let i=0;i<products.length;i++)
{
    if(products[i]==='Laptop')
    {}
    console.log(products[i]);
break;
}

//Adanced loop for of loop
for (let e of products)
{
    console.log(e);
}

//Reverse of For of loop
for (let e of products.slice().reverse())
{
    console.log(e);
}

let products=['Laptop','Mobile','Tablet','Monitor','Keyboard'];
//for in loop

for (let k in products)
{
    console.log(products[k]);
}

//2d array eg- excel sheet rows and columns
let excel=[
    [1,2,3],
    [4,5,6],
    [7,8,9],
    ['A','B','C']
]

console.log(excel.length);

/*for (let row=0;row<excel.length;row++)
{
    for (let column=0;column<excel[row].length;column++)
    {
        console.log(excel[row][column]);
    }
}*/

//for of loop for 2d array

for(let row of excel)
{
    for (let column of row)
    {
        process.stdout.write(column + ' ');
    }
    console.log();
}

// 1d array : 1 for loop
//2d array : 2 for loop