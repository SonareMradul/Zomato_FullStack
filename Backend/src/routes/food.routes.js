import express from 'express';
import foodController from '../controllers/food.controller.js'
import authMiddleware from '../middlewares/auth.middleware.js'
const router = express.Router();
import multer from 'multer';
const upload = multer({
    storage: multer.memoryStorage(),
})
// POST /api/food/ {protected}
router.post('/', authMiddleware.authFoodPartnerMiddlware ,upload.single("video"), foodController.createFood)
// single() ke andar whi naam rhna chahiye jo frontend ke variable ka naam hai
// GET /api/food/ [protected]
// this api will bring new food videos

export default router;