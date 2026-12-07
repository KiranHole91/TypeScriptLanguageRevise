const n = 5;

// Upper half (including the middle row)
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = i; j < n; j++) {
        row += " ";
    }
    for (let k = 1; k < 2 * i; k++) {
        row += "*";
    }
    console.log(row);
}

// Lower half (start at n - 1 so the middle row isn't repeated)
for (let i = n - 1; i >= 1; i--) {
    let row = "";
    for (let j = n; j > i; j--) {
        row += " ";
    }
    for (let k = 1; k < 2 * i; k++) {
        row += "*";
    }
    console.log(row);
}
