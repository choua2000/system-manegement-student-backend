import { Response,Request } from "express";
import {GradeService} from "../services/gradeService";

const gradeService = new GradeService();


export const createGrade = async (req: Request, res: Response) => {
    try {
        const { student, course, grade } = req.body;
        const newGrade = await gradeService.createGrade({ student, course, grade });
        return res.status(201).json({ message: 'Grade created successfully', grade: newGrade });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

export const getAllGrades = async (req: Request, res: Response) => {
    try {
        const grades = await gradeService.getAllGrades();
        return res.status(200).json({ message: 'Grades fetched successfully', grades: grades });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};