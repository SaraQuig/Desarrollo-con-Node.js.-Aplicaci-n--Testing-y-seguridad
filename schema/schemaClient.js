const Joi = require('joi');

const id = Joi.number().integer();
const name = Joi.string().min(3).max(30);
const last_name = Joi.string();
const phone = Joi.string();
const userId = Joi.number().integer();
const email = Joi.string().email();
const password = Joi.string();


const createClientSchema = Joi.object({
  name: name.required(),
  last_name: last_name.required(),
  phone: phone.required(),
  // userId: userId.required(),
  user: Joi.object({
    email: email.required(),
    password: password.required()
  })
});

const updateClientSchema = Joi.object({
  name,
  last_name,
  phone,
  userId
});

const getClientSchema = Joi.object({
  id: id.required(),
});

module.exports = {
  createClientSchema,
  updateClientSchema,
  getClientSchema,
};
