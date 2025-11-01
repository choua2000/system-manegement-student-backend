import {Request, Response} from "express";
import * as teacherService from "../services/teacherService";
// MEAN: Get all students
export const getAllTeachers = async (req: Request, res: Response) => {
    try {
        const teachers = await teacherService.getAllTeachers();
        if (!teachers) {
            return res.status(404).json({ message: 'No teachers found' });
        }
        return res.status(200).json({ message: 'Teachers fetched successfully', teachers: teachers });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' }); 
    }
};

// MEAN: Create a new teacher
export const createTeacher = async (req: Request, res: Response) => {
    try {
        if (!req.body.first_name || !req.body.last_name || !req.body.email || !req.body.phone || !req.body.department) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const existingTeacher = await teacherService.getTeacherByEmail(req.body.email);
        if (existingTeacher) {
            return res.status(400).json({ message: 'Teacher with this email already exists' });
        }
        const teacher = await teacherService.createTeacher(req.body);
        return res.status(201).json({ message: 'Teacher created successfully', teacher: teacher });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' }); 
    }
};

// MEAN: Get teacher by ID
export const getTeacherById = async (req: Request, res: Response) => {
  try {
    const teacher = await teacherService.getTeacherById(Number(req.params.id));
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    return res.status(200).json({ message: 'Teacher fetched successfully', teacher: teacher });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal Server Error' }); 
  }
};
// MEAN: Update teacher
export const updateTeacher = async (req: Request, res: Response) => {
  try {
    const teacher = await teacherService.updateTeacher(Number(req.params.id), req.body);
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    return res.status(200).json({ message: 'Teacher updated successfully', teacher: teacher });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal Server Error' }); 
  }
};

// MEAN: Delete teacher
export const deleteTeacher = async (req: Request, res: Response) => {
  try {
    const teacher = await teacherService.deleteTeacher(Number(req.params.id));
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    return res.status(200).json({ message: 'Teacher deleted successfully'});
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal Server Error' }); 
  }
};