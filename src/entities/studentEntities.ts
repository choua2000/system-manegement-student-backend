import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Enrollment } from "./enrollmentEntities";
import { Attendance } from "./attandenceEntities";
import { Grade } from "./gradeEntities";

@Entity({ name: "students" })
export class Student {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    first_name!: string;

    @Column()
    last_name!: string;

    @Column({ type: "date", nullable: true })
    dob?: Date;

    @Column({ nullable: true })
    gender?: string;

    @Column({ unique: true, nullable: true })
    email?: string;

    @Column({ nullable: true })
    phone?: string;

    @Column({ type: "text", nullable: true })
    address?: string;

    @Column({ nullable: true })
    class_id?: number;

    // Relationships
    @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
    enrollments!: Enrollment[];

    @OneToMany(() => Attendance, (attendance) => attendance.student)
    attendanceRecords!: Attendance[];

    @OneToMany(() => Grade, (grade) => grade.student)
    grades!: Grade[];

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public createdAt!: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    public updatedAt!: Date
}
