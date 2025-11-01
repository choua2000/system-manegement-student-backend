import { AppDataSource } from "../config/db";
import { Student } from "../entities/studentEntities";
import { Course } from "../entities/courseEntities";
import { Attendance } from "../entities/attandenceEntities";

export class AttendanceService {
    private attendanceRepository = AppDataSource.getRepository(Attendance);
    private studentRepository = AppDataSource.getRepository(Student);
    private courseRepository = AppDataSource.getRepository(Course);

    async markAttendance(attendanceData: {
        student: number;
        course: number;
        date: Date;
        status: string;
    }): Promise<Attendance> {
        const student = await this.studentRepository.findOne({ where: { id: attendanceData.student } });
        const course = await this.courseRepository.findOne({ where: { id: attendanceData.course } });

        if (!student || !course) {
            throw new Error("Student or Course not found");
        }

        const attendance = this.attendanceRepository.create({
            student,
            course,
            date: attendanceData.date,
            status: attendanceData.status,
        });

        return await this.attendanceRepository.save(attendance);
    }

    async getAllAttendanceRecords(): Promise<Attendance[]> {
        return await this.attendanceRepository.find({ relations: ['student', 'course'] });
    }
}