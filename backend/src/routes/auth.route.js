import express from 'express';
import {
  createUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
} from '../controller/auth.controller.js';
import userSession from '../config/session.js';

const router = express.Router();

router.use(userSession);

router.post('/signup', createUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.post('/refresh', refreshAccessToken);

export default router;
