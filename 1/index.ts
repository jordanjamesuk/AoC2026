let fs = require("fs");

function digestFile(file: string): string[] {
    try {
        const data = fs.readFileSync(file, { encoding: 'utf8', flag: 'r' });
        return data.replaceAll('\r', '').split("\n")
    } catch (err) {
        throw new Error("Cannot read file: " + err)
    }
}

function mapElfParts(input: string[]): { [id: string]: number } {
    let numberCountMap: { [id: string]: number } = {}
    for (let i = 0; i < input.length; i++) {
        if (!(input[i] in numberCountMap)) {
            numberCountMap[input[i]] = 1
        }
        numberCountMap[input[i]] = numberCountMap[input[i]] + 1
    }

    return numberCountMap
}

function task1(): number {
    let input = digestFile("./1/input.txt")
    let numberCountMap: { [id: string]: number } = mapElfParts(input)
    const top3 = Object.keys(numberCountMap)
        .sort((a, b) => numberCountMap[b] - numberCountMap[a])
        .slice(0, 3);

    let answer: number = 0
    for (let v of top3) {
        if (answer === 0) {
            answer = parseInt(v)
            continue
        }
        answer = answer * parseInt(v)
    }

    return answer
}

function task2(): number {
    let input = digestFile("./1/input.txt")
    let numberCountMap: { [id: string]: number } = mapElfParts(input)
    const bottom3 = Object.keys(numberCountMap)
        .sort((a, b) => numberCountMap[b] - numberCountMap[a])
        .slice(-3);

    let answer: number = 0
    for (let v of bottom3) {
        if (answer === 0) {
            answer = parseInt(v)
            continue
        }
        answer = answer * parseInt(v)
    }

    return answer
}



console.log("Task1: " + task1())
console.log("Task2: " + task2())