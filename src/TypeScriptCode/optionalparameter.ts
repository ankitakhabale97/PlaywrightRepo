

//optional parameter should always be last parameter
//After optional default parameter can be placed because default is automatically optional but with value

function getbilling(foodbill:number=0,tax:number,name:string='Customer'):number{
//console.log(foodbill+tax);
return foodbill+tax;
}

console.log(getbilling(100,8));

