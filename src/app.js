import express from 'express';
import categoryRoutes from './routes/category.routes.js';
import { errorHandler, notFound } from './middleware/errors.js';
import productRoutes from "../src/routes/product.routes.js"

const app = express();

app.use(express.json());
app.disable('x-powered-by');

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
