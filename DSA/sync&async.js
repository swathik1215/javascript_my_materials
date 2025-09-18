// synchronous

function f1(){ console.log("func 1");}
function f2(){console.log("func 2");}
function f3(){console.log("func 3");}

f1();
f2();
f3();  // in synchronous the flow of execution is runs one by one.

// asynchronous => multiple tasks work simultanously.
/*
1. call stack => place to execute all functions
2. callback queue => it is a place to hold async time delays.
3. web API => it transmit function from call stack to callback queue.
4. event loop => check if any function is avail to execute or not, if not the event loop next check if any function is avail on to execute in csllback queue if waits that will send to call stack.
*/

function af1(){ console.log("func 1");}
function af2(){console.log("func 2");}
function af3(){console.log("func 3");}

af1();
setTimeout(af2,2000); // 1000 = 1 mins. this is async trigger function.
af3();