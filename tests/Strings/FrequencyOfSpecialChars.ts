// Special char = anything that is not a letter, digit or whitespace

// Pattern : Loop + Map >> O(n)
function frequencyMap(str: string): Map<string, number> {
    const freq = new Map<string, number>()
    for (const ch of str) {
        const isLetter = ch.toLowerCase() !== ch.toUpperCase()
        const isDigit = ch >= "0" && ch <= "9"
        const isSpace = ch.trim() === ""
        if (!isLetter && !isDigit && !isSpace) {
            freq.set(ch, (freq.get(ch) ?? 0) + 1)
        }
    }
    return freq
}

// Pattern : Regex + Object >> O(n)
function frequencyRegex(str: string): Record<string, number> {
    const freq: Record<string, number> = {}
    const specials = str.match(/[^a-zA-Z0-9\s]/g) ?? []
    for (const ch of specials) {
        freq[ch] = (freq[ch] ?? 0) + 1
    }
    return freq
}




const inputs = ["Hello@World#2024!!", "a$b$c$d", "user.name@mail.com", "No specials 123", "@#$%^&*()@#", ""]

for (const input of inputs) {
    console.log(`"${input}" >> map :`, Object.fromEntries(frequencyMap(input)))
    console.log(`"${input}" >> regex :`, frequencyRegex(input))
   // console.log(`"${input}" >> reduce :`, frequencyReduce(input))
}
