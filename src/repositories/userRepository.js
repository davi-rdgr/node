import { PrismaClient } from "../../generated/prisma/client.js";

const prisma = new PrismaClient();

export async function createUser(name, email) {
    return prisma.USUARIO.create({
        data: { name, email }
    })
}

export async function getUsers() {
    return prisma.USUARIO.findMany();
}