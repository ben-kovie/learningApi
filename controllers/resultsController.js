import Result from "../models/resultsModel.js"
import asyncWrapper from "../middleWares/asyncWrapper.js"
import ApiError from "../erroHandlers/apiError.js"

export const createStudentResultCard = asyncWrapper ( async (req, res, next) =>{
    const { student,
        subject,
        testScore,
        examScore,
        totalScore,
        term,
        session
    } = req.body
    
    if(!student ||
        !subject ||
        !term ||
        !session ){
            return next ( new ApiError ( "Please fill the required filed", 400))
        }

        const existingResult = await Result.findOne({ student, subject, term, session })
        if(existingResult){
            return next ( new ApiError ( "Result already exists", 400))
        }

        const result = await Result.create({
            student,
            subject,
            testScore,
            examScore,
            totalScore,
            term,
            session
        })

        res.status(201)
        .json({
            success: true,
            result
        })

})

export const getAllStudentResults = asyncWrapper ( async(req, res, next)=>{
    const results = await Result.find()
    .populate("student", "firstName lastName")
    .populate("subject", "name")

    res.status(200)
    .json({
        success: true,
        count: results.length,
        results
    })
})

export const getStudentResult = asyncWrapper ( async (req, res, next)=>{
    const result = await Result.findById(req.params.id)
    .populate("student", "firstName lastName")
    .populate("subject", "name")

    if(!result){
        return next ( new ApiError ( "Result not found", 404))
    }
    res.status(200)
    .json({
        success:true,
        result
    })
})

export const updateStudentResult = asyncWrapper ( async ( req, res, next)=>{
    const result = await Result.findByIdAndUpdate(
        req.params.id, 
        req.body,
         { new: true, runValidators: true})

         if(!result){
            return next ( new ApiError ( "Result not found ", 404))
         }

         res.status(200)
         .json({
            success: true,
            result
         })
})

export const deleteStudentResult = asyncWrapper ( async (req, res, next)=>{
    const result = await Result.findByIdAndDelete(req.params.id)
    if(!result){
        return next ( new ApiError ( "Result not found", 404))
    }

    res.status(200)
    .json({
        success: true,
        message: "Result deleted"
    })
})

export const getMyChildResults = asyncWrapper(async (req, res, next) => {
  const parent = req.parent;

  if (!parent.student) {
    return next(new ApiError("No student linked to this parent", 400));
  }

  const { term, session } = req.query;

  const filter = {
    student: parent.student
  };

  if (term) filter.term = term;
  if (session) filter.session = session;

  const results = await Result.find(filter)
    .populate("subject", "name")
    .populate("student", "firstName lastName admissionNumber");

  const formattedResults = results.map(r => ({
    subject: r.subject.name,
    testScore: r.testScore,
    examScore: r.examScore,
    totalScore: r.testScore + r.examScore,
    term: r.term,
    session: r.session
  }));

  res.status(200).json({
    success: true,
    count: formattedResults.length,
    data: formattedResults
  });
});




// // ✅ Parent: Get ALL results for their child
// export const getMyChildResults = asyncWrapper(async (req, res, next) => {
//   const parent = req.parent; // from authParent middleware

//   if (!parent.student) {
//     return next(new ApiError("No student linked to this parent", 400));
//   }

//   const results = await Result.find({ student: parent.student })
//     .populate("subject", "name")
//     .populate("student", "firstName lastName admissionNumber");

//   res.status(200).json({
//     success: true,
//     count: results.length,
//     results
//   });
// });
