import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Teacher } from "./teacherEntities";
import { Enrollment } from "./enrollmentEntities";
import { Attendance } from "./attandenceEntities";
import { Grade } from "./gradeEntities";

@Entity({ name: "courses" })
export class Course {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    course_name!: string;

    @Column({ unique: true })
    course_code!: string;

    @Column()
    credit!: number;

    @ManyToOne(() => Teacher, (teacher) => teacher.courses, { onDelete: "SET NULL" })
    teacher!: Teacher;

    @OneToMany(() => Enrollment, (enrollment) => enrollment.course)
    enrollments!: Enrollment[];

    @OneToMany(() => Attendance, (attendance) => attendance.course)
    attendanceRecords!: Attendance[];

    @OneToMany(() => Grade, (grade) => grade.course)
    grades!: Grade[];

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public createdAt!: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public updatedAt!: Date
}
