/**
 * Length of Last Word
 * Given a string of words and spaces, return the length of the last word.
 * A word is a sequence of non-space characters.
 *
 * "Hello World"                  >> 5  ("World")
 * "   fly me   to   the moon  "  >> 4  ("moon")
 * "luffy is still joyboy"        >> 6  ("joyboy")
 */

/**
 * Approach 1 : Built-in methods
 * trim() removes leading/trailing spaces, split(" ") breaks into words, take last one
 */
function lengthOfLastWordBuiltIn(s: string): number {
    const words = s.trim().split(" ")
    return words[words.length - 1]?.length ?? 0   // ?. needed: strict mode treats array index as possibly undefined
}

/**
 * Approach 2 : Loop from the end (no extra array) >> O(n) time, O(1) space
 * Step 1 : skip trailing spaces
 * Step 2 : count characters until next space or start of string
 */
function lengthOfLastWord(s: string): number {
    let i = s.length - 1
    let length = 0

    while (i >= 0 && s[i] === " ") {   // skip trailing spaces
        i--
    }

    while (i >= 0 && s[i] !== " ") {   // count last word characters
        length++
        i--
    }

    return length
}

const inputs = ["Hello World", "   fly me   to   the moon  ", "luffy is still joyboy", "a", "   "]

for (const str of inputs) {
    console.log(`"${str}" >> built-in : ${lengthOfLastWordBuiltIn(str)} , loop : ${lengthOfLastWord(str)}`)
}
