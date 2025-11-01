import { Response,Request } from "express";
import { EnrollmentService} from "../services/enrollmentService";
const enrollmentService = new EnrollmentService();

export const createEnrollment = async (req: Request, res: Response) => {
    try {
        const { student, course, semester, year } = req.body;
        if (!student || !course || !semester || !year) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const newEnrollment = await enrollmentService.createEnrollment({ student, course, semester, year });
        return res.status(201).json({ message: 'Enrollment created successfully', enrollment: newEnrollment });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};
export const getAllEnrollments = async (req: Request, res: Response) => {
    try {
        const enrollments = await enrollmentService.getAllEnrollments();
        return res.status(200).json({ message: 'Enrollments fetched successfully', enrollments: enrollments });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};
