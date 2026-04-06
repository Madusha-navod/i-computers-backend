import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name : String,
        age : Number,
        city : String
    }
)
// create student model for the students collection in the database
const Student = mongoose.model("student",studentSchema);

export default Student;