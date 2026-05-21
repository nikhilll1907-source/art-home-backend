const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();


const app = express();

app.use(
  cors({
    origin: "http://10.48.31.80:5173",
    credentials: true,
  })
);

const connectDB=require('./db/dbConnection.js');
connectDB();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


const productRoutes = require("./routes/product.routes.js");
const adminRoutes=require("./routes/admin.routes.js");


app.use("/api/products", productRoutes);
app.use("/api/admin",adminRoutes);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`app is working on http://localhost:${PORT}`);
})