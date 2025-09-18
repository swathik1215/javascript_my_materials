//deep copy => both variable must be indepent. in primitive that are defalutly indepentent nature. but in non-primitive,
// we achieve through spread opreator alternative of normal assigning.

//deepcopy
//primitive => defaultly deepcopy nature
let x = 10;
let y = x;
console.log(`before modify: ${x}and ${y}`);
x = 30;
console.log(`after X modify: ${x}and ${y}`);
y = 890;
console.log(`after y modify: ${x}and ${y}`);
console.log(`after modify: ${x}and ${y}`);

//non-primitive => defaultly not a deepcopy nature ex:-
let a = [10,5,8,9,12];
let b = a;
console.log(`before modify: ${a} and ${b}`);
a[0] = 100;
console.log(`after a[0] modify: ${a} and ${b}`);
b[3] = 57;
console.log(`after b[3] modify: ${a} and ${b}`);
console.log(`after both modify: ${a}and ${b}`);
// we achieve using spread operator
// modifications are applied in indepentently.
let a1 = [10,67,83,52,21,38];
let b1 = [...a1];
console.log(`before modify: ${a1} and ${b1}`);
a1[0] = 100;
console.log(`after a1[0] modify: ${a1} and ${b1}`);
b1[3] = 57;
console.log(`after b1[3] modify: ${a1} and ${b1}`);
console.log(`after both modify: ${a1}and ${b1}`);

//shallow 
// 1. spread
// 2.Json
let p1 = {
    name:"Swathi",
    age:19,
    aim:{
        comp:"rtcamp",
        sal:18
    }
}

//using spread in object,array,or function primitive variables are changed in indepentently.but non-primitives are doesn't change indepently so we so multiple spread.

let p2 = {...p1};
p1.name = "Swath1karuppai";
p1.aim.comp = "@rtcamp" // => in this line we can see both p1 and p2 is changed so this is not all variables independent
console.log(p1);
console.log(p2);

// all variable indepentent achieve through multiplr spread

let p3 = {...p1,aim:{...p1.aim}}
p1.name = "Swath1karuppai";
p1.aim.comp = "@rtcamp"
console.log(p3);
console.log(p1);

//Json method
// 1. JSON.stringify(p1)
// 2. JSON.parse(JSON.stringify(p1)) // don't give like directly on stringify storing variable. we give complete stringify line.


let xy = JSON.stringify(p1);      // object → string
let xz = JSON.parse(xy);          // string → object
let yz = JSON.parse(JSON.stringify(p1)); // deep copy

console.log(xy); // string
console.log(xz); // object
console.log(yz); // deep copy object

//shallow copy in array

let arr1 = [1,2,3[4,5]];
let arr2 = [...arr1]; //method 1
let arr3 = JSON.stringify(arr1) //method 2