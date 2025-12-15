import * as productService from '../services/product.service.js'; 
import { handleError } from '../middlewares/error.middleware.js';

export const getProducts = async (req, res) => {
    try {
        const products = await productService.findAll(); 
        res.status(200).json(products);
    } catch (error) {
        handleError(res, error); 
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productService.findById(id);

        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        res.status(200).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

export const createProduct = async (req, res) => {
    try {
        const createdProduct = await productService.create(req.body);
        res.status(201).json({ 
            message: 'Producto creado exitosamente', 
            product: createdProduct 
        });
    } catch (error) {
        handleError(res, error);
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await productService.deleteById(id);

        if (!deleted) {
            return res.status(404).json({ message: 'Producto no encontrado para eliminar' });
        }
        res.status(200).json({ message: 'Producto eliminado exitosamente' });
    } catch (error) {
        handleError(res, error);
    }
};