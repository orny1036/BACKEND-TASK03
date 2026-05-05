import express from 'express';
import taskRoutes from './routes/taskRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import notFound from './middleware/notFoundHandler.js';


const app = express();
const port = 5000;

// Body parser middleware OR Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Test Route
app.use('/tasks', taskRoutes);

// 404 handler ( must come AFTER routes )
app.use(notFound);

// error handler ( must be last )
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on the port ${port}`);
});
