
const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info:{
    title:'Backend-ledger',
    description:'Backend-ledger api docs'
  },
  host:'localhost:3000',
  schemes:['http'],
    securityDefinitions: {
        BearerAuth: {
            type: 'apiKey',
            name: 'Authorization',
            in: 'header',
            description: 'Enter: Bearer <JWT_TOKEN>'
        }
    }
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./server.js','./src/app.js','./src/router/auth.router.js','./src/router/account.router.js','./src/router/transaction.router.js'];

swaggerAutogen(outputFile,endpointsFiles,doc);
