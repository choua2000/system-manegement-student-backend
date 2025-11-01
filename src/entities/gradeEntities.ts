import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Student } from "./studentEntities";
import { Course } from "./courseEntities";

@Entity({ name: "grades" })
export class Grade {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Student, (student) => student.grades, { onDelete: "CASCADE" })
    student!: Student;

    @ManyToOne(() => Course, (course) => course.grades, { onDelete: "CASCADE" })
    course!: Course;

    @Column()
    grade!: string; // A, B, C, D, F

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public createdAt!: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public updatedAt!: Date
}
