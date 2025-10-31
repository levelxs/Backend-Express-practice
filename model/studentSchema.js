const mongoose = require('mongoose')
const studentSchema = new mongoose.Schema({

    studentID: Number,
    studentName: String,
    email: {
        type: String,
        require: true,
        unique: true
    },
    course: String,
})
module.exports=mongoose.model('students',studentSchema)