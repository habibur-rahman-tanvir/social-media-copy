import express from 'express';
import authRoute from './routes/auth.route.js';
import profileRoute from './routes/profile.route.js';
import profilePostRoute from './routes/profile.post.route.js';
import commentRoute from './routes/comment.route.js';
import reactionRoute from './routes/reaction.route.js';
import { swaggerUi, swaggerDocEn, swaggerDocBn } from './doc/swagger.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import { corsMiddleware } from './middleware/cors.middleware.js';
import { verifyAccess } from './middleware/verifyAccess.middleware.js';

const app = express();
app.set('trust proxy', 1);

app.use(corsMiddleware);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api-docs-bn', swaggerUi.serve, swaggerUi.setup(swaggerDocBn));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocEn));

app.use('/api/auth', authRoute);
app.use('/api/profile/post', verifyAccess, profilePostRoute);
app.use('/api/profile', verifyAccess, profileRoute);

app.use('/api/comment', verifyAccess, commentRoute);
app.use('/api/reaction', verifyAccess, reactionRoute);

app.get('/', async (req, res) => {
  res.send('Hello World');
});

app.use(errorMiddleware);

export default app;
