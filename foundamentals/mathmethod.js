/*
1. Math.abs() => return absolute value, it return given negative value to positive value
2. Math.sign() => return the number is +ive, -ive, or zero if +ive it returns +1, if -ive it return -1 or if zero this returns 0.
3. Math.sqrt() => return a sqrt of given value
4. Math.cbrt() => return a cbrt of given value
5. Math.pow() => return power of given (base, expo)
6. Math.min() => return min value of given range or anything
7. Math.max() => return max value of given range or anything
8. Math.random() => generate random value from 0 - 0.9999... through multiplication we get desire digit of numbers
9. Math.ceil() => return next nearest value 2.1 => 3 2.7 => 3
10. Math.floor() => return previous nearest value 2.1 => 2 2.7 => 2
11. Math.round() => combination of both ceil and floor if the decimal value < 5 perform floor, if the decimal value >= 5 perform ceil
12. Math.trunc() => omit or cut all decimal values return exact whole value.
*/

console.log("abs: ",Math.abs(-1)); 

console.log("0 sign: ",Math.sign(0));  
console.log("-ive sign: ",Math.sign(-10));
console.log("+ive sign: ",Math.sign(10));

console.log("sqrt: ",Math.sqrt(36));
console.log("cbrt: ",Math.cbrt(27));

console.log("pow: ",Math.pow(10,5));

console.log("min: ",Math.min(10,85,7));
console.log("Max: ",Math.max(10,85,7));

console.log(Math.random())
console.log(Math.random()*100) //*1000, *10000 it can be anything

console.log("ceil of <5: ",Math.ceil(2.1));
console.log("ceil of =5: ",Math.ceil(8.5));
console.log("ceil of >5: ",Math.ceil(9.7));

console.log("floor of <5: ",Math.floor(2.1));
console.log("floor of =5: ",Math.floor(3.5));
console.log("floor of >5: ",Math.floor(8.7));

console.log("round of <5: ",Math.round(2.1));
console.log("round of =5: ",Math.round(3.5));
console.log("round of >5: ",Math.round(10.7));

console.log("trunc: ",Math.trunc(2.15795214));
console.log("trunc: ",Math.trunc(89.177));
