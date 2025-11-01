import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Student } from "./studentEntities";
import { Course } from "./courseEntities";

@Entity({ name: "enrollments" })
export class Enrollment {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Student, (student) => student.enrollments, { onDelete: "CASCADE" })
    student!: Student;

    @ManyToOne(() => Course, (course) => course.enrollments, { onDelete: "CASCADE" })
    course!: Course;

    @Column()
    semester!: string;

    @Column()
    year!: number;

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public createdAt!: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public updatedAt!: Date
}
