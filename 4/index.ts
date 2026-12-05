let fs = require("fs");

function digestFile(file: string): string[] {
  try {
    const data = fs.readFileSync(file, { encoding: "utf8", flag: "r" });
    return data.split("\r\n");
  } catch (err) {
    throw new Error("Cannot read file: " + err);
  }
}

let barcodesArray = digestFile("./4/input.txt");

function lettersCheck(word: string[]): boolean {
  if (word.filter((e) => e !== "?").length > 0) return true;
  return false;
}

function questionmarkCheck(word: string[]): boolean {
  if (word.filter((e) => e === "?").length > 0) return true;
  return false;
}

function sameLetterCheck(word: string[]): boolean {
  let onlyLetters = word.filter((e) => e !== "?");
  return onlyLetters.every((l) => l === onlyLetters[0]);
}

function getAllChunkLayouts(str: string): string[][][] {
  const allLayouts: string[][][] = [];

  for (let size = 1; size <= str.length; size++) {
    const chunks: string[][] = [];

    for (let i = 0; i < str.length; i += size) {
      chunks.push(str.slice(i, i + size).split(""));
    }

    allLayouts.push(chunks);
  }

  return allLayouts;
}

function getShortestPatternLength(letters: string[]): number {
  if (sameLetterCheck(letters)) {
    return 0;
  }

  const layouts = getAllChunkLayouts(letters.join(""));

  for (const rows of layouts) {
    const numCols = rows[0].length;
    let validColumns = 0;

    for (let col = 0; col < numCols; col++) {
      const colLetters = rows
        .map((row) => row[col])
        .filter((char): char is string => char !== undefined);

      if (sameLetterCheck(colLetters)) {
        validColumns++;
      }
    }

    if (validColumns === numCols) {
      return numCols;
    }
  }

  return letters.length;
}

let count = 0;

for (const barcode of barcodesArray) {
  let letters = barcode.split("");

  if (!lettersCheck(letters) && questionmarkCheck(letters)) {
    count++;
    continue;
  }

  if (sameLetterCheck(letters)) {
    count++;
    continue;
  }

  if (letters.filter((l) => l !== "?").length === 1) {
    count++;
    continue;
  }

  count += getShortestPatternLength(letters);
}

console.log(count);
