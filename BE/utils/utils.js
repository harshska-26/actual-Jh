const fs = require("fs")

const readJSON = (path) => {
    const data = fs.readFileSync(path);
    const parseData = JSON.parse(data)
    return parseData;
}

const writeJSON = (path, data) => {
    const newData = fs.writeFileSync(path, JSON.stringify(data))
    return true; 
}

module.exports={writeJSON, readJSON}