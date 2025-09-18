// 1. array
// 2. object
// 3. nested array

// let x = [10,5,67,82,34];
// let [a,b,c,d,e] = x;
// console.log(a,b,c,d,e); //variable count == total no.of values in the array that is length of array.

// //nested array
// let y = [15,6,7,[4,5,19,[20]]];
// let [m,n,o,[p,q,r,[s]]] = y;
// console.log(m,n,o,p,q,r,s);

//object
let per1 = {
    name:"Swathi",
    age:19,
    comp:"rtcamp", //value variable
    propag:25000, //defult value is hear
    //prop illa but defalut value vachu varible iruntha
    fam:{
        amma:"Lakshmi",
        appa:"karuppaiya"
    }
}

let {name,age,fam:{amma,appa},comp:c1,propag=30000,lpa=18} = per1; //both variable have same name
console.log(name,age,amma,appa,propag,lpa);
