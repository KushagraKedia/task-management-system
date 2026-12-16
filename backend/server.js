require("dotenv").config();

const express = require("express");
const prisma = require("./config/db");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await prisma.$connect();

        console.log("PostgreSQL connected successfully through Prisma!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

startServer();