/* eslint-disable consistent-return */
import jwt from 'jsonwebtoken';

/**
 * @type {import('express').RequestHandler}
 */
const verifyAccess = (req, res, next) => {
  const secret = process.env.JWT_SECRET || 'JWT_SECRET';
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    [, token] = req.headers.authorization.split(' ');
  }
  if (!token) return res.status(401).set('X-Token-Expired', 'true').end();
  let decoded;
  try {
    decoded = jwt.verify(token, secret);
  } catch (err) {
    return res.status(401).set('X-Token-Expired', 'true').end();
  }
  req.user = {
    id: decoded.id,
    name: decoded.name,
    email: decoded.email,
  };
  next();
};

export { verifyAccess };
