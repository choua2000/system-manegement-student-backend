import { Response,Request } from "express";
import { CourseService } from "../services/courseService";

const courseService = new CourseService();

export const createCourse = async (req: Request, res: Response) => {
    try {
        const {course_name, course_code,credit, teacher} = req.body;
        if (!course_name || !course_code || !credit || !teacher) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const checkCourse = await courseService.getCourseByCourseCode(course_code);
        if (checkCourse) {
            return res.status(400).json({ message: 'Course code already exists' });
        }
        const course = await courseService.createCourse({ course_name, course_code,credit, teacher });
        return res.status(201).json({ message: 'Course created successfully', course: course });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

export const getAllCourses = async (req: Request, res: Response) => {
    try {
        const courses = await courseService.getAllCourses();
        return res.status(200).json({ message: 'Courses fetched successfully', courses: courses });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};