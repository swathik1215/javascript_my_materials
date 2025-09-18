/* 
1. charAt()
2. charCodeAt()
3. concat()
4. includes()
5. indexOf()
6. lastIndexOf()
7. repeat()
8. repplace()
9. replaceAll()
10. slice()
11.substring()
12. split()
13. startsWith()
14. endsWith()
15. toLowerCase()
16. toUpperCase()
17. trim()
18. trimStart() / trimLeft()
19. trimsEnd() / trimRight()
*/

let s = "i am a associate software engineer at rtcamp"
let t = "   18lpa   "
console.log(s.charAt(3)) // => it s.charAt(i) in this i refers index of the character.
console.log(s.charCodeAt(4)) // => it returns ascii value of given character.
console.log(s.concat(t)); // => it merge two string and store another string.
console.log(s.includes('a')) //=> it return if the character is present in a string otherwise false.
console.log(s.includes('a',5)) //=> it return if the character is present at a given position in a string otherwise false. includes(char, pos)
console.log(s.indexOf('s')); //=> it returns a first index of a given character from left to right.
console.log(s.lastIndexOf('s')); //=> it returns a first index of a given character from right to left. or otherwise we said last index of a given character.
console.log(t.repeat(3)); // =>repeat a give whole string as given values of time.
console.log(s.replace("associate software engineer", "ASE")); // => it replace the first occurence of a given string
console.log(s.replaceAll("a", "b")); // => it replace the all occurence of a given string
console.log(s.startsWith('i')); // => check if the given string start with give char
console.log(s.startsWith('i', 5)); // => check if the given string start with give char at give pos too
console.log(s.endsWith('i')); // => check if the given string end with give char
console.log(s.endsWith('i', 5)); // => check if the given string end with give char at give pos too
console.log(t.toUpperCase()); //=> chage all character as Uppercase
console.log(t.toLowerCase()); //=> chage all character as Lowercase
console.log(t.trim()); // => it remov both side whitespaces
console.log(t.trimStart()); // => it remov left side whitespaces
console.log(t.trimEnd()); // => it remov right side whitespaces
console.log(s.slice(5,12)); // => it returns give range of string slice(start,end) end gives end-1 of range.
console.log(s.substring(0,4)); // => return a give range of string and stores a new string.
console.log(s.split(" ")); // => split a string corresponding with given character