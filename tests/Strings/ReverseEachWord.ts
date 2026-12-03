// Pattern : Built-in methods >> O(n)
function reverseEachWordBuiltIn(str: string): string {
    return str.split(" ").map(word => word.split("").reverse().join("")).join(" ")
}

// Pattern : Nested loop >> O(n)
function reverseEachWordLoop(str: string): string {
    const words = str.split(" ")
    let result = ""

    for (let w = 0; w < words.length; w++) {
        const word = words[w]!
        let reversed = ""
        for (let i = word.length - 1; i >= 0; i--) {
            reversed += word[i]
        }
        (result += w === 0) ? reversed : " " + reversed
    }
    return result
}

// Pattern : Two pointers >> O(n)
function reverseEachWordTwoPointers(str: string): string {
    const chars = str.split("")
    let start = 0

    for (let end = 0; end <= chars.length; end++) {
        if (end === chars.length || chars[end] === " ") {
            let left = start
            let right = end - 1
            while (left < right) {
                [chars[left], chars[right]] = [chars[right]!, chars[left]!]
                left++
                right--
            }
            start = end + 1
        }
    }
    return chars.join("")
}

// Pattern : Stack >> O(n)
function reverseEachWordStack(str: string): string {
    const stack: string[] = []
    let result = ""

    for (const ch of str + " ") {
        if (ch === " ") {
            while (stack.length) result += stack.pop()
            result += " "
        } else {
            stack.push(ch)
        }
    }
    return result.slice(0, -1)
}


const inputs = ["hello world", "TypeScript is fun", "a b c", "", "single"]

for (const input of inputs) {
    console.log(`"${input}" >> built-in : ${reverseEachWordBuiltIn(input)}`)
    console.log(`"${input}" >> loop : ${reverseEachWordLoop(input)}`)
    console.log(`"${input}" >> two pointers : ${reverseEachWordTwoPointers(input)}`)
    console.log(`"${input}" >> stack : ${reverseEachWordStack(input)}`)
}
