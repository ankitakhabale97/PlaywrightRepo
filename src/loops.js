
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


let j = 1;
while (j <= 10) {
    console.log(j);
    j++;
}

while (false) {
   console.log("This will run forever");
   break;
}

let j=10;
while(j>=0)
{
    console.log(j);
    if(j==6)
    {
        console.log("This is 6");
        break; // this break statement will exit the loop when j is 6
    }
    j=j-2;
    continue;
}

for (let i=10;i>-0;i=i-2)
{
    console.log(i);
    if (i==4)
    {
        console.log
    }
}

for(;;) //this is always take True
{
    console.log("This is an infinite loop");
}


//while vs for loop

// for loop is generally used when the number of iterations is known beforehand, while while loop is used when the number of iterations is not known and the loop needs to continue until a certain condition is met.

//Do-while loop
let p=1;
do{
    console.log(p);
    p=p+2;
}
while(p<=10);

let k=10;

do{
    console.log(k);
    k--;
}
while(k>=1)