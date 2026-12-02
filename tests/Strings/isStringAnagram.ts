
/**
 * Approach 1 : Sort both strings and compare >> O(n log n)
 * split("") >> array of chars, sort() >> lexical order, join("") >> back to string
 */
function isAnagramSort(s: string, t: string): boolean {
    if (s.length !== t.length) return false
    return s.split("").sort().join("") === t.split("").sort().join("")
}

/**
 * Approach 2 : Count characters with a Map >> O(n) time
 * Step 1 : count +1 for every char in s
 * Step 2 : count -1 for every char in t, if a count goes below 0 >> t has an extra char
 */
function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false

    const charCount = new Map<string, number>()

    for (const ch of s) {
        charCount.set(ch, (charCount.get(ch) ?? 0) + 1)
    }

    for (const ch of t) {
        const count = charCount.get(ch) ?? 0
        if (count === 0) return false   // char not in s, or used more times than in s
        charCount.set(ch, count - 1)
    }

    return true
}

const pairs: [string, string][] = [
    ["listen", "silent"],
    ["anagram", "nagaram"],
    ["rat", "car"],
    ["aacc", "ccac"],
    ["", ""],
]

for (const [s, t] of pairs) {
    console.log(`"${s}", "${t}" >> sort : ${isAnagramSort(s, t)} , map : ${isAnagram(s, t)}`)
}
