const express = require("express")
const cors = require("cors")
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("JObNexa backend is running")
});

const PORT = process.env.PORT|| 5000;
app.listen(PORT,()=>{
    console.log("server is running on PORT 5000")
});
