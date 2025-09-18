/*
1. d.getFullYear()
2. d.getMonth()
3. d.getDate()
4. d.getMinutes()
5. d.getDay()
6. d.getHours()
7. d.getSeconds()
8. d.getMilliseconds()
9. d.getTime()

set:-
10. d.setFullYear(y,m,d)
11. d.setMonth(m,d)
12. d.setDate(d)
13. d.setMinutes(m,s,ms)
14. d.setHours(h,m,s,ms)
15. d.setSeconds(s,ms)
16. d.setMilliseconds(ms)
17. d.setTime(ms) 

localized data:-
18. d.toLocaleDateString()
19. d.toISOString()
20. d.toLocalString()
21. d.toLocalTimeString() 

to convert string:-
22. d.toString()
23. d.toDateString()
24. d.toTimeString() 
*/

 let d = new Date();
console.log(d.getFullYear()); // it returns current year
console.log(d.getMonth()+1); // months start from index type 0-11 so, return getMonth()+1 is a current month
console.log(d.getDate()); // it returns today date
console.log(d.getMinutes());
console.log(d.getHours());
console.log(d.getSeconds());
console.log(d.getMilliseconds());
console.log(d.getDay()); //weekly day 0-6, 0 sunday
console.log(d.getTime());

console.log(d.setFullYear(2024,7,12));
console.log(d.setMonth(7,12))
console.log(d.setDate(12))
console.log(d.setMinutes(7,5,243))
console.log(d.setHours(8,7,5,243))
console.log(d.setSeconds(5,243))
console.log(d.setMilliseconds(243))
//console.log(d.setTime())

const d1 = new Date();
console.log(d1.toLocaleDateString()); // e.g., "9/12/2025" (depends on locale)
console.log(d1.toISOString());     // e.g., "2025-09-12T00:09:00.000Z"
console.log(d.toLocaleString());
console.log(d.toLocaleTimeString());
