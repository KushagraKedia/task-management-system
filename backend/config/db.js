const { PrismaClient } = require("@prisma/client"); //This imports the Prisma Client class,which provides methods
const { PrismaPg } = require("@prisma/adapter-pg"); //PrismaPg connects Prisma to the PostgreSQL driver.

//This tells Prisma which PostgreSQL database to connect to
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

//This creates our Prisma Client instance.
const prisma = new PrismaClient({
    adapter
});

module.exports = prisma;