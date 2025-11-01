import { Response, Request } from "express";
import { AttendanceService } from "../services/attendanceService";
const attendanceService = new AttendanceService();

export const recordAttendance = async (req: Request, res: Response) => {

    try {
        const { student, course, date, status } = req.body;
        const attendance = await attendanceService.markAttendance({ student, course, date, status });
        res.status(201).json({ message: "Attendance marked successfully", attendance });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const getAllAttendanceRecords = async (req: Request, res: Response) => {
    try {
        const attendanceRecords = await attendanceService.getAllAttendanceRecords();
        res.status(200).json({ message: "Attendance records fetched successfully", attendanceRecords });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};