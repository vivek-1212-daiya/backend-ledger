require('dotenv').config()
const app= require('./src/app.js');
const dbConnect=require('./src/config/db.js')
const swaggerUi = require('swagger-ui-express');

let swaggerDocument = {};
try{
  swaggerDocument = require('./swagger-output.json')
}catch(err){
  console.error('error loading swagger doc : ',err)
}


app.use('/api-docs',swaggerUi.serve, swaggerUi.setup(swaggerDocument));





dbConnect();



app.listen(3000,()=>{
  console.log("server is running on port 3000");
})