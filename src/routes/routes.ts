import { Router } from "express";
import { register, login, forgotpassword,updatePassword } from "../controllers/auth";
import { authCheck } from "../middleware/authCheck";
import { createTeacher, getAllTeachers,getTeacherById,updateTeacher,deleteTeacher  } from "../controllers/teacherController";
import { createCourse, getAllCourses } from "../controllers/courseController";
import { createGrade, getAllGrades } from "../controllers/gradeController";
import { createEnrollment, getAllEnrollments} from "../controllers/enrollmentController";
import { recordAttendance, getAllAttendanceRecords } from "../controllers/attendanceController";
const router = Router();


// MEAN: Authentication routes
router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotpassword);
router.put("/update-password", updatePassword);


// MEAN: Student routes
// router.post("/create-students", createStudentsController);
// router.get("/get-students", getStudentsController);
// router.get("/get-student/:id", getStudentByIdController);
// router.put("/update-students/:id", updateStudentController);
// router.delete("/delete-students/:id", deleteStudentController);


// MEAN: Teacher routes
router.post("/create-teachers", createTeacher);
router.get("/get-teachers", getAllTeachers);
router.get("/get-teacher/:id", getTeacherById);
router.put("/update-teachers/:id", updateTeacher);
router.delete("/delete-teachers/:id", deleteTeacher);

// MEAN: Course routes
router.post("/create-courses",authCheck, createCourse);
router.get("/get-courses", getAllCourses);

// MEAN: Grade routes
router.post("/create-grades", createGrade);
router.get("/get-grades", getAllGrades);

// MEAN: Enrollment routes
router.post("/create-enrollments", createEnrollment);
router.get("/get-enrollments", getAllEnrollments);

// MEAN: Attendance routes
router.post("/record-attendance", recordAttendance);
router.get("/get-attendance-records", getAllAttendanceRecords);
export default router;