import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import contentRouter from './routes/content.js';
import chatRouter from './routes/chat.js';
import userRouter from './routes/user.js';
import adminRouter from './routes/admin.js';
import { errorHandler } from './middleware/error.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// General rate limit
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

// Routes
app.use('/content', contentRouter);
app.use('/chat', chatRouter);
app.use('/user', userRouter);
app.use('/admin', adminRouter);

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Uplift API running on http://localhost:${PORT}`);
});
