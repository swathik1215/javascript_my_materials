// primitive
// 1. number
// 2. string
// 3. boolean
// 4. undefined
// 5. null


let x = 35;
let y = 'Swathi';
let a = "rtcamp";
let b = 12.18
let c = true;
var d;
d = undefined;
let e = null;
console.log(x);
console.log(y);
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);

console.log(typeof (x));
console.log(typeof (y));
console.log(typeof (a));
console.log(typeof (b));
console.log(typeof (c));
console.log(typeof (d));
console.log(typeof (e));


//non-primitive
// 1. array
// 2. object
// 3. date

let arr = ['swathi', "rtcamp" , 12, 0.5, true, undefined, null];
console.log(arr);

let per = {
    name:"swathi",
    comp:'rtcamp',
    lpa:18
}

console.log(per.name);

for(let i in per){
    console.log(i+" " +per[i]);
}