require("dotenv").config();
const express = require("express");

const PORT = process.env.PORT || 3006;

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));

const router = require("./src/Routes/index");
const errorHandler = require("./src/middleware/ErrorHandler");
app.use("/",router);

require("./src/Model/index")

app.use(errorHandler);


app.get("/",(req,res) => {
    res.send("user module is run");
});

app.listen(PORT , () => {
    console.log(`server is running on the port ${PORT}`)
});