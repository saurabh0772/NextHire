import { env } from './config/env.config.js';
import connectDB from './config/db.config.js';
import app from './app.js';

const startServer = async () => {
    try {
        console.log('Starting server...');
        await connectDB();

        console.log('Attempting to start server on port:', env.PORT);
        app.listen(env.PORT, () => {
            console.log(`server is running at port ${env.PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

