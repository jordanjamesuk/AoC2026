const fs = require("fs");

function isNumeric(str: string): boolean {
  if (str.trim() === "") return false;
  const num = Number(str);
  return Number.isFinite(num);
}

function digestFile(file: string): string[] {
  try {
    const data = fs.readFileSync(file, { encoding: "utf8", flag: "r" });
    return data
      .replaceAll("\n", "")
      .replaceAll("[", "")
      .replaceAll("]", "")
      .split(" ");
  } catch (err) {
    throw new Error("Cannot read file: " + err);
  }
}

function getCombinations(arr: string[], maxPresses: number): string[][] {
  const result: string[][] = [];

  function backtrack(current: string[]): void {
    // Every sequence up to maxPresses (including 0 presses) is valid
    result.push([...current]);

    if (current.length === maxPresses) {
      return;
    }

    // Start from 0 every time so buttons can be repeated and reordered
    for (let i = 0; i < arr.length; i++) {
      current.push(arr[i]);
      backtrack(current);
      current.pop();
    }
  }

  backtrack([]);
  return result;
}

function evalInstruction(instruction: string, screen: string): string {
  if (instruction.includes("->")) {
    // find and replaceAll
    let conversions = instruction.split("->");
    // we parseInt here to stop leading 0's on the screen.
    // e.g 03
    // this also sets something like 000 to just 0
    return parseInt(
      screen.replaceAll(conversions[0], conversions[1]),
      10,
    ).toString();
  }

  if (instruction === "oct") {
    return parseInt(screen).toString(8);
  }

  if (instruction.includes("*") || instruction.includes("/")) {
    return Math.floor(eval(`${screen} ${instruction}`)).toString();
  }

  if (isNumeric(instruction)) {
    if (parseInt(screen) === 0) {
      return instruction;
    } else {
      return screen + instruction;
    }
  }

  if (instruction === "bksp") {
    let answer = screen.slice(0, -1);
    // we deleted the only character. Back to 0 you go
    if (answer === "") return "0";

    return answer;
  }

  return screen;
}

const input = digestFile("./5/input.txt");

let MAX_INSTRUCTIONS = 3;
let combos = getCombinations(input, MAX_INSTRUCTIONS);

let instructionMapping: { [instructions: string]: number } = {};

// build out map
for (let combo of combos) {
  instructionMapping[combo.join(" ")] = 0;
}

// calculate instructions for map
for (const [combo, _] of Object.entries(instructionMapping)) {
  let screen = "0";

  let instructions = combo.split(" ");
  for (let instruction of instructions) {
    screen = evalInstruction(instruction, screen);
  }

  if (Object.values(instructionMapping).includes(parseInt(screen))) {
    delete instructionMapping[combo];
  } else {
    instructionMapping[combo] = parseInt(screen);
  }
}

let count = 0;

for (const [k, v] of Object.entries(instructionMapping)) {
  count += v;
}

console.log(count);
