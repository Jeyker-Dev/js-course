// Templates strings and concatentation examples

let name = "Alice";
let age = 30;

let greetingConcat = "Hello, my name is " + name + " and my age is " + age + ".";
console.log(greetingConcat)
console.log("Hello,", name, "nice to meet you.")
let greetingTemplate = `Hello, my name is ${name} and my age is ${age}.`;
console.log(greetingTemplate);