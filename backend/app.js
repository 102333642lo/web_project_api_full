const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const { errors } = require('celebrate');
const expressWinston = require('express-winston');
const winston = require('winston');

const app = express();
const PORT = process.env.PORT || 3000;

const usersRouter = require('./routes/users');
const cardsRouter = require('./routes/cards');
const { createUser, login } = require('./controllers/users');

const { validateSignup, validateSignin, validateAuthorization } = require('./middlewares/validation');

const auth = require('./middlewares/auth');

app.use(cors());
app.options(/.*/, cors());
app.use(express.json());

app.use(expressWinston.logger({
  transports: [
    new winston.transports.File({
      filename: 'request.log',
    }),
  ],
  format: winston.format.json(),
  requestWhitelist: ['url', 'method'],
  responseWhitelist: ['statusCode'],
}));

app.post('/signup', validateSignup, createUser);
app.post('/signin', validateSignin, login);

app.use(validateAuthorization);
app.use(auth);

app.use('/users', usersRouter);
app.use('/cards', cardsRouter);

app.use(errors());

app.use(expressWinston.errorLogger({
  transports: [
    new winston.transports.File({
      filename: 'error.log',
    }),
  ],
  format: winston.format.json(),
}));

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    message: statusCode === 500
      ? 'An error has occurred on the server'
      : err.message,
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: 'Requested resource not found',
  });
});

const startServer = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/aroundb');
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
  }
};

startServer();
