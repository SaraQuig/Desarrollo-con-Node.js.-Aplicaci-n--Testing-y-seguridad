Métodos HTTP:

  GET: Recuperar datos
  
  HEAD
  
  POST: Enviar datos y se cambia el estado o se agrega algo
  
  PUT: Actualiza datos
  
  DELETE: Elimina datos
  
  CONECT: Tunel hacia el servidor
  
  TRACE: Prueba de bucle
  
  PATCH: Aplicar modificaciones parciales

Codigos de estado:

  100-900: Respuestas informativas (Ahora todo estat bien, el cliente puede ignorar el mensaje y continuar con la solicitud)
  
  200-299: Respuestas satisfactorias
  
  300-399: Redirecciones
  
  400-499: Errores de Clientes
  
  500-599: Errores de los servidores:
   
    500: Internal server error (El servidor a encontrado una situación que no sabe como manejarla)
    
    501: Not impleted (El método solicitado no está soportado por el servidor y no puede ser manejado)
    
    502: Bad Gateway (El servidor obtuvo una respuesta invalida)
    
    503: Service Unavailable (El servidor no esta listo para manejar la situación - El servidor esta caido por mantenimiento o está sobrecargado, se debe manejar
                              con mensajes usuario-amigable explicando el problema)
    
    504: Gateway TimeOut (El servidor no obtiene ka respuesta a tiempo)

Preparación del entorno de ejecución de Node.js:
  
  npm init -y
  
  git init
  
  ir a la pagina gitignore.io (Elegir el entorno de ejecución, el SO), copiar y pegar el resultado en el archivo .gitignore del proyecto
  
  Instalar la extensión "Editor Config"
  
  Crear el archivo .editorconfig
  
  Crear .eslintrc.json
  
  Crear index.js

Instalación de depencias de desarrollo:
  
  npm i eslint eslint-config-prettier eslint-plugin-prettier prettier nodemon -D

Arrancar el proyecto:
  
  npm run dev
  
  Para que corra el proyecto debemos modificar el "scripts" en package.json

Instalación de express:
  
  npm i express
  
  Modificar index.js

Libreria que trae informacion falsa para pruebas: npm i faker@5.5.3 -S

TESTING:
  
  Mocha da el entorno para implementar test, permite hacer testing tanto sync como async
  Chai Assertion Library es la libreria que permite desarrollar las pruebas en si mismas
  
  Instalación de mocha: npm i -D mocha
  
      (D: entorno de desarrollo)
  
  Instalación de chai:
   
    Si ya se instalo una version erronea, desinstalar:
      
      npm uninstall chai chai-http --save-dev
      
      npm cache clean --force
      
      rm -r node_modules
      
      del package-lock.json
    
    Reinstalar con la version correcta:
      
      npm install --save-dev chai@4.3.10 chai-http@4.4.0 mocha@10.2.0
    
    Verificar que se instalo correctamente:
    
      npm list chai chai-http mocha
    
    En package.json deberia aparecer asi en devDependecias:
    
      "chai": "^4.3.10",
      
      "chai-http": "^4.4.0",
      
      "mocha": "^10.2.0",
  
  Para ejecutar el test debemos agregar en scripts la siguiente linea:
      
      "test": "mocha"
    
    Luego en el terminal ejecutamos: npm run test


ORM:
  
  npm i dotenv
  
  Los siguientes comandos los saque de este pagina: https://sequelize.org/docs/v6/getting-started/
    
    npm install --save sequelize
    
    npm install --save pg pg-hstore

Cambiando a otro motor de base de datos (MYSQL):
  
  En el .yml poner los nuevos contenedores, que son mysql y phpmyadmin.
  
  Levantar todos los contenedores en docker: docker-compose starte
  
  Si no se levanta alguno, usar el siguiente comando que es para levantar uno en especifico:
    
    Luego hay que levantar con los siguientes comandos (si nunca se a usado ese motor de base de datos):
      
      docker-compose up -d mysql
      
      docker-compose up -d phpmyadmin
  
  Ademas en el archivo donde se este nombrando que bd se usa cambiar por la que se vaya a usar.
  en mi caso se menciona en sequelize

Migraciones:
  
  npm i sequelize-cli -D
  
  Crear un archivo .sequelizerc: Este archivo se usa en sistemas unix como preejuctador de un archivo, carga esos comandos antes de proceder con la rutina normal de la ejecucion
  crear las respectivas carpetas de las rutas que hemos puesto
  
  En package.json se añade una linea en la sección de scripts: "migrations:generate":"sequelize-cli migration:generate --name"
  Ejecutamos eso asi: npm run migrations:generate create-user
  Comando para generar migraciones:
     npm run migrations:generate add-role
  Para correr la migración:
    npm run migrations:run 
