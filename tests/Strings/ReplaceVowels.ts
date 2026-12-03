const VOWELS = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"])


// Pattern : Loop with Set lookup >> O(n)
function replaceVowelsLoop(str: string, replacement: string): string {
    let result = ""
    for (const ch of str) {
        result += VOWELS.has(ch) ? replacement : ch
    }
    return result
}

// Pattern : Map >> O(n)
function replaceVowelsMap(str: string, replacement: string): string {
    return str.split("").map(ch => (VOWELS.has(ch) ? replacement : ch)).join("")
}


const inputs = ["hello", "TypeScript", "AEIOU", "xyz", ""]

for (const input of inputs) {
    
    console.log(`"${input}" >> loop : ${replaceVowelsLoop(input, "*")}`)
    console.log(`"${input}" >> map : ${replaceVowelsMap(input, "*")}`)
}
