const { defFilePath } = require("./constants/defFilePath");
const { readJSON } = require("./utils/utils");

const Users = readJSON(defFilePath)

module.exports={Users}