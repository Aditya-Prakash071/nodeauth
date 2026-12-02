import usermodel from "../models/user.model.js";

import jwt from "jsonwebtoken";


const register = async(req,res)=>{
    const { username, email, password } = req.body;

    const user = await usermodel.create({
        username,
        email,
        password
    })
    
    const token = jwt.sign({id: user._id},process.env.JWT_SECRET)

    res.status(201).json({
        message : "User regiester successfully",
        accessToken : token,
        user : user
    })
}



const authController = {
register
}


export default authController