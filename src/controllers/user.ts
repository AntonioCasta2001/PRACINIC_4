import type { Request, Response } from "express"
import bcrypt from 'bcrypt'
import { User } from "../models/user.js"
import { Op } from "sequelize"
import jwt from "jsonwebtoken"
export const register = async(req: Request, res: Response)=>{
    const {name, lastname, password, email, credential}= req.body

    const passwordHash = await bcrypt.hash(password, 10)
    const userUnique = await User.findOne({where: {[Op.or]:{email: email, credential: credential} }})
    if(userUnique){
        return res.status(400).json({
        msg: `usuario ya existe con el email ${email} o la credencial ${credential}`
        })
    }
    
    console.log("estoy por aqui");
    
    try {
        User.create({
        name: name,
        lastname: lastname,
        email: email,
        password: password,
        credential: credential,
        status: 1
        })
        res.json({
            msg: `user ${name} ${lastname} create success...`
        })
    } catch (error) {
        res.status(400).json({
        msg: `usuario ya existe con el email ${name} ${lastname}`
        })
    }
    
}

export const login = async ( req: Request, res: Response)=>{
    const { password, email}= req.body
    const userOne:any = await User.findOne({where: {email: email}})
    console.log("estoy por aqui");
    if(!userOne){
        return res.status(400).json({
            msg: `Usuario no existe con el email => ${email}`
        })
    }
    const passwordValid:any = await User.findOne({where: {password: password}})
    //const passwordValid = await bcrypt.compare(password, userOne.password);
    if(!passwordValid){
        return res.status(400).json({
            msg: `Password incorrecta => ${password}`
        })
    }
    const token = jwt.sign({
        email: email,
        password: password
    }, process.env.SECRET_KEY || `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30`,{
        expiresIn: "1000000000000"
    });
    res.json({token})
    
}