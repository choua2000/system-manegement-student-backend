import {AppDataSource} from "../config/db";
import { Course } from "../entities/courseEntities";
import { Grade } from "../entities/gradeEntities";
import { Student } from "../entities/studentEntities";



// MEAN: Create a new grade
export class GradeService {
    private gradeRepository = AppDataSource.getRepository(Grade) ;
    private studentRepository =  AppDataSource.getRepository(Student) ;
    private courseRepository = AppDataSource.getRepository(Course) ;
    async createGrade( gradeData: { student: number; course: number; grade: string }): Promise<Grade> {
        const student = await this.studentRepository.findOne({ where: { id: gradeData.student } });
        const course = await this.courseRepository.findOne({ where: { id: gradeData.course } });
        if (!student || !course) {
            throw new Error("Student or Course not found");
        }
        const grade = this.gradeRepository.create({ student, course, grade: gradeData.grade });
        return await this.gradeRepository.save(grade);
    }
    async getAllGrades(): Promise<Grade[]> {
        return await this.gradeRepository.find({ relations: ['student', 'course'] });
    }
       
}