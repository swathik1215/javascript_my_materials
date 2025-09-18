/*
syntax:- 
if(condtion is true){
    statements
}else{
    statement
}

*/

//if else
let a = 5;
if(a%2==0){
    console.log("even");
}else{
    console.log("odd");
}

//nested if-else
let b = 10;
if(b>=10){
    if(b<12){
        console.log("Yes");
    }else{
        console.log("No");
        
    }
}else{
    console.log("not");
}

//switch
let n = 3;
switch(n){
    case 1:
        console.log("One");
        break;
    case 2:
        console.log("Two");
        break;
    case 3:
        console.log("Three");
        break;
    case 4:
        console.log("Four");
        break;
    default:
        console.log("Invalid");
        break;
}

//ternary
let m = 7;
let res = n%2==0?"Even":"Odd"
console.log(res);