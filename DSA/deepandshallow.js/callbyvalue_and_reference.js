//call by value => both has separete memory address
//primitive 
/* 
For primitive types (number, string, boolean, null, undefined, symbol, bigint).
When you assign or pass them into a function, the actual value is copied.
Changes in one variable don’t affect the original.
*/
let x = 10;
let y = x;
console.log(`before modify: ${x}and ${y}`);
x = 30;
console.log(`after X modify: ${x}and ${y}`);
y = 890;
console.log(`after y modify: ${x}and ${y}`);
console.log(`after modify: ${x}and ${y}`);

// x changes are not reflect in y and y changes not reflect in x.

//call by reference
/*
For non-primitive types (object, array, function).
When you assign or pass them into a function, the reference (address in memory) is copied, not the actual object.
Both variables point to the same object, so changes reflect everywhere.
*/

let a = [10,5,8,9,12];
let b = a;
console.log(`before modify: ${a} and ${b}`);
a[0] = 100;
console.log(`after a[0] modify: ${a} and ${b}`);
b[3] = 57;
console.log(`after b[3] modify: ${a} and ${b}`);
console.log(`after both modify: ${a}and ${b}`);

// both will be reflected.