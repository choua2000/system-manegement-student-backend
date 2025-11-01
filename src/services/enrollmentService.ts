import { AppDataSource } from "../config/db";
import { Enrollment } from "../entities/enrollmentEntities";
import { Student } from "../entities/studentEntities";
import { Course } from "../entities/courseEntities";

export class EnrollmentService {
    private enrollmentRepository = AppDataSource.getRepository(Enrollment);
    private studentRepository = AppDataSource.getRepository(Student);
    private courseRepository = AppDataSource.getRepository(Course);
    // MEAN: Create a new enrollment
    async createEnrollment(enrollmentData: { student: number; course: number; semester: string; year: number }): Promise<Enrollment> {
        const student = await this.studentRepository.findOne({ where: { id: enrollmentData.student } });
        const course = await this.courseRepository.findOne({ where: { id: enrollmentData.course } });
        if (!student || !course) {
            throw new Error("Student or Course not found");
        }
        const enrollment = this.enrollmentRepository.create({ student, course, semester: enrollmentData.semester, year: enrollmentData.year });
        return await this.enrollmentRepository.save(enrollment);
    }
    // MEAN: Get all enrollments
    async getAllEnrollments(): Promise<Enrollment[]> {
        return await this.enrollmentRepository.find({ relations: ['student', 'course'] });
    }

} 