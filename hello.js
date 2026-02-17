// print string
console.log("hello world")
let u = 'Ritesh Verma'
console.log(u)

// print the value of variable
let v = 3
console.log(v)

// find the datatype of the variable
console.log(typeof(u))
console.log(typeof(v))
console.log(typeof(true))
console.log(typeof(false))
console.log(typeof(null))

// perform basic airthmatic operation
console.log(34)
console.log(23+23)
console.log(33-53)
console.log(34*2)
console.log(23/2)
console.log(34%2)
console.log(4**2)
console.log(2%4)

// make calculator
console.log("calculator")
let a = 34
let b = 23
console.log("Addition of a and b is:")
console.log(a + "+" + b + '=', a+b)
console.log(`Subtraction of ${a} and ${b} is:`)
console.log(a + "-" + b + '=', a-b)
console.log("Multiplication of a and b is:")
console.log(a + "*" + b + '=', a*b)
console.log("Division of a and b is:")
console.log(a + "+" + b + '=', a/b)
console.log("Modulus of a and b is:")
console.log(a + "%" + b + '=', a%b)
console.log("Exponentiation of a and b is:")
console.log(a + "**" + b + '=', a**b)


// Area Calculation of recatangle:
console.log("find the are of the rectangle:")
let length = 23
let breadth = 13
let area = length * breadth
console.log(`The area of the rectangle is: ${area}`)
console.log("")

// Area calculation of triangle:
console.log("find the area of triangle:")
let base = 23
let height = 23
let area1 = 0.5 * base * height
console.log(`The area of the triangle is: ${area1}`)
console.log("")

// Parameter calculation of rectangle:
console.log("find the parameter of rectangle:")
let parameter = 2 * (length + breadth)
console.log(`The parameter of the rectangle is: ${parameter}`)

// function to greet your name
function greet(name){
    return `Hello, ${name}! Welcome to the program.`
}

console.log("")
console.log(greet("Ritesh Verma"))
console.log("")

// find the area of the square
console.log("area of square:")
let side = 4
let area2 = side * side
console.log(`The area of square of side ${side} is: ${area2}`)
console.log("")

// find the perimeter of square
console.log("perimeter of square:")
console.log(`The perimeter of square of side ${side} is: ${4 * side}`)
console.log("")

// find the area of circle
console.log("area of circle:")
let radius = 4
console.log(`The area of circle of radius ${radius} is: ${Math.PI * radius * radius}`)
console.log("")

// find the circumference of circle
console.log("circumference of circle:")
console.log(`The circumference of circle of radius ${radius} is: ${2 * Math.PI * radius}`)
console.log("")

// swap two number using third vraible
console.log("swap two numbers:")
let num1 = 2
let num2 = 4
let temp = num1
num1 = num2
num2 = temp
console.log(`After swapping, num1 is: ${num1}, num2 is: ${num2}`)
console.log("")

// find the sum of n natural numbers
console.log("print sum of n natural numbers:")
let n = 10
let sum = (n * (n + 1)) / 2
console.log(`The sum of first ${n} natural numbers is: ${sum}`)
console.log("")

// find the sum of first n even numbers
console.log("print sum of first n even nubers:")
let n1 = 5
let sum1 = n1 * (n1 + 1)
console.log(`The sum of first ${n1} even numbers is: ${sum1}`)
console.log("")

// swap two number without third virable.
console.log("swap two numbers without temp variable:")
let x = 2
let y = 3
x = x + y
y = x - y
x = x - y
console.log(`After swapping without temp variable, x is: ${x}, y is: ${y}`)
console.log("")

// print the first digit of three digit number
console.log("print the first digit of a three digit number:")
let number = 582
let firstDigit = parseInt(number/100)
console.log(`The first digit of ${number} is: ${firstDigit}`)
console.log("")

// print second digit of a two digit number
console.log("print the second digit of a two digit number:")
let secondDigit = number % 10
console.log(`The second digit of ${number} is: ${secondDigit}`)
console.log("")

// wap to find the first, middle, last digit of three digit number.
