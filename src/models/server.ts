import express, { type Application } from 'express';
import sequelize from '../database/connection.js';
import Rproduct from '../routes/product.js';
import RUser from '../routes/users.js';
import { User } from './user.js';
import { Products } from './products.js';
import cors from 'cors'

class Server{
    private app: Application;
    private port: string;

    constructor(){
        this.app = express();
        this.port = process.env.PORT || "3017";
        this.listen();
        this.midlewares();
        this.router();
        this.DBconet();
        
    }
    listen(){
        this.app.listen(this.port, ()=>{
            console.log("this execute from port: "+this.port);
            
        })
    }
    router(){
        this.app.use(RUser);
        this.app.use(Rproduct);
    }
    midlewares(){
        this.app.use(cors());
    }
    async DBconet(){
        try{
            //await sequelize.authenticate();
            await User.sync({ force: true});
            await Products.sync();
            console.log("The table for the user was just (re) created!");
            console.log("Conexion Exitosa");
            
        }catch(error){
            console.log("Conexion Erronea",error);
        }
    }
}

export default Server
