1. customMap
Problem

Implement a function that behaves like Array.prototype.map.

Requirements
Accept an array and a callback function
Return a new array
Do not mutate the original array
Callback receives (element, index, array)
Example
customMap([1, 2, 3], x => x * 2);
// [2, 4, 6]
2. customFilter
Problem

Implement a function that behaves like Array.prototype.filter.

Requirements
Return only elements that satisfy a condition
Do not mutate original array
Example
customFilter(users, user => user.age > 18);
3. customReduce
Problem

Implement reduce functionality manually.

Requirements
Accumulate values into a single result
Support initial accumulator value (if needed)
Example
customReduce([1, 2, 3], (acc, cur) => acc + cur, 0);
// 6
4. groupBy
Problem

Group array of objects by a given property.

Requirements
Return an object
Keys are property values
Values are arrays of matching objects
Example
groupBy(users, "role");
5. deepClone
Problem

Create a deep copy of an object or array.

Requirements
Handle nested arrays
Handle nested objects
Do not keep references to original structure
6. once
Problem

Create a function that only executes once.

Requirements
Subsequent calls return first result
Ignore future executions
Example
const init = once(fn);
init();
init(); // ignored
7. memoize
Problem

Cache function results to improve performance.

Requirements
Store results based on input arguments
Return cached result if available
8. compose
Problem

Compose multiple functions into a single function.

Requirements
Execute functions from left to right
Each function receives output of previous one
9. flattenArray
Problem

Flatten a deeply nested array into a single array.

Requirements
Handle unlimited nesting
Use recursion
Example
flattenArray([1, [2, [3, 4]], 5]);
// [1, 2, 3, 4, 5]
10. createCounter
Problem

Build a counter with private state using closures.

Requirements
Increment
Decrement
Reset
Get value
Modify internal state only through methods
11. createSecretHolder
Problem

Store and manage a private value securely.

Requirements
No direct external access
Provide getter and setter
12. pipeAsync
Problem

Compose asynchronous functions in sequence.

Requirements
Support async + sync functions
Execute left → right
Wait for each promise to resolve
13. JavaScript Behavior Questions
Topics Covered
this binding rules
Hoisting behavior of var
Temporal Dead Zone (let/const)
Closures inside loops
Example Questions
Why does this change when function is detached?
Why does var print 3 in loops with setTimeout?
What is TDZ and when does it occur?

🎯 Goal

These problems are designed to:

Strengthen JavaScript fundamentals
Improve understanding of closures and scope
Practice functional programming patterns
Prepare for frontend interviews