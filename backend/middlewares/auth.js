const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token || !token.startsWith('Bearer ')) {
    const error = new Error('Authorization required');
    error.statusCode = 403;
    return next(error);
  }

  const tokenValue = token.replace('Bearer ', '');

  let payload;

  try {
    payload = jwt.verify(tokenValue, process.env.JWT_SECRET || 'dev-secret');
  } catch (err) {
    const error = new Error('Invalid token');
    error.statusCode = 403;
    return next(error);
  }

  req.user = payload;

  return next();
};

module.exports = auth;
