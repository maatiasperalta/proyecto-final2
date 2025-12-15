import jwt from 'jsonwebtoken';
import 'dotenv/config'; 

const FAKE_USER = {
    username: 'admin',
    password: 'password123'
};

export const login = (username, password) => {
    if (username !== FAKE_USER.username || password !== FAKE_USER.password) {
        return null;
    }

    const payload = {
        id: 1, 
        username: username,
        role: 'admin' 
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '1h' 
    });

    return token;
};