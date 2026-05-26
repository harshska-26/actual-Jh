import axios from "axios"
export const getUsersService = async() => {
    try{
        const res = await axios.get("http://localhost:2000/getUsers");
        return res.data;
    }catch(e){
        console.log(e);
        throw e;
    }
}

export const addUserService = async(newUserData) => {
    try{
        const res = await axios.post("http://localhost:2000/addUser", newUserData);
        return res.data;
    }catch(e){
        console.log(e);
        throw e;
    }
}

export const delUserService = async(delUserID) => {
    try{
        const res = await axios.delete("http://localhost:2000/delUser", {data : {id : delUserID}});
        return res.data;
    }catch(e){
        console.log(e);
        throw e;
    }
}

export const updateUserService = async(newData) => {
    try{
        const res = await axios.put("http://localhost:2000/updateUser", newData);
        return res.data;
    }catch(e){
        console.log(e);
        throw e;
    }
}

export const delAllUsersService = async() => {
    try{
        const res = await axios.delete("http://localhost:2000/delAll");
        return res.data;
    }catch(e){
      console.log(e);
        throw e;
    }
}
