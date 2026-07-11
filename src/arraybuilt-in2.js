
//map,filter,reduce 
let array = [1, 2, 3, 4, 5];

//map function transforms each element of the array based on the provided function
//returns a new array with the transformed elements
//difference between map and forEach is that map returns a new array while forEach does not return anything.

let array2=array.map((e)=>
{
    return e*2;
})
console.log(array2); 

//filter function filters the elements of the array based on the provided function
//returns a new array with the filtered elements
//difference between filter and forEach is that filter returns a new array while forEach does not return anything.

let num=[10,20,30,55,66,55,70,80,90,100];

/*let array3=num.filter((e)=>
{
    e=e>30;
    return e;
})
console.log(array3);
*/
let odd=[];
let array3=num.filter((e)=>
{
    if(e%2==0)
    {
        return e;
    }
    else
    {
        odd.push(e);
    }
})
console.log(array3);
console.log(odd);

let arr4=['Ankita','Rogit','sdfgrr']

let aar5=arr4.filter((e)=>{
    if(e.length>5){
        return e;
    }
}
)
console.log(aar5);

let productedata=['Apple ipad','apple iph','apple watch','samsung galaxy','samsung note','oneplus nord','oneplus 9 pro']
/*let product=productedata.filter((e)=>{
    {
        if(e.startsWith('Apple')||e.startsWith('apple')){
            return e;
        }
    
    }})
    console.log(product);*/

    let product=productedata.filter((e)=>e.startsWith('apple'))
    .filter((e)=>e.includes('iph'))
    .map((e)=>e.replace('iph','Iphone'));
    console.log(product);
  

    //reduce function reduces the array to a single value based on the provided function
//returns a single value that is the result of the reduction
//difference between reduce and forEach is that reduce returns a single value while forEach does not return anything.

let arr6=[1,2,3,4,5];
let sum=arr6.reduce((sum,n)=>{
    sum=sum+n ,0;
    return sum;
})
console.log(sum);
let multiply=arr6.reduce((multiply,n)=>{
    multiply=multiply*n,2 ;
    return multiply;
})
console.log(multiply);