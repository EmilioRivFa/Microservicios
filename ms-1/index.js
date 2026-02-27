const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const rutasUsuario = require("./routes/auth.route.js");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/users",rutasUsuario);



app.get("/",(req,res)=>res.json({message:"Hola mundo"}));


mongoose.connect("mongodb://root:1234@localhost:27017")
.then(()=>{
    app.listen(3000,()=>console.log("servidor1 corriendo"))
}).catch((err)=>{
    console.log("El servidor no se pudo iniciar "+ err);
});
