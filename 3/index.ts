let fs = require("fs");

function digestFile(file: string): string[][] {
    try {
        const data = fs.readFileSync(file, { encoding: 'utf8', flag: 'r' });
        let rows = data.split("\r\n");
        let final: string[][] = []
        for (let row of rows) {
            final.push(row.split(""))
        }
        return final
    } catch (err) {
        throw new Error("Cannot read file: " + err)
    }
}

function countSquares(cut: string[][]): number {
    if (cut[0][0] !== "#") return 0;
    let count = 0;
    for (let d = 1; d < cut.length && d < cut[0].length; d++) {
        if (cut[0][d] === "#" && cut[d][0] === "#" && cut[d][d] === "#") count++;
    }
    return count;
}

let treeArray: string[][] = digestFile("./3/input.txt")


let squareCount = 0

for (const [i, row] of treeArray.entries()) {
    for (const [j, char] of treeArray[i].entries()) {
        let found = false
        if (char === "#") {
            const cut = treeArray.slice(i).map(r => r.slice(j));
            squareCount += countSquares(cut);
        }

        if (found) squareCount++
    }
}

console.log(squareCount)