import { Router } from "express";
import { getProducts, registerproduct } from "../controllers/product.js";
import validateToken from "./validTokens.js";
const router = Router();
router.post("/api/product/register", registerproduct);
router.get("/api/product/getProducts", validateToken, getProducts);
export default router;
//# sourceMappingURL=product.js.map