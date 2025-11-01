import {Request, Response} from "express";
import { User } from "../entities/userEntities";
import { generateToken } from "../middleware/authCheck";
import {AppDataSource} from "../config/db";
import bcrypt from "bcrypt";


const userRepository = AppDataSource.getRepository(User);

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // MEAN: Check if user already exists
        const existingUser = await userRepository.findOne({ where: [{ email }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        // MEAN: Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        // MEAN: Create user
        const user = await userRepository.create({ name, email, password: hashedPassword, role });  
        await userRepository.save(user);
        return res.status(201).json({ message: 'User created successfully', user:user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

// MEAN: Login function
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
            // MEAN: Find user by email
        const user = await userRepository.findOne({ where: [{ email }] });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
            // MEAN: Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Password is incorrect' });
        }
            // MEAN: Generate token
        const token = generateToken(user);
        return res.status(200).json({ message: 'Login successful', token:token });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

export const forgotpassword = async (req: Request, res: Response) => {
    try {
        const { email,newPassword } = req.body;
        if (!email || !newPassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        // MEAN: Find user by email
        const user = await userRepository.findOne({ where: [{ email }] });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // MEAN: Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await userRepository.save(user);
        return res.status(200).json({ message: 'Password updated successfully' });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

export const updatePassword = async (req: Request, res: Response) => {
    try {
        const { email, oldPassword, newPassword } = req.body;
        if (!email || !oldPassword || !newPassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        // MEAN: Find user by email
        const user = await userRepository.findOne({ where: [{ email }] });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // MEAN: Compare old password
        const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Old password is incorrect' });
        }
        // MEAN: Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await userRepository.save(user);
        return res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}
