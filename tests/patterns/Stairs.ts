// Stairs Pattern: each step is 2 rows tall and 2 numbers wider than the last
// 1 2
// 1 2
// 1 2 3 4
// 1 2 3 4
// 1 2 3 4 5 6
// 1 2 3 4 5 6
// 1 2 3 4 5 6 7 8
// 1 2 3 4 5 6 7 8

const steps = 4;
const stepHeight = 2;
const stepWidth = 2;

for (let i = 1; i <= steps; i++) {
    for (let h = 1; h <= stepHeight; h++) {
        let row = "";
        for (let k = 1; k <= i * stepWidth; k++) {
            row += k + " ";
        }
        console.log(row.trim());
    }
}
