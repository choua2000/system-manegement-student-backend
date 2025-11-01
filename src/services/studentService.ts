import { AppDataSource } from "../config/db"
import { Student } from "../entities/studentEntities"
import { Enrollment } from "../entities/enrollmentEntities";
import { Grade } from "../entities/gradeEntities";
import { Attendance } from "../entities/attandenceEntities";

const studentRepository = AppDataSource.getRepository(Student);
const enrollmentRepository = AppDataSource.getRepository(Enrollment);
const gradeRepository = AppDataSource.getRepository(Grade);
const attendanceRepository = AppDataSource.getRepository(Attendance);
// MEAN: Create a new student
export const createStudent = async (studentData: Partial<Student>): Promise<Student> => {
    const student = studentRepository.create(studentData);
    return await studentRepository.save(student);
}
// MEAN: Get all students
export const getAllStudents = async (): Promise<Student[]> => {
  try {
    const students = await studentRepository.find({
      relations: ["enrollments", "attendanceRecords", "grades"],
      order: { id: "ASC" },
    });
    return students;
  } catch (error) {
    console.error("Error fetching students:", error);
    throw new Error("Failed to fetch students");
  }
};
// MEAN: Get student by ID
export const getStudentById = async (id: number) => {
  return await studentRepository.findOne({ where: { id } 
  , relations: ['enrollments', 'grades', 'attendances'],
    
});
};
// MEAN: Update student
export const updateStudent = async (id: number, data: Partial<Student>) => {
  await studentRepository.update(id, data);
  return await getStudentById(id);
};
// MEAN: Delete student
export const deleteStudent = async (id: number) => {
  return await studentRepository.delete(id);
};

// MEAN Get student by email
export const getStudentByEmail = async (email: string) => {
    return await studentRepository.findOne({ where: { email } });
};
