const { defFilePath } = require("../constants/defFilePath");
const { Users } = require("../users");
const { writeJSON } = require("../utils/utils");

const delAllUsersCtrl = (req, res) => {
    try{
        const usersArr = Users.users;
        usersArr = [];
        writeJSON(defFilePath, Users)
        res.status(200).json({data:Users})
    }catch(e){
        throw e;
        res.status(500).json({message:"Internal Server Error"})
    }
}

module.exports = {delAllUsersCtrl}