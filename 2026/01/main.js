const fs = require("fs");

const loadData = (filename) => {
    const data = fs
        .readFileSync(filename, "utf8")
        .split(/\r?\n/)
        .slice(0, -1)
        .map(Number);
    console.log(data);
    return data;
};

const part1 = (data) => {
    data = JSON.parse(JSON.stringify(data));
    const counts = data.reduce((prev, curr) => {
        return {
            ...prev,
            [curr]: (prev[curr] || 0) + 1
        }
    }, {});
    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(d => Number(d[0]))
        .reduce((prev, curr) => prev * curr, 1)
};
const part2 = (data) => {
    data = JSON.parse(JSON.stringify(data));
    const counts = data.reduce((prev, curr) => {
        return {
            ...prev,
            [curr]: (prev[curr] || 0) + 1
        }
    }, {});
    return Object.entries(counts)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .map(d => Number(d[0]))
        .reduce((prev, curr) => prev * curr, 1)
};

const inputs = [];
inputs.push("sample_0.txt");
inputs.push("input.txt");
inputs.forEach((filename) => {
    console.log(filename);
    const data = loadData(filename);
    console.log("part1", part1(data));
    console.log("part2", part2(data));
});
