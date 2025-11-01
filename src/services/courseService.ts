import { AppDataSource } from "../config/db";
import { Course } from "../entities/courseEntities";
import { Teacher } from "../entities/teacherEntities";

const courseRepository = AppDataSource.getRepository(Course);

// MEAN: Create a new course
export class CourseService {
    private courseRepository = AppDataSource.getRepository(Course);
    private teacherRepository = AppDataSource.getRepository(Teacher);

    async createCourse(courseData: Partial<Course>): Promise<Course> {
        const course = this.courseRepository.create(courseData);
        return await this.courseRepository.save(course);
    }

    async getCourseByCourseCode(courseCode: string): Promise<Course | null> {
        return await this.courseRepository.findOne({ where: { course_code: courseCode } });
    }

    async getCourseById(id: number): Promise<Course | null> {
        return await this.courseRepository.findOne({ where: { id } });
    }

    async getAllCourses(): Promise<Course[]> {
        return await this.courseRepository.find({ relations: ['teacher'] });
    }

}