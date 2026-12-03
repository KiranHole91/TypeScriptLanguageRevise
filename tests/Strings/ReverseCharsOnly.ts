function isLetter(ch: string): boolean {
    return /[a-zA-Z]/.test(ch)
}

// Pattern : Two pointers >> O(n)
function reverseCharsTwoPointers(str: string): string {
    const chars = str.split("")
    let left = 0
    let right = chars.length - 1

    while (left < right) {
        if (!isLetter(chars[left]!)) {
            left++
        } else if (!isLetter(chars[right]!)) {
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
function reverseCharsStack(str: string): string {
    const stack: string[] = []
    for (const ch of str) {
        if (isLetter(ch)) stack.push(ch)
    }

    let result = ""
    for (const ch of str) {
        result += isLetter(ch) ? stack.pop() : ch
    }
    return result
}


const inputs = ["ab-cd", "a-bC-dEf-ghIj", "Test1ng-Leet=code-Q!", "123", ""]

for (const input of inputs) {
    console.log(`"${input}" >> two pointers : ${reverseCharsTwoPointers(input)}`)
    console.log(`"${input}" >> stack : ${reverseCharsStack(input)}`)
}
