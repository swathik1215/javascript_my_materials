
//both spread and rest operator is last opration in the program.
//spread => copying, merging arrays. in normal method same memory address allocated on both but,
// in this type both have differebt memory address so, our changes not reflect on original array only on new array.
// is denoted using ...
// spread opreator used on arrays and objects

//array
let a = [1,2,3];
let b = [3,4,6,7];
let c = [...a,...b];
console.log(a,b,c);
c[0] = 11;
console.log(c);

//object
let p1 = {
    name1:"Swathi",
    lpa1: 18
}
let p2 = {
    name2:"Sobhi",
    lpa2: 21
}
let p3 = {
    name3:"divya",
    lpa3: 27
}

let friends = {
    ...p1,
    ...p2,
    ...p3,
    location:"bangalore"
}

console.log(p1);
console.log(p2);
console.log(p3);
console.log(friends);

// rest operator
// it is used on function.

function func(a,b,c,...d) {
    console.log(a,b,c,d);
}
// after the individual variables rest of the values are stored in the d array.

func(1,34,5,6,23,78,90,56,78,57,84);
