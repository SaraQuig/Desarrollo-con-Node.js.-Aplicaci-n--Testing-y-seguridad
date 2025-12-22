//Aqui se maneja toda la logica de usuarios
const getAllUsers = async (req, res) => {
  try {
    const { limit, offset } = req.query; //query: son los parametros que van despues de ?
    if (limit && offset) {
      res.json({
        limit,
        offset,
      });
    } else {
      res.send('No hay parametros');
    }
  } catch (error) {
    console.log(error);
  }
};


module.exports = {
  getAllUsers,
};
