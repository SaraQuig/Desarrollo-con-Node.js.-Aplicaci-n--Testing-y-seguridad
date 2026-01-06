const express = require('express');
const servicesUsers = require('../services/servicesUsers');
const router = express.Router();
//agregando midwlare
const {createUserSchema, updateUserSchema, getUserSchema,} = require('../schema/schemaUsers')
const validatorHandler = require('../middleware/validator.handler');

router.get('/', async (req, res, next) => {
  try {
    const getUsers = await servicesUsers.getAllUsers(req, res);
    return res.send({ getUsers });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', validatorHandler(getUserSchema, 'params'),
  async (req, res, next) => {
  try {
    const { id } = req.params;
    const oneUser = await servicesUsers.findOne(id);
    res.json(oneUser);
  } catch (error) {
    next(error);
  }
});

router.post('/', validatorHandler(createUserSchema, 'body'),
  async (req,  res, next) => {
  try {
    const body = req.body
    const newUser = await servicesUsers.createUser(body);
    return newUser
  } catch (error) {
    next(error);
  }
})


router.patch('/:id', validatorHandler(updateUserSchema, 'body'),
  async (req,  res, next) => {
  try {
    const { id } = req.params;
    const body = req.body
    const updatedUser = await servicesUsers.updateUser(id, body);
    return res.json(updatedUser);
  } catch (error) {
    next(error);
  }
})

router.delete('/:id',  async (req,  res, next) => {
  try {
    const { id } = req.params;
    const deletedUser = await servicesUsers.deleteUser(id);
    return res.json(deletedUser);
  } catch (error) {
    next(error);
  }
})

module.exports = router;
