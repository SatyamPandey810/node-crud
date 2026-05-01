// src/config/prisma.config.js
import pkg from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";
dotenv.config();


const { PrismaClient } = pkg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
    adapter,
    log: ['error'],                    // Keep it simple for now
});

process.on('beforeExit', async () => {
    await prisma.$disconnect();
    await pool.end();
});

export default prisma;