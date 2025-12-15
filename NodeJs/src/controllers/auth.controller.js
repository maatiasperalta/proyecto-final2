import * as authService from '../services/auth.service.js';
import { handleError } from '../middlewares/error.middleware.js'; 

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Faltan credenciales (username y password).' 
            });
        }

        const token = authService.login(username, password);

        if (!token) {
            return res.status(401).json({ 
                success: false, 
                message: 'Credenciales inválidas.' 
            });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Autenticación exitosa', 
            token: token 
        });
    } catch (error) {
        handleError(res, error);
    }
};