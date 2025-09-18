/* 
1. object.create() // to perform inherit
2. object.assign() // to merge multiple objects and we can manipulate it.
3. object.entries() // convert object to array
4. objecct.keys() // to access object keys
5. object.values() // to access object values
6. object.freeze() // through this we freeze the object, so that we can't add, delete or manipulate
7. object.isFrozen() // check if the object is freeze or not
8. object.fromEntries() //convert array to object
9. object.seal() // through this we seal the object, so that we can add, delete or manipulate the object. in freeze we can't do this
10. hasOwnProperty() // check is the given property is own property or parent property.
*/

let p1 = {
    name:"swathi",
    age:19,
    per : {
        location : "pune",
        comp:"rtcamp"
    },
    fam:["swathi","my"],
    x:()=>{
        console.log(10+20);
    }
}

//object.create
let p2 = Object.create(p1);
// console.log(p2);
// console.log(p2.__proto__); // to print the inheritable object
// console.log(p2.per); // we can access the p1 values
p2.location = "pune";
p2.age = 20; // we can do overloading but we can't do overriding 
console.log(p2.per);

// //assign => this merge reflect on both objects.
// let p2 = {
//     location : "pune",
//     comp:"rtcamp"
// }
// let p3 = Object.assign(p1,p2);
// p3.location = "bangalore";
// console.log(p3);

// //entries
// let x = Object.entries(p1);
// console.log(x);

// //object.fromEntries()
// let y = Object.fromEntries(x);
// console.log(y);

// //Object.keys()
// console.log(Object.keys(p1));

// //Object.values()
// console.log(Object.values(p1));

// //Object.freeze()
// console.log(Object.freeze(p1));

// //Object.isFrozen()
// console.log(Object.isFrozen(p1));

// //Object.seal()
// console.log(Object.seal(p1));

// //hasOwnProperty()
// console.log(p1.hasOwnProperty("name"));