

type Usertype={
    name:string,
    age:number,
    address:string,
    Isactive?:boolean //optional parameter
}

type Companytype= Usertype & {
    companyname:string,
    companyaddress:string
}

let user:Companytype={
name:'Ankita',
age:30,
address:'Pune',
companyname:'ABC',companyaddress:'Pune'
}

console.log(JSON.stringify(user)    )

console.log(user)

type Status='active'|'inactive'|'pending'

let userstatus:Status='active'
console.log(userstatus)

