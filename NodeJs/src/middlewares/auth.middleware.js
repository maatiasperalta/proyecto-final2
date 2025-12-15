import jwt from 'jsonwebtoken';
import 'dotenv/config';

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ 
            success: false, 
            message: 'Acceso denegado. No se proporcionó un token.' 
        });
    }
    const token = authHeader.split(' ')[1]; 
        if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: 'Acceso denegado. Formato de token inválido.' 
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
         req.user = decoded; 
        next(); 
    } catch (err) {
        return res.status(403).json({ 
            success: false, 
            message: 'Token inválido o expirado.' 
        });
    }
};