const fs = require("fs");

const waypoints = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv";
const wayLen = waypoints.length;

const loadData = (filename) => {
    const data = fs
        .readFileSync(filename, "utf8")
        .split(/\r?\n/)
        .slice(0, -1)
        .map((d) => {
            return d.split("");
        });
    console.log(data);
    return data[0];
};

const part1 = (data) => {
    data = JSON.parse(JSON.stringify(data));
    let i = 0;
    data.forEach(c => {
        i++;
        while (waypoints[i % wayLen] != c) {
            i++;
        }
    })
    return i;
};
const DIST_CACHE = {}
const asd = (originalPos, c) => {
    const key = `${originalPos}-${c}`;
    if (DIST_CACHE[key]) {
        return DIST_CACHE[key];
    }
    let i = originalPos + 1;
    while (waypoints[i % wayLen] != c) {
        i++;
    }
    DIST_CACHE[key] = i - originalPos;
    return DIST_CACHE[key];
}
const findBestColor = (originalPos, data) => {
    let bestColor, bestColorDist = 0;
    const remainColors = new Set(data)
    remainColors.forEach(c => {
        const dist = asd(originalPos, c);
        if (dist > bestColorDist) {
            bestColorDist = dist;
            bestColor = c;
        }
    })
    return {
        c: bestColor,
        dist: bestColorDist
    }
}
const part2 = (data) => {
    data = JSON.parse(JSON.stringify(data));
    const bestOrder = [];
    let currentPos = 0;

    while (data.length > 0) {
        const { c, dist } = findBestColor(currentPos, data);
        bestOrder.push(c)
        currentPos += dist;
        data.splice(data.indexOf(c), 1);
    }
    return part1(bestOrder);
};

const inputs = [];
inputs.push("sample_0.txt");
inputs.push("sample_1.txt");
inputs.push("sample_2.txt");
inputs.push("sample_3.txt");
inputs.push("input.txt");
inputs.forEach((filename) => {
    console.log(filename);
    const data = loadData(filename);
    console.log("part1", part1(data));
    console.log("part2", part2(data));
});
