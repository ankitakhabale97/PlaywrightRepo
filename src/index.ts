let x:number =10
let y:number =50

/*function addition(x:number,y:number):number{
    return x+y
}
console.log(addition(x,y))*/

let add =((x:number,y:number):number => {return x+y})
console.log(add(56,6))