/**
 * Count the digits after the decimal point in a number.
 * e.g. 12.345 >> 3 , 100 >> 0 , -0.5 >> 1
 */

/**
 * Approach 1 : split()
 * "12.345".split('.') >> ["12", "345"] >> length of second part = 3
 * No "." >> ["100"] >> second part undefined >> 0
 */
function countBySplit(num: number): number {
    const parts = num.toString().split('.')
    return parts[1]?.length ?? 0
}

/**
 * Approach 2 : indexOf()
 * "12.345".indexOf('.') >> 2
 * digits after "." = total length - dot index - 1 >> 6 - 2 - 1 = 3
 * No "." >> indexOf returns -1 >> 0
 */
function countByIndexOf(num: number): number {
    const str = num.toString()
    const dotIndex = str.indexOf('.')
    return dotIndex === -1 ? 0 : str.length - dotIndex - 1
}

const inputs = [12.345, 100, -0.5, 3.14159, 0.1]

for (const n of inputs) {
    console.log(`${n} >> split: ${countBySplit(n)} , indexOf: ${countByIndexOf(n)}`)
}
