/*
1. regular function
2. anonymous function
3. arrow function 

function declaration

function find(a,b){
               parameters
    console.log("x") => non return type, this function return anything.

    return x; => this function returns a values, it return something.
}
find(10,15)
        argument
*/
// regular non parameterized function
function func1(){ 
    console.log("func1");
}

// regular parameterized function
function func2(a,b){
    console.log(a+b);
}

//anonymous n-p function

let f = function (){
    console.log("anony function");
}

// arrow function

let a = (x,y) =>{
    return x+y;
}

let b = x => console.log(x);

let c = ()=>{
    console.log("hi");
}

//function expression => we assigned one function into a variable.

let z = function find(x,y) {
    return x+y;
}

// closure function

function result(callback, x,y) {
    callback(x,y);
}

function add(a,b) {
    console.log(a+b);
}

result(add, 10,57);

// a function is passed as argument to another function. 
// which function is receive the function passed as argument to the another function that called higher order function.
// passed function is called call back function.

// self-invoked (IIFE)

(function offer() {
    console.log("80% offer!");
})()

//generator function => a function returns multiple values

function* generatorFunction() {
    yield "first";
    yield "second";
    yield "third";
    yield "four";
    return "final";
}

let gf = generatorFunction();
let result = gf.next();
while (!result.done) {
    console.log(result.value);
    result = gf.next();
}

//curring

function add(a) {
    return function(b){
        return function(c){
            console.log(a+b+c);
        }
    }
}

add(10)(20)(30);