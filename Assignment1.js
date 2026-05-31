/*********************************
 * 1. customMap
 *********************************/

// function customMap(arr, fn) {
//     const result = [];

//     for (let i = 0, len = arr.length; i < len; i++) {
//         result[i] = fn(arr[i], i, arr);
//     }

//     return result;
// }

// console.log(
//     customMap([1, 2, 3], item => item * 2)
// );

// result = [ 2, 4, 6 ]

/*********************************
 * 2. customFilter
 *********************************/

// function customFilter(arr, fn) {
//   const result = [];

//   for (let i = 0 , len = arr.length; i < len; i++) {
//     if (fn(arr[i].age)) {
//       result[result.length] = arr[i];
//     }
//   }

//   return result;
// }

// const users = [
//   { name: "Ahmed", age: 22 },
//   { name: "Sara", age: 15 },
// ];
// console.log(customFilter(users, (age) => age > 18));

// result = [ { name: 'Ahmed', age: 22 } ];

/*********************************
 * 3. customReduce
 *********************************/

// function customReduce(arr, fn) {
//   if (!Array.isArray(arr) || typeof fn != 'function') return;
//   let acc = 0;

//   for (let i = 0, len = arr.length; i < len; i++) {
//     acc = fn(acc, arr[i]);
//   }

//   return acc;
// }
// const total = customReduce(
//   [1, 2, 3],
//   function (acc, current) {
//     return acc + current;
//   },
//   0,
// );
// console.log(total);

// result = 6

/*********************************
 * 4. groupBy
 *********************************/

// function groupBy(arr, property) {
//   if (!Array.isArray(arr) || typeof property !== "string") return;
//   const result = {};

//   for (let i = 0; i < arr.length; i++) {
//     const key = arr[i][property];

//     if (!result[key]) {
//       result[key] = [arr[i]];
//     } else {
//       let index = result[key].length;
//       result[key][index] = arr[i];
//     }
//   }

//   return result;
// }
// const users = [
//   { name: "Ahmed", role: "admin" },
//   { name: "Sara", role: "user" },
//   { name: "Ali", role: "admin" },
// ];

// console.log(groupBy(users, "role"));

// result = {
//   admin: [ { name: 'Ahmed', role: 'admin' }, { name: 'Ali', role: 'admin' } ],
//   user: [ { name: 'Sara', role: 'user' } ]
// }

/*********************************
 * 5. deepClone
 *********************************/

// function deepClone(value) {
//   if (value === null || typeof value !== "object") {
//     return value;
//   }
  

//   if (Array.isArray(value)) {
//     const copy = [];

//     for (let i = 0; i < value.length; i++) {
//       copy[i] = deepClone(value[i]);
//     }

//     return copy;
//   }

//   const copy = {};
//   for (const key in value) {
//     copy[key] = deepClone(value[key]);
//   }

//   return copy;
// }

// const obj = {
//   name: "mohamed",
//   age: 15,
// };

// console.log(deepClone(obj));
// console.log(deepClone([0, 1, 2]));

// result1 = { name: 'mohamed', age: 15 }
// result2 = [ 0, 1, 2 ]

/*********************************
 * 6. once
 *********************************/

// function once(fn) {
//     let called = false;
//     let result;

//     return function (...args) {
//         if (!called) {
//             result = fn(...args);
//             called = true;
//         }

//         return (result) ;
//     };
// }
// let fun = once((n,y)=> y*n*4)

// console.log(fun(2,2)); // == 8
// console.log(fun(2,3)); // == 8

/*********************************
 * 7. memoize
 *********************************/

// function memoize(fn) {
//   const cache = {};

//   return function (args) {
//     const key = args

//     if (cache[key]) {
//       console.log(true);

//       return cache[key];
//     }

//     const result = fn(args);

//     cache[key] = result;

//     return result;
//   };
// }

// let fun = memoize((n) => n * 2);

// console.log(fun(3)); // == 6 from line 184
// console.log(fun(4)); // == 8 from line 184
// console.log(fun(3)); // == 6 from line 179 && line 175 log true
/*********************************
 * 8. compose
 *********************************/
// function compose(...functions) {
// for (let i = 0; i < functions.length; i++) {
//     if (typeof functions[i] !== 'function') return
// }
//   return function (...args) {
//     const resultObj = {};

//     for (const arg of args) {
//       let result = arg;

//       for (const fn of functions) {
//         result = fn(result);
//       }

//       resultObj[arg] = result;
//     }

//     return resultObj;
//   };
// }
// function double(x) {
//   return x * 2;
// }
// function add10(x) {
//   return x + 10;
// }
// function square(x) {
//   return x * x;
// }
// let fun = compose(double, add10 , square );
// console.log(fun(1, 2, 3, 6, 4));

// result = { '1': 144, '2': 196, '3': 256, '4': 324, '6': 484 }
/*********************************
 * 9. flattenArray
 *********************************/

// function flattenArray(arr) {
//     const result = [];

//     function flatten(current) {
//         for (let i = 0; i < current.length; i++) {
//             if (Array.isArray(current[i])) {
//                 flatten(current[i]);
//             } else {
//                 result.push(current[i]);
//             }
//         }
//     }

//     flatten(arr);

//     return result;
// }
// console.log(flattenArray([1, [2, [3, 4]], 5]));
// result = [ 1, 2, 3, 4, 5 ]
/*********************************
 * 10. createCounter
 *********************************/

// function createCounter(start = 0) {
//     let count = start;

//     return {
//         increment() {
//             return ++count;
//         },

//         decrement() {
//             return --count;
//         },

//         getValue() {
//             return count;
//         },
//         double(){
//             count = 2 * count;
//             return count;
//         },
//         reset() {
//             count = start;
//             return count;
//         }
//     };
// }

// const counter = createCounter(10);

// console.log(counter.getValue()); // 10
// console.log(counter.increment()); // 11
// console.log(counter.double()); // 22
// console.log(counter.decrement()); // 21
// console.log(counter.reset());    // 10

/*********************************
 * 11. createSecretHolder
 *********************************/

// function createSecretHolder(secret) {
//     let privateSecret = secret;

//     return {
//         getSecret() {
//             return privateSecret;
//         },

//         setSecret(value) {
//             privateSecret = value;
//         }
//     };
// }

// let secretHolder = createSecretHolder('6Ac659')
// console.log(secretHolder.getSecret()); // '6Ac659'
// secretHolder.setSecret(116696)
// console.log(secretHolder.getSecret()); // '116696'

/*********************************
 * 12. pipeAsync
 *********************************/

// function pipeAsync(...functions) {
//   return async function (value) {
//     let result = value;

//     for (let i = 0; i < functions.length; i++) {
//       result = await functions[i](result);
//     }

//     return result;
//   };
// }
// const add1 = async (x) => x + 1;
// const double = (x) => x * 2;
// const square = async (x) => x * x;

// const piped = pipeAsync(add1, double, square);

// piped(2).then((val) => console.log('result = '+ val)); //  result = 36
/*********************************
 * 13. Weird JavaScript Examples
 *********************************/

// this

// const person = {
//     name: "Ahmed",

//     show() {
//         console.log(this.name);
//     }
// };

// person.show(); // Ahmed
// const fn = person.show;
// fn(); //  undefined

/***********************************************************************
 * this في JavaScript تعتمد على "طريقة الاستدعاء" وليس مكان كتابة الدالة
 * (execution context at call time, not definition time)
 ***********************************************************************/

// Hoisting

// console.log(testVar); // undefined

// var testVar = 10;

/***********************************************************************
 * If a variable is declared using let or const,
 * accessing it before its declaration will cause a ReferenceError
 * because it is in the Temporal Dead Zone (TDZ).
 ***********************************************************************/

// Closure In Loop

// for (var i = 0; i < 3; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, 100);
// }
/* result = 
3
3
3
because var is global scope
*/

/* if we used let result will be = 
0
1
2
*/

