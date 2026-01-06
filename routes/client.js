const express = require('express');
const servicesClient = require('../services/servicesClient');
const router = express.Router();
//agregando midwlare
const {createClientSchema, updateClientSchema, getClientSchema,} = require('../schema/schemaClient');
const validatorHandler = require('../middleware/validator.handler');

router.get('/', async (req, res, next) => {
  try {
    const getClients = await servicesClient.getAllClients(req, res);
    return res.send({ getClients });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', validatorHandler(getClientSchema, 'params'),
  async (req, res, next) => {
  try {
    const { id } = req.params;
    const oneClient = await servicesClient.findOne(id);
    res.json(oneClient);
  } catch (error) {
    next(error);
  }
});

router.post('/', validatorHandler(createClientSchema, 'body'),
  async (req,  res, next) => {
  try {
    const body = req.body
    const newClient = await servicesClient.createClient(body);
    return newClient
  } catch (error) {
    next(error);
  }
})


router.patch('/:id', validatorHandler(updateClientSchema, 'body'),
  async (req,  res, next) => {
  try {
    const { id } = req.params;
    const body = req.body
    const updatedClient = await servicesClient.updateClient(id, body);
    return res.json(updatedClient);
  } catch (error) {
    next(error);
  }
})

router.delete('/:id',  async (req,  res, next) => {
  try {
    const { id } = req.params;
    const deletedClient = await servicesClient.deleteClient(id);
    return res.json(deletedClient);
  } catch (error) {
    next(error);
  }
})

module.exports = router;
