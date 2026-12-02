

/**
 * Approach 1 : split + filter
 * trim() removes outer spaces, split(/\s+/) handles multiple spaces between words
 */
function evenLengthWords(sentence: string): string[] {
    return sentence
        .trim()
        .split(/\s+/)
        .filter(word => word.length > 0 && word.length % 2 === 0)
}

/**
 * Approach 2 : Classic for loop (no filter) >> prints each word directly
 */
function printEvenLengthWords(sentence: string): void {
    const words = sentence.trim().split(/\s+/)

    for (const word of words) {
        if (word.length > 0 && word.length % 2 === 0) {
            console.log(`  ${word} (${word.length})`)
        }
    }
}

const sentences = [
    "This is a java language",
    "  Hello   world   from TypeScript  ",
    "i am odd",
    "",
]

for (const sentence of sentences) {
    console.log(`"${sentence}" >> filter : [${evenLengthWords(sentence).join(", ")}]`)
    printEvenLengthWords(sentence)
}
