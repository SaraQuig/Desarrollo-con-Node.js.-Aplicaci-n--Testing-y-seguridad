const boom = require('@hapi/boom'); //libreria para manejar errores de una manera mas elegante

//funcion para que todo funcione dinamico
function validatorHendler (schema, property) {
  return (req, res, next) => {
    const data = req[property]; //todo va a ser dinamico
    const { error } = schema.validate(data);
    if (error) {
      next(boom.badRequest(error));
    } else {
      next();
    }
  }
}

module.exports = validatorHendler;
