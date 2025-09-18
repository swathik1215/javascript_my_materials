/* 
higher order method
1. foreach
2. map
3. filter
4. find
5. some
6. every
7. sort
8. reduce
*/

let a = ["banana" , "apple" , "mango" , "watermelon"];

// for-each(callback) => in this call back we have three parameters that is currentElement, index, totalArray
// this call back function doesn't return any items. we can use regular function, anonymous and arrow function also.
a.forEach(print);

function print(cEle, ind, arr){
    console.log(arr);
}

a.forEach((cEle, ind, arr)=>{
    console.log(ind);
});

a.forEach(cEle=>{
    console.log(cEle);
})

// map(callback) => in this call back we have three parameters that is currentElement, index, totalArray
// this call back function return a new array. we can use regular function, anonymous and arrow function also.

let newA = a.map((cur,ind,arr)=>{
    return cur;
})
console.log(newA)

// filter => it returns all possible items. using condition statement.

let friends = [
    p1 = {
        name:"swathi",
        lpa: 18
    },
    p2 = {
        name:"sobhi",
        lpa: 27
    },
    p3 = {
        name:"divya",
        lpa: 25
    }
]

let em = friends.filter(val => val.lpa<20)
console.log(em);

//find => it returns first correct answer

let em1 = friends.find(val => val.lpa>20 && val.lpa<=25)
console.log(em1);

//sort => this normally sort by ascci values.
let abr = [1,25,10,2,8];
// abr.sort();
// console.log(abr);

// a-b is possitive make swap if negative no swap 
abr.sort((a,b)=>{ return a-b})
console.log(abr);

// b-a is possitive make swap if negative no swap
abr.sort((a,b)=>{ return b-a})
console.log(abr);

//some => it is work like logical OR
let x = abr.some((cEle, ind, abr)=>{
    return cEle>=10
});
console.log(x);

//every => it is work like logical AND
let y = abr.every((cEle, ind, abr)=>{
    return cEle>=10
});
console.log(y);

//reduse => it is used to reduce the array, object or array of objects

let tot = abr.reduce((acc, cEle, ind, arr)=>{
    return acc+cEle;
},0)

console.log(tot);
