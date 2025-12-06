// Arrays

const fruits = ['apple', 'banana', 'cherry'];

// Accessing elements
console.log(fruits[0]); // Output: apple
console.log(fruits[1]); // Output: banana

// Adding elements
fruits.push('date');
console.log(fruits); // Output: ['apple', 'banana', 'cherry', 'date']

// Removing elements
const lastFruit = fruits.pop();
console.log(lastFruit); // Output: date
console.log(fruits); // Output: ['apple', 'banana', 'cherry']

// Destructuring arrays
const [firstFruit, secondFruit] = fruits;
console.log(firstFruit);