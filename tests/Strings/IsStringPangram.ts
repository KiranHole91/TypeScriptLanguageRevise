/**
 * Approach 1 : Set of letters >> O(n)
 * toLowerCase() so 'A' and 'a' count as the same letter,
 * keep only a-z in a Set (duplicates ignored), pangram if Set has all 26
 */
function isPangram(sentence: string): boolean {
    const letters = new Set<string>()

    for (const ch of sentence.toLowerCase()) {
        if (ch >= "a" && ch <= "z") {
            letters.add(ch)
        }
    }

    return letters.size === 26
}


const sentences = [
    "The quick brown fox jumps over the lazy dog",
    "Pack my box with five dozen liquor jugs",
    "Hello World",
    "abcdefghijklmnopqrstuvwxy",   // missing 'z'
]

for (const sentence of sentences) {
    console.log(`"${sentence}" >> set : ${isPangram(sentence)}`)
}
