const { defFilePath } = require("../constants/defFilePath");
const { Users } = require("../users");
const { writeJSON } = require("../utils/utils");

const addUserCtrl = (req, res) => {
    try{
        const payload = req.body;
        const usersArr = Users.users;
        usersArr.push(payload);
        writeJSON(defFilePath, Users)
        return res.status(200).json(Users)
    }catch(e){
        console.log(`Error at Controller : ${e}`)
    }
}

module.exports = {addUserCtrl}