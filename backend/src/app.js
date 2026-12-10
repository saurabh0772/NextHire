import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { corsOptions } from './config/cors.config.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { notFoundMiddleware } from './middlewares/notFound.middleware.js';
import { apiRateLimiter } from './middlewares/rateLimit.middleware.js';
import apiRoutes from './routes/index.js';

const app = express();

// Trust proxy for secure cookies on reverse-proxy deployments (Hostless/Render/Vercel)
app.set('trust proxy', 1);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use('/api/v1', apiRateLimiter, apiRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
