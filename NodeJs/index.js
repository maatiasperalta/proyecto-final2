import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';
import productRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import { notFoundMiddleware } from './src/middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use('/', authRoutes);
app.use('/api', productRoutes); 
app.use(notFoundMiddleware);

app.listen(PORT, () => {
  console.log(`🚀 Servidor Express iniciado en el puerto ${PORT}`);
  console.log(`URL Base: http://localhost:${PORT}`);
});