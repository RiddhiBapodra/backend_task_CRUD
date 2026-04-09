const MessageConstant = require("../constant/MessageConstant");
const ResponseUtils = require("../utils/ResponseUtils");


const errorHandler = (err , req , res , next) => {

    const statusCode = err.statusCode || 500;
    const message = err.message || MessageConstant.INTERNAL_SERVER_ERROR;


    return ResponseUtils.send(

        res,
        MessageConstant.ERROR,
        statusCode,
        null,
        message
    );
   
};

module.exports = errorHandler;