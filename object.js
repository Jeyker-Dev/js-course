// Objects

const persons = {
    name: "Manuel",
    age: 23,
    isMale: true,
}

// Destructuring
const { name } = persons

// Add a new value to the object
persons.lastname = "Mendoza"

console.log("My name is " + persons.name + " and my age is " + persons.age + " and am i male? " + persons.isMale)
console.log(name)
console.log(persons)