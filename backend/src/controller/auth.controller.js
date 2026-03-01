import jwt from 'jsonwebtoken';
import { User } from '../model/user.model.js';
import { AppError } from '../error/App.error.js';
import { JWT_EXPIRE_TIME_MINUTES } from '../config/config.js';

/**
 * @type {import('express').RequestHandler}
 */
const createUser = async (req, res) => {
  const { name, email, password } = req.body || {};
  const user = await User.create({ name, email, password });
  res.status(201).json({
    id: user._id,
    message: 'User created successfully',
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const loginUser = async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email });

  if (!user || !(await user.verifyPassword(password))) {
    throw new AppError('Inavlid email or password', 401);
  }

  req.session.user = {
    id: user._id,
    name: user.name,
    email: user.email,
  };

  res.json({
    status: 'success',
    message: 'Login successful',
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const logoutUser = async (req, res) => {
  req.session.destroy((err) => {
    if (err) throw new AppError('Something went wrong');
    res.clearCookie('connect.sid');
    return res.json({
      status: 'success',
      message: 'Logout successfull',
    });
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const refreshAccessToken = async (req, res) => {
  if (!req.session.user) throw new AppError('User not signed in', 401);

  const secret = process.env.JWT_SECRET || 'JWT_SECRET';
  const token = jwt.sign(
    {
      id: req.session.user?.id,
      name: req.session.user?.name,
      email: req.session.user?.email,
    },
    secret,
    {
      noTimestamp: true,
      expiresIn: 60 * JWT_EXPIRE_TIME_MINUTES,
    },
  );

  res.setHeader('X-Access-Token', token);

  res.status(200).json({
    status: 'success',
    accessToken: token,
  });
};

export { createUser, loginUser, logoutUser, refreshAccessToken };
