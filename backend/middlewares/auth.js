const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token || !token.startsWith('Bearer ')) {
    return res.status(403).send({
      message: 'Authorization required',
    });
  }

  const tokenValue = token.replace('Bearer ', '');

  let payload;

  try {
    payload = jwt.verify(tokenValue, process.env.JWT_SECRET || 'dev-secret');
  } catch (err) {
    return res.status(403).send({
      message: 'Invalid token',
    });
  }

  req.user = payload;

  return next();
};

module.exports = auth;
