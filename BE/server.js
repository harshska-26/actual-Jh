const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv");
const { Users } = require("./users");
const { addUserVal } = require("./Validations/addUser.validation");
const { addUserCtrl } = require("./controllers/addUSer.controller");
const { delUserVal } = require("./Validations/delUser.validation");
const { delUserCtrl } = require("./controllers/delUser.controller");
const { updateUserVal } = require("./Validations/updateUser.validation");
const { updateUserCtrl } = require("./controllers/updateUser.controller");
const { delAllUsersCtrl } = require("./controllers/delAllUsers.controller");
dotenv.config()
const app = express();
app.use(express.json());
app.use(cors({origin:"http://localhost:5173"}))

app.get("/getUsers", (req, res) => {
    return res.status(200).json(Users)
})

app.post("/addUser", addUserVal, addUserCtrl )
app.delete("/delUser", delUserVal, delUserCtrl )
app.put("/updateUser", updateUserVal, updateUserCtrl)
app.delete("/delAll", delAllUsersCtrl)

app.listen(process.env.PORT, () => console.log(`Server is runnning on ${process.env.PORT}`))