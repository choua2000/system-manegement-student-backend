import {AppDataSource} from "../config/db";
import { Teacher } from "../entities/teacherEntities";
const teacherRepository = AppDataSource.getRepository(Teacher);


// MEAN: Create a new teacher
export const createTeacher = async (teacherData: Partial<Teacher>): Promise<Teacher> => {
    const teacher = teacherRepository.create(teacherData);
    return await teacherRepository.save(teacher);
}

// MEAN: Get all teachers
export const getAllTeachers = async () => {
  return await teacherRepository.find();
};

// MEAN: Get teacher by ID
export const getTeacherById = async (id: number) => {
  return await teacherRepository.findOne({ where: { id } });
};
// MEAN: Update teacher
export const updateTeacher = async (id: number, data: Partial<Teacher>) => {
  await teacherRepository.update(id, data);
  return await getTeacherById(id);
};
// MEAN: Delete teacher
export const deleteTeacher = async (id: number) => {
  return await teacherRepository.delete(id);
};

// MEAN Get teacher by email
export const getTeacherByEmail = async (email: string) => {
    return await teacherRepository.findOne({ where: { email } });
};

