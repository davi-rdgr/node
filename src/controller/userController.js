import * as userRepository from "../repositories/userRepository.js";

export async function createUser(req, res) {
    try {
        const { name, email } = req.body;
        const user = await userRepository.createUser(name, email);
        res.status(201).json(user);
    } catch (e) {
        res.status(500).json({ error: e.message })
    }
}

export async function getUsers(req, res) {
    try {
        const users = await userRepository.getUsers();
        res.status(200).json(users);
    } catch (e) {
        res.status(500).json({ error: e.message })
    }
}
