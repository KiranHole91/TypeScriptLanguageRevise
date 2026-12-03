// Pattern : Split and filter >> O(n)
function wordCountSplit(str: string): number {
    return str.split(" ").filter(word => word !== "").length
}

// Pattern : Loop with word-start flag >> O(n)
function wordCountLoop(str: string): number {
    let count = 0
    let inWord = false
    for (const ch of str) {
        if (ch !== " " && !inWord) {
            count++
            inWord = true
        } else if (ch === " ") {
            inWord = false
        }
    }
    return count
}

// Pattern : Frequency map >> O(n)
function wordFrequency(str: string): Map<string, number> {
    const freq = new Map<string, number>()
    for (const word of str.split(" ")) {
        if (word === "") continue
        freq.set(word, (freq.get(word) ?? 0) + 1)
    }
    return freq
}


const inputs = ["hello world", "  TypeScript   is fun  ", "the cat and the hat", "single", ""]

for (const input of inputs) {
    console.log(`"${input}" >> split : ${wordCountSplit(input)}`)
    console.log(`"${input}" >> loop : ${wordCountLoop(input)}`)
    console.log(`"${input}" >> frequency :`, wordFrequency(input))
}
