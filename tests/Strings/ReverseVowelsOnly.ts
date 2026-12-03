const VOWELS = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"])

// Pattern : Two pointers >> O(n)
function reverseVowelsTwoPointers(str: string): string {
    const chars = str.split("")
    let left = 0
    let right = chars.length - 1

    while (left < right) {
        if (!VOWELS.has(chars[left]!)) {
            left++
        } else if (!VOWELS.has(chars[right]!)) {
            right--
        } else {
            [chars[left], chars[right]] = [chars[right]!, chars[left]!]
            left++
            right--
        }
    }
    return chars.join("")
}

// Pattern : Stack >> O(n)
function reverseVowelsStack(str: string): string {
    const stack: string[] = []
    for (const ch of str) {
        if (VOWELS.has(ch)) stack.push(ch)
    }

    let result = ""
    for (const ch of str) {
        result += VOWELS.has(ch) ? stack.pop() : ch
    }
    return result
}




const inputs = ["hello", "leetcode", "TypeScript", "AEIOU", "xyz", ""]

for (const input of inputs) {
    console.log(`"${input}" >> two pointers : ${reverseVowelsTwoPointers(input)}`)
    console.log(`"${input}" >> stack : ${reverseVowelsStack(input)}`)

}
