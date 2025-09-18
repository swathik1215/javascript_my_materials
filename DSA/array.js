// // array => it stores multiple collection of mixed or same type datas.

// let a = ['swathi', "rtcamp@", 18,`LPA`, true, undefined, null];
// console.log(a);

// /*
// 1. flexible size.
// 2. mixed data types.
// 3. index starting from 0. 
// */

// //two types of creating array => 1. array literals 2. array constructor.

// //1. array literals
// let b = [10,55,32,23,12,56];

// //2. array constructor
// let c = new Array();
// c[0] = 35;
// c[1] = 46;

// //dense array
// // all memories are hold values. memory allocated by contigous memory
// let x = [10,50,32,47];

// //sparse array
// // some memory locations are missing some values. memory allocated by hash table or hash map it skips empty indexes.
// let y = [10,,35,67,85,,6];

/*array methods 
    1. push
    2. pop
    3. shift
    4. unshift
    5. splice
    6. slice
    7. concat
    8. fill
    9. flat
    10. sort
    11. reverse
    12. includes
    13. indexOf
    14. lastIndexOf
    15. convert array to string  1. join 2. toString
*/

let arr = [10,20,30,40,50];
console.log(`initial ${arr}`);
arr.push(57) // add at end
arr.push(18)
arr.push(98)
console.log(`after push ${arr}`);
arr.pop(); // remove at the end
console.log(`after pop ${arr}`);
arr.unshift(76);
arr.unshift(24);
arr.unshift(71);
console.log(`after unshift ${arr}`);
arr.shift();
console.log(`after shift ${arr}`);
let asp = arr.splice(1,3) // splice(start,end) 1st,2nd,3rd remove the give range of indexes 
console.log(`after splice ${arr} and ${asp}`);
let asl = arr.slice(0,2); // give the given range of value
console.log(`after slice ${arr} and ${asl}`);
arr.sort();
console.log(`after sort ${arr}`);
arr.reverse();
console.log(`after reverse ${arr}`);
console.log(arr.includes(35));
let arr1 = [10,16,15,32,95,85,105,103];
let ind1 = arr1.indexOf(15) //return first occurence of left to right
let ind2 = arr1.lastIndexOf(85); //return first occurence of right to left or also said last occurence index of the value
console.log(ind1,ind2);

let s1 = arr.join(".");
let s2 = arr1.toString();
console.log(s1);
console.log(s2);

arr.fill(1);
console.log(arr);
let arr2 = [1,2,3,[5,6]];
let arr3 = [1,2,5,0,[9,8[25]]];
let arr4 = [1,2,5,0,[9,8[25[57,55,16[90]]]]];
let f1 = arr2.flat(1); // flat(how many nest)
let f2 = arr3.flat(2);
let f3 = arr4.flat(Infinity); //you don't know how may nested is here
console.log(f1);
console.log(f2);
console.log(f3); 

