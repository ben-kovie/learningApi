// services/studentService.js
import Student from "../models/studentModel.js";

class StudentService {
    
    // Admin: Create a new student
    static async createStudent(data) {
        return await Student.create(data);
    }

    // Admin: Get ALL students
    static async getAllStudents() {
        return await Student.find();
    }

    // Admin: Get one student by ID
    static async getStudentById(id) {
        return await Student.findById(id);
    }

    // Admin: Update student info
    static async updateStudent(id, data) {
        return await Student.findByIdAndUpdate(id, data, { new: true });
    }

    // Admin: Delete student
    static async deleteStudent(id) {
        return await Student.findByIdAndDelete(id);
    }

    // Parent: Get student by parent phone number
    static async getStudentByParentPhone(phone) {
        return await Student.findOne({ parentPhone: phone });
    }
}

export default StudentService;
