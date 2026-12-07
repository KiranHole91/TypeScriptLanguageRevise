// K Pattern (filled)
// Upper half: each row repeats its row number
// Lower half: each row counts its column numbers
// 1 1 1 1 1
// 2 2 2 2
// 3 3 3
// 4 4
// 5
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

const n = 5;

// Upper half: row i has (n - i + 1) entries, each printing the row number
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i + 1; j++) {
        row += i + " ";
    }
    console.log(row.trim());
}

// Lower half: start at 2 so the single middle entry isn't repeated
for (let i = 2; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j + " ";
    }
    console.log(row.trim());
}
