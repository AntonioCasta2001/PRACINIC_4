import { log } from "console";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
const validateToken = (req: Request, res: Response, next: NextFunction)=>{
    const headerToken = req.headers["authorization"]
    //console.log(headerToken);
    if(headerToken != undefined){
        try {
            const token = headerToken.slice(7)
            jwt.verify(token, process.env.SECRET_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30" ) 
            next()
        } catch (error) {
            res.status(401).json({
                msg: "token invalido"
            })
        }
    }else{
        res.status(401).json({
            msg: "acceso denegado"
        })
    }
}

export default validateToken