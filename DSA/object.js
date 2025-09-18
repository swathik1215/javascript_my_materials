// object is a collection of key-value pairs.
//creating using literals 
let p = {
    name:"Swathi",
    age:19,
    lpa:18.5,
    "family members" : { //=> you want to give space in between of a key then use string type.
        appa:"karuppaiya",
        amma:"lakshmi"
    },
    comp(){
        console.log("Rtcamp");
        
    },
    friends: [1,2,3,4,5,6]
}

console.log(p.name);
console.log(p["family members"]); // accessing string type of keys.
console.log(p[friends][0]+" "+ p[friends][2]); //accessing array type of key values pairs.

//creating object using construnctor
class person{
    constructor(name2,age2){
        this.name2 = name2;
        this.age2 = age2;
    }
}
let per1 = new person("swathi",19);
//shorthand and dynamic assign property
let n ="swathi";
let lpa=18;
let p1 = {
    // name1:name1,
    // lpa:lpa  our key and value are same so we write like,
    n,
    lpa
}
console.log(p1);

//dynamic
let key = "email";
let value = "swathi@gmail.com";
let p2 = {
    key : value,
    lpa: 18
}

