//todo esto sirve para manejar los errores de la aplicacion
// y enviar una respuesta adecuada al cliente

function errorLogs(err, req, res, next) {
  console.log('errorlogs');
  console.log(err);
  next(err)
}

function handlerError(err, req, res, next) {
  console.log(handlerError);
  res.status(501).json({
    message: err.message,
    stack: err.stack,
  })
}

module.exports = {
  errorLogs,
  handlerError
}
