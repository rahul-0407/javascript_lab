// wap to find the first, middle, last digit of three digit number.
let newNumber = 582
let firstDigit = parseInt(newNumber/100)
let middleDigit = parseInt((newNumber/10)%10)
let lastDigit = newNumber % 10
console.log(`The first digit of ${newNumber} is: ${firstDigit}`)
console.log(`The middle digit of ${newNumber} is: ${middleDigit}`)
console.log(`The last digit of ${newNumber} is: ${lastDigit}`)