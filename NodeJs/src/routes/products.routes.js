import { Router } from 'express';
import { verifyToken } from '../middlewares/auth.middleware.js';
import { getProducts, getProductById, createProduct, deleteProduct } from '../controllers/product.controller.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', verifyToken, createProduct);
router.delete('/:id', verifyToken, deleteProduct);

export default router;