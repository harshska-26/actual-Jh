const { defFilePath } = require("../constants/defFilePath");
const { Users } = require("../users");
const { writeJSON } = require("../utils/utils");

const delUserCtrl = (req, res) => {
    const {id} = req.body;
    const filteredData = Users.users.filter((eachUser) => eachUser.id !== id)
    Users.users = filteredData
    writeJSON(defFilePath, Users)
    return res.status(200).json({message:"Success", Data:filteredData})
}

module.exports={delUserCtrl}