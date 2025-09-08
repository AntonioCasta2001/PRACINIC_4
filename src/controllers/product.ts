import type { Request, Response } from "express"
import { Products } from "../models/products.js"
export const registerproduct = async(req: Request, res: Response)=>{
    const {name, description}= req.body

    Products.create({
        name: name,
        description: description,
        status: 1
    })
    res.json({
        msg: `user ${name} ${description} create success...`
    })
}

export const getProducts = async(req: Request, res: Response)=>{
    const listProducts = await Products.findAll();
    res.json({listProducts})
}
