/*
loop
1. for
2. while
3. do-while
4. for of
    => used for iterate array and string. you can't iterate object.
5. for in
    => used to iterate specially for objects. but we also iterate array and string.
*/

//for
let n = 5;
for(let i=0;i<n;i++){
    console.log(i);
}
//while
while(n>=0){
    console.log(n);
    n--;
}
//do-while
n = 5;
do{
    console.log(n);
    n--;
}while(n>=0);

// for loop iterate array
let a = [10,27,34,48,57];
for(let i=0;i<a.length;i++){
    console.log(i); //i refers index of the array
    console.log(a[i]);
}

// for loop iterate string
let s = "swathi@rtcamp as 18LPA";
for(let i=0;i<s.length;i++){
    console.log(s[i]);
}

//for of loop
let sum = 0;
for(let i of a){
    sum+=i;
}
console.log(sum);

for(let i of s){
    console.log(s);
}

//for in loop

let p = {
    name:"Swathi",
    age:19,
    lpa:18.5,
    family : {
        appa:"karuppaiya",
        amma:"lakshmi"
    },
    comp(){
        console.log("Rtcamp");
        
    }
}
for(let i in p){
    console.log(i);
    console.log(p[i]);
}