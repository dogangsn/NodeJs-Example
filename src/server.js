import express from "express";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";

import movieRoutes from "./routes/moiveRoutes.js";
import authRoutes from "./routes/authRoutes.js";

config();
connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`)
});

process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection:", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});


process.on("uncaughtExeption", async (err) => {
    console.error("Unhandled Exeption:", err);
    await disconnectDB();
    process.emit(1);
});

process.on("SIGTERM", async () => {
    console.error("SIGTERM received, shutting down gracefuly:");
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    });
});

