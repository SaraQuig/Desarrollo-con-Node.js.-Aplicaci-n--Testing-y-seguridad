const chai = require('chai')
const chaiHttp = require('chai-http')
const expect = require('chai').expect //lo usamos para evaluar las respuestas

chai.use(chaiHttp)

const url = 'http://localhost:3000' //puerto con el que corre el servidor

//testeando el endpoint de crear products
describe('Inserte el nombre y el precio', () => {
  it('Esperamos un name y un price', (done) => {
    chai.request(url) //hacemos la peticion a la url
    .post('/api/v1/products') //hacemos un post a products
    .send({name: 'Monitor', price: 20}) //enviamos los datos
    .end((err, res) => {
      console.log(res.body); //mostramos la respuesta en consola
      expect(res).to.have.status(200) //esperamos un status 200 de exito
      done() //indicamos que la prueba ha terminado
    })
  })
})

//esta sirve para testear el index.js

// const app = require('../index').app
// describe('Suite de pruebas E2E', () => {
//   it('Esperamos un hola mundo', (done) => {
//     chai.request(app)
//       .get('/')
//       .end((err, res) => {
//         console.log('A');
//         chai.expect(res.text).to.equal('Hola mundo')
//         done()
//       })
//     console.log('B');
//   })
// })
