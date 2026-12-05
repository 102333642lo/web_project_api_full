const {
  celebrate,
  Joi,
  Segments,
} = require('celebrate');
const validator = require('validator');

const validateURL = (value, helpers) => {
  if (validator.isURL(value)) {
    return value;
  }
  return helpers.error('string.uri');
};

const validateSignup = celebrate({
  [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(2).max(40),
    about: Joi.string().min(2).max(150),
    avatar: Joi.string().custom(validateURL),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
});

const validateSignin = celebrate({
  [Segments.BODY]: Joi.object().keys({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
});

const validateUserId = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    userId: Joi.string().hex().length(24).required(),
  }),
});

const validateCardId = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    cardId: Joi.string().hex().length(24).required(),
  }),
});

const validateCard = celebrate({
  [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(2).max(30).required(),
    link: Joi.string().custom(validateURL).required(),
  }),
});

const validateAvatar = celebrate({
  [Segments.BODY]: Joi.object().keys({
    avatar: Joi.string().custom(validateURL).required(),
  }),
});

const validateProfile = celebrate({
  [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(2).max(40).required(),
    about: Joi.string().min(2).max(150).required(),
  }),
});

const validateAuthorization = celebrate({
  [Segments.HEADERS]: Joi.object().keys({
    authorization: Joi.string()
      .pattern(/^Bearer .+$/)
      .required(),
  }).unknown(true),
});

module.exports = {
  validateSignup,
  validateSignin,
  validateUserId,
  validateCardId,
  validateCard,
  validateAvatar,
  validateProfile,
  validateAuthorization,
};
