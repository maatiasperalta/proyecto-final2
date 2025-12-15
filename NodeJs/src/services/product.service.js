import * as productModel from '../models/product.model.js';

export const findAll = async () => {
    return productModel.getAllProducts();
};

export const findById = async (id) => {
    return productModel.getProductById(id);
};

export const create = async (productData) => {
    return productModel.createProduct(productData);
};

export const deleteById = async (id) => {
    return productModel.deleteProduct(id);
};