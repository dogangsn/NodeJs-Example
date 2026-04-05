import express from "express";
import {config} from "dotenv";

import movieRoutes from "./routes/moiveRoutes.js";

config();

const app = express(); 

app.use("/movies", movieRoutes);

const PORT = 5001;
const server = app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`)
}); 
