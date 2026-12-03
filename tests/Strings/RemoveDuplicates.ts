// Pattern : Set >> O(n)
function removeDuplicatesSet(str: string): string {
    return [...new Set(str)].join("")
}

// Pattern : Loop with Set lookup >> O(n)
function removeDuplicatesLoop(str: string): string {
    const seen = new Set<string>()
    let result = ""
    for (const ch of str) {
        if (!seen.has(ch)) {
            seen.add(ch)
            result += ch
        }
    }
    return result
}

// Pattern : Filter with indexOf >> O(n^2)
function removeDuplicatesFilter(str: string): string {
    return str.split("").filter((ch, i) => str.indexOf(ch) === i).join("")
}


const inputs = ["programming", "hello", "aabbcc", "abc", ""]

for (const input of inputs) {
    console.log(`"${input}" >> set : ${removeDuplicatesSet(input)}`)
    console.log(`"${input}" >> loop : ${removeDuplicatesLoop(input)}`)
    console.log(`"${input}" >> filter : ${removeDuplicatesFilter(input)}`)
}
