import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
{
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true
  },

  testScore: {
    type: Number,
    required: true,
    min: 0,
    max: 40
  },

  examScore: {
    type: Number,
    required: true,
    min: 0,
    max: 60
  },

  totalScore: {
    type: Number
  },

  term: {
    type: String,
    enum: ["First", "Second", "Third"],
    required: true
  },

  session: {
    type: String,
    required: true // e.g. "2024/2025"
  }
},
{ timestamps: true }
);


resultSchema.index(
  { student: 1, subject: 1, term: 1, session: 1 },
  { unique: true }
);


resultSchema.pre("save", function (next) {
  this.totalScore = this.testScore + this.examScore;
  next();
});



const Result = mongoose.model("Result", resultSchema);

export default Result;

