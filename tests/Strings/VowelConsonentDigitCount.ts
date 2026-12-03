const VOWELS = new Set(["a", "e", "i", "o", "u"])

type Counts = { vowels: number; consonants: number; digits: number; others: number }

// Pattern : Loop with char comparison >> O(n)
function countLoop(str: string): Counts {
    const counts: Counts = { vowels: 0, consonants: 0, digits: 0, others: 0 }
    for (const ch of str.toLowerCase()) {
        if (ch >= "a" && ch <= "z") {
            if (VOWELS.has(ch)) counts.vowels++
            else counts.consonants++
        } else if (ch >= "0" && ch <= "9") {
            counts.digits++
        } else {
            counts.others++
        }
    }
    return counts
}

// Pattern : Char codes >> O(n)
function countCharCodes(str: string): Counts {
    const counts: Counts = { vowels: 0, consonants: 0, digits: 0, others: 0 }
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i) | 32
        const isLetter = code >= 97 && code <= 122
        const isDigit = str.charCodeAt(i) >= 48 && str.charCodeAt(i) <= 57

        if (isLetter && VOWELS.has(String.fromCharCode(code))) counts.vowels++
        else if (isLetter) counts.consonants++
        else if (isDigit) counts.digits++
        else counts.others++
    }
    return counts
}



const inputs = ["Hello World 123", "TypeScript5", "AEIOU", "@#$ 42", ""]

for (const input of inputs) {
    console.log(`"${input}" >> loop :`, countLoop(input))
    console.log(`"${input}" >> char codes :`, countCharCodes(input))
    //console.log(`"${input}" >> reduce :`, countReduce(input))
}
