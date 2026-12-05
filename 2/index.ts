let fs = require("fs");

function digestFile(file: string): string[] {
    try {
        const data = fs.readFileSync(file, { encoding: 'utf8', flag: 'r' });
        return data.split("");
    } catch (err) {
        throw new Error("Cannot read file: " + err)
    }
}

function findNextWaypoint(startWaypoint: string, endWaypoint: string): number {

    if (startWaypoint === endWaypoint) return fixedWaypointOrder.length

    let reorderedWaypointOrder = structuredClone(fixedWaypointOrder)

    let startIndex = fixedWaypointOrder.findIndex((e) => e === startWaypoint)
    if (startIndex === -1) { throw new Error("Could not find letter") }

    reorderedWaypointOrder.push(...reorderedWaypointOrder.splice(0, startIndex))

    let distance = reorderedWaypointOrder.findIndex((e) => e === endWaypoint)
    if (distance === -1) { throw new Error("Could not calculate distance") }

    return distance
}

function elfTrick(instructionArray: string[]) {
    // ordered from furthest from eachother in the fixed list
    let letterMap: { [key: string]: number } = {
        "r": 0,
        "v": 0,
        "b": 0,
        "y": 0,
        "o": 0
    }
    for (let i = 0; i < instructionArray.length; i++) {
        if (!(instructionArray[i] in letterMap)) {
            letterMap[instructionArray[i]] = 1
        }

        letterMap[instructionArray[i]] = letterMap[instructionArray[i]] + 1
    }

    let reorderedInstructions: string[] = []

    for (const [k, v] of Object.entries(letterMap)) {
        reorderedInstructions.push(...Array(v).fill(k))
    }

    return reorderedInstructions
}

function task1(): number {
    let answer = 0

    for (let i = 0; i < instructionArray.length - 1; i++) {
        if (i === 0) {
            answer = answer + findNextWaypoint("r", instructionArray[i])
        }
        answer = answer + findNextWaypoint(instructionArray[i], instructionArray[i + 1])
    }

    return answer
}

function task2(): number {
    let instructionArrayCopy = structuredClone(instructionArray);
    let reorderedInstructions = elfTrick(instructionArrayCopy)

    let answer = 0

    for (let i = 0; i < reorderedInstructions.length - 1; i++) {
        if (i === 0) {
            answer = answer + findNextWaypoint("r", reorderedInstructions[i])
        }
        answer = answer + findNextWaypoint(reorderedInstructions[i], reorderedInstructions[i + 1])
    }


    return answer
}

let fixedWaypointOrder = ['r', 'o', 'y', 'g', 'b', 'v']

let instructionArray = digestFile("./2/input.txt");

console.log("Task1: " + task1())
console.log("Task2: " + task2())