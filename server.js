require('dotenv').config()
const app= require('./src/app.js');
const dbConnect=require('./src/config/db.js')







dbConnect();



app.listen(3000,()=>{
  console.log("server is running on port 3000");
})