var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import express, {} from 'express';
import sequelize from '../database/connection.js';
import Rproduct from '../routes/product.js';
import RUser from '../routes/users.js';
import { User } from './user.js';
import { Products } from './products.js';
import cors from 'cors';
class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || "3017";
        this.listen();
        this.midlewares();
        this.router();
        this.DBconet();
    }
    listen() {
        this.app.listen(this.port, () => {
            console.log("this execute from port: " + this.port);
        });
    }
    router() {
        this.app.use(RUser);
        this.app.use(Rproduct);
    }
    midlewares() {
        this.app.use(cors());
    }
    DBconet() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                //await sequelize.authenticate();
                yield User.sync({ force: true });
                yield Products.sync();
                console.log("The table for the user was just (re) created!");
                console.log("Conexion Exitosa");
            }
            catch (error) {
                console.log("Conexion Erronea", error);
            }
        });
    }
}
export default Server;
//# sourceMappingURL=server.js.map