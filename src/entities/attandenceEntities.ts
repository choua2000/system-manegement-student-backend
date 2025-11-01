import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Student } from "./studentEntities";
import { Course } from "./courseEntities";


@Entity({ name: "attendance" })
export class Attendance {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Student, (student) => student.attendanceRecords, { onDelete: "CASCADE" })
    student!: Student;

    @ManyToOne(() => Course, (course) => course.attendanceRecords, { onDelete: "CASCADE" })
    course!: Course;

    @Column({ type: "date" })
    date!: Date;

    @Column()
    status!: string; // Present, Absent, Late

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public createdAt!: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public updatedAt!: Date
}
