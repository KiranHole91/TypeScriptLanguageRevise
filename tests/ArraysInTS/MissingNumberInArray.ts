/**
 * Find the missing number in an array containing numbers 1..n with exactly one number missing.
 * e.g. [1, 2, 4, 5, 6] >> missing = 3
 */

/**
 * Approach 1 : Sum formula
 * Expected sum of 1..n = n * (n + 1) / 2   (n = arr.length + 1, since one number is missing)
 * Missing = expected sum - actual sum
 */
function missingBySum(arr: number[]): number {
    const n = arr.length + 1
    const expectedSum = (n * (n + 1)) / 2
    const actualSum = arr.reduce((acc, curr) => acc + curr, 0)
    return expectedSum - actualSum
}

/**
 * Approach 2 : XOR (no overflow risk for large numbers)
 * a ^ a = 0 and a ^ 0 = a >> XOR of (1..n) and all array elements leaves only the missing number
 */
function missingByXor(arr: number[]): number {
    const n = arr.length + 1
    let xor = 0
    for (let i = 1; i <= n; i++) xor ^= i
    for (const num of arr) xor ^= num
    return xor
}

/**
 * Approach 3 : Sort and check index (works for unsorted input too)
 * After sorting, arr[i] should be i + 1 >> first mismatch is the missing number
 */
function missingBySort(arr: number[]): number {
    const sorted = [...arr].sort((a, b) => a - b)  // copy, so original is not mutated
    for (let i = 0; i < sorted.length; i++) {
        if (sorted[i] !== i + 1) return i + 1
    }
    return sorted.length + 1   // missing number is the last one (n)
}

const input = [1, 2, 4, 5, 6]
const unsorted = [7, 3, 1, 2, 6, 4]

console.log(`Input : ${input}`)
console.log(`Missing (sum)  : ${missingBySum(input)}`)
console.log(`Missing (xor)  : ${missingByXor(input)}`)
console.log(`Missing (sort) : ${missingBySort(input)}`)

console.log(`Unsorted input : ${unsorted}`)
console.log(`Missing (sum)  : ${missingBySum(unsorted)}`)
console.log(`Missing (xor)  : ${missingByXor(unsorted)}`)
console.log(`Missing (sort) : ${missingBySort(unsorted)}`)
