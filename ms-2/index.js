const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const contactRoutes = require("./routes/contacts.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contacts",contactRoutes);


mongoose.connect("mongodb://root:1234@localhost:27017")
.then(
    ()=> app.listen(3001,()=>console.log("servidor 2 corriendo"))
).catch(
    err=> console.error(err)
);