const { defFilePath } = require("../constants/defFilePath");
const { Users } = require("../users");
const { writeJSON } = require("../utils/utils");

const updateUserCtrl = (req, res) => {
  try {
    const { id } = req.body;
    const payload = req.body;
    const updatedArr = Users.users.map((eachUser) =>
      eachUser.id === id ? payload : eachUser,
    );
    Users.users = updatedArr;
    writeJSON(defFilePath, Users);
    res.status(200).json(Users);
  } catch (e) {
    console.log(`Error at Controller : ${e}`);

    res.status(500).json({ message: "Internal Server Error" });
  }
};

// const updateUserCtrl = (req, res) => {
// try{
//     const {id} = req.body;
//     const payload = req.body;
//     const updatedArr = Users.users.map((eachUser) =>{
//          if(eachUser.id === id){
//             return payload
//          }
//          else{
//             return eachUser
//          }
//     })
//    Users.users=updatedArr
//     writeJSON(defFilePath, Users)
//     res.status(200).json(Users)
// }catch(e){
//     console.log(`Error at Controller : ${e}`);

//     res.status(500).json({message:"Internal Server Error"})
// }

// }
module.exports = { updateUserCtrl };
