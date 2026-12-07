// Pascal's Triangle: each number is the sum of the two numbers above it
//     1
//    1 1
//   1 2 1
//  1 3 3 1
// 1 4 6 4 1

const n = 5;

for (let i = 0; i < n; i++) {
    let row = "";

    // leading spaces to centre the row
    for (let s = 0; s < n - i - 1; s++) {
        row += " ";
    }

    // each value is C(i, j); get the next one from the previous: C(i, j+1) = C(i, j) * (i - j) / (j + 1)
    let value = 1;
    for (let j = 0; j <= i; j++) {
        row += value + " ";
        value = (value * (i - j)) / (j + 1);
    }

    console.log(row.trimEnd());
}
