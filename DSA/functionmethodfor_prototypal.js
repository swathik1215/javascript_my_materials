/*
 1. call
 2. apply
 3. bind
 */

// var name = "karuppaiya";

let emp = {
    name:"swathi",
    age:19,
    intro1: function(a,b){
        console.log(a+b);
        console.log(this.name);
    },
    intro2:(a,b)=>{
        console.log(a-b);
        console.log(this.name);
    }
}
emp.intro1(10,20);
emp.intro2(200,50);

// this refer the current object being created

//call => if we give property not in current object but it is hear in another object that time we use call function to 
// access another function variable. (ii) and even if the property hear in the current but we call call() passed one object then the
// function search the prop in given object not current object
let p1 = {
    id:12,
    fname:"Swathi",
    lname:"k",
    intro:function(a,b){
        console.log(this.fname+this.lname+(a+b));
        return a+b;
    }
}
let p2 = {
    fname:"swethe",
    lname:"Jram"
}
p1.intro(100,20);
p1.intro.call(p2,10,80); //=> given object not in current obect that time call call() search in p2 object and even the object given prop hear in the object but we call the call() and pass any object that only search given object

//apply
p1.intro.apply(p2,[10,80]); //=> both call and apply is same but in function we want to pass argument in array format.

//bind => if you want to return some values and using the value you want to manipulate in future then you use bind.

let x = p1.intro.bind(p2,108,52);
console.log(x);
console.log(x());