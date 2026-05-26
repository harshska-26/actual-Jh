
const updateUserVal = (req, res, next) => {
    try{
        const {id, name, email, age} = req.body;
    
        if(!name ||!id || !email || !age){
            return res.status(401).json({message:"Required fields missing"})
        }
        next();
    }catch(e){
        console.log(`Error at Val ${e}`)
    }
}

module.exports = {updateUserVal}