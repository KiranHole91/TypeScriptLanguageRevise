/**
 * Swap two numbers.
 * e.g. a = 10, b = 20 >> a = 20, b = 10
 */

/**
 * Approach 1 : Using a temp variable (most readable)
 */
function swapWithTemp(a: number, b: number): [number, number] {
    let temp = a
    a = b
    b = temp
    return [a, b]
}

/**
 * Approach 2 : Array destructuring (idiomatic JS/TS)
 */
function swapWithDestructuring(a: number, b: number): [number, number] {
    [a, b] = [b, a]
    return [a, b]
}

/**
 * Approach 3 : Arithmetic (+ and -), no extra variable
 * Note: can lose precision for very large numbers (beyond Number.MAX_SAFE_INTEGER)
 */
function swapWithArithmetic(a: number, b: number): [number, number] {
    a = a + b   // a holds the sum
    b = a - b   // sum - b = original a
    a = a - b   // sum - original a = original b
    return [a, b]
}

/**
 * Approach 4 : XOR, no extra variable (works for integers only)
 * x ^ x = 0 and x ^ 0 = x
 */
function swapWithXor(a: number, b: number): [number, number] {
    a = a ^ b
    b = a ^ b   // (a ^ b) ^ b = a
    a = a ^ b   // (a ^ b) ^ a = b
    return [a, b]
}

/**
 * Bonus : Swap two elements inside an array by index
 */
function swapInArray(arr: number[], i: number, j: number): number[] {
    const x = arr[i]
    const y = arr[j]
    if (x === undefined || y === undefined) return arr   // index out of range, nothing to swap
    arr[i] = y
    arr[j] = x
    return arr
}

const a = 10
const b = 20

console.log(`Before         : a = ${a}, b = ${b}`)
console.log(`Temp           : ${swapWithTemp(a, b)}`)
console.log(`Destructuring  : ${swapWithDestructuring(a, b)}`)
console.log(`Arithmetic     : ${swapWithArithmetic(a, b)}`)
console.log(`XOR            : ${swapWithXor(a, b)}`)

const arr = [1, 2, 3, 4, 5]
console.log(`Array before   : ${arr}`)
console.log(`Swap idx 0 & 4 : ${swapInArray(arr, 0, 4)}`)
