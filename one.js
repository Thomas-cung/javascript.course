console.log("Hello World")
console.log("typeof undefined:", typeof undefined)
console.log("typeof null:", typeof null)
console.log("typeof true:", typeof true)
console.log("typeof false:", typeof false)
console.log("typeof 12312:", typeof 12312)
console.log("typeof 12.1212:", typeof 12.1212)
console.log("typeof 'single quotes'", typeof 'single quotes')
console.log("typeof \"double quotes\"", typeof "double quotes")
console.log("typeof console.log", typeof console.log)

//variables
var legacy = "hello"
let mutable = "mutable"
const unmutable = "unmutable"

// {
//     let foo = "foo"

//     console.log(foo)
// }
// console.log(foo)

{
    var bar = "bar"

    console.log(bar)
}
console.log(bar)

//Arithmetic Operators

console.log(1 + 1)//Addition
console.log(1 - 1)//Subtraction
console.log(1 * 1)//Multiplication
console.log(1 / 1)//Division
console.log(2 % 5)//Remainder
console.log(+"5")
console.log(-5)
let five = 5
console.log(++five)//Pre increment
console.log(five++)//Post increment
console.log(--five)//Pre increment
console.log(five--)//Post incerment

//String concatenation
console.log("Hello" + "World")
//String interpolation or Template string
// const name = "Htet"
// console.log(`Hello ${name}`)

//Comparsion operators
console.log(1 > 2)
console.log(1 < 2)
console.log(1 >= 2)
console.log(1 <= 2)
console.log(1 == "1")//true
console.log(1 === "1")//false

//Logical operators
console.log(true && true)//true
console.log(true && false)//false
console.log(false && true)//false
console.log(false && false)//false

console.log(true || true)//true
console.log(true || false)//true
console.log(false || true)//true
console.log(false || false)//false

console.log(!true)//false
console.log(!false)//true

//Conditional

if (true) {
    console.log("This is Logged")
} else {
    console.log("This is never logged")
}

if (false) {
    console.log("This is never logged")
} else {
    console.log("This is logged")
}

// let age = prompt("What is your age?")

// if (age < 5) {
//     console.log("Baby")
// } else if (age < 13) {
//     console.log("Child")
// } else if (age <= 19) {
//     console.log("Teenager")
// } else {
//     console.log("Adult")
// }


// let type = prompt("User type")

// switch (type) {
//     case "customer": { alert("Hello Customer"); break; }
//     case "admin": { alert("Hello Admin"); break; }
//         defaultf: { alert("I don't know you"); break; }
// }

// let i = 0;

// while (i < 5) {
//     console.log(i)
//     i++
// }

let i = 0;
while (true) {
    if (i > 5) {
        break
    }
    if (i == 2) {
        i++
        continue
    }
    console.log(i)
    i++
}

let name = "Thomas"
for (let i = 0; i < name.length; i++) {
    console.log(name[i])
}

// let password = prompt("Enter password")
//min length 8
//min uppercase 1
//min lowercase 1
//min digit 1
// min !@#$% 1

//TODO
let password = prompt("Enter your password")

if (password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%]/.test(password)) {
    console.log("password is valid")
} else {
    console.log("password is not valid")
}