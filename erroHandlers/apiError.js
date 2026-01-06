class ApiError extends Error{
    constructor(messaage, statusCode){
        super(message)
        this.statusCode  = statusCode
    }
}

export default ApiError