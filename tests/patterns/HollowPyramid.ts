// Hollow Pyramid: stars only on the edges and the bottom row
//     *
//    * *
//   *   *
//  *     *
// *********

const n = 5;

for (let i = 1; i <= n; i++) {
    let row = "";

    // leading spaces
    for (let j = i; j < n; j++) {
        row += " ";
    }

    // stars on the edges, spaces inside (full stars on the last row)
    for (let k = 1; k <= 2 * i - 1; k++) {
        if (k === 1 || k === 2 * i - 1 || i === n) {
            row += `${k}`;
        } else {
            row += " ";
        }
    }

    console.log(row);
}
