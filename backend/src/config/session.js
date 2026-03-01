import MongoStore from 'connect-mongo';
import session from 'express-session';
import 'dotenv/config';
import { SESSION_EXPIRE_TIME_DAY } from './config.js';

const mongoStore = MongoStore.create({
  mongoUrl: process.env.DATABASE_URI,
  autoRemove: 'native',
  collectionName: 'session-data',
});

const userSession = session({
  secret: 'fgiuefkh',
  store: mongoStore,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 1000 * 60 * 60 * 24 * SESSION_EXPIRE_TIME_DAY,
  },
});

export default userSession;
