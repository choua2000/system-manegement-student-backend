import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
import { Request, Response, NextFunction } from 'express';

const JWT_SECRET = process.env.JWT_SECRET
// MEAN: Middleware to check authentication
export const authCheck = (req: any, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET as string);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
};
// MEAN: Middleware to check roles
export const roleCheck = (roles: string[]) => {
    return (req: any, res: Response, next: NextFunction) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        next();
    };
};
// MEAN: Function to generate JWT token
export const generateToken = (user: { id: number; role: string; email: string;password: string }) => {
    return jwt.sign({ id: user.id, role: user.role, email: user.email, password: user.password }, JWT_SECRET as string, { expiresIn: '1d' });
}