
export const PI=3.14;
console.log(PI);

//only 1 default export is allowed in a file but multiple named exports are allowed in a file
export default function print()
{
    console.log('Hello World');
}

export function add()
{
    console.log('This is add function');
}