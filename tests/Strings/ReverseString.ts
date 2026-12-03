// Pattern : Built-in methods >> O(n)
function reverseBuiltIn(str: string): string {
    return str.split("").reverse().join("")
}

// Pattern : Reverse loop >> O(n)
function reverseLoop(str: string): string {
    let reversed = ""
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i]
    }
    return reversed
}

// Pattern : Two pointers >> O(n)
function reverseTwoPointers(str: string): string {
    const chars = str.split("")
    let left = 0
    let right = chars.length - 1

    while (left < right) {
        [chars[left], chars[right]] = [chars[right]!, chars[left]!]
        left++
        right--
    }
    return chars.join("")
}

// Pattern : Recursion >> O(n)
function reverseRecursive(str: string): string {
    if (str.length <= 1) return str
    return reverseRecursive(str.slice(1)) + str[0]
}


const inputs = ["hello", "TypeScript", "a", "", "racecar"]

for (const input of inputs) {
    console.log(`"${input}" >> built-in : ${reverseBuiltIn(input)}`)
    console.log(`"${input}" >> loop : ${reverseLoop(input)}`)
    console.log(`"${input}" >> two pointers : ${reverseTwoPointers(input)}`)
    console.log(`"${input}" >> recursion : ${reverseRecursive(input)}`)
   
}
