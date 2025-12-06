// Loops

// Example of a for loop
for (let i = 0; i < 5; i++) {
    console.log("For Loop iteration:", i);
}

// Example of a while loop
let j = 0;
while (j < 5) {
    console.log("While Loop iteration:", j);
    j++;
}

// Example of a do...while loop
let k = 0;
do {
    console.log("Do...While Loop iteration:", k);
    k++;
} while (k < 5);

// Example of a for...of loop
const array = ['a', 'b', 'c', 'd', 'e'];
for (const element of array) {
    console.log("For...Of Loop element:", element);
}

// Example of a for...in loop
const object = {name: 'Alice', age: 25, city: 'Wonderland'};
for (const key in object) {
    console.log(`For...In Loop key: ${key}, value: ${object[key]}`);
}

// Example of using break in a loop
for (let m = 0; m < 10; m++) {
    if (m === 5) {
        console.log("Breaking the loop at iteration:", m);
        break;
    }
    console.log("Loop iteration before break:", m);
}

// Foreach
array.forEach((element, index) => {
    console.log(`forEach element at index ${index}:`, element);
});

// Map
const mappedArray = array.map((element) => {
    return element.toUpperCase();
});
console.log("Mapped Array:", mappedArray);

// Filter
const filteredArray = array.filter((element) => {
    return element !== 'c';
});
console.log("Filtered Array:", filteredArray);