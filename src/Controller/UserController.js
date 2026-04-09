const MessageConstant = require("../constant/MessageConstant");
const UserService = require("../Service/UserService");
const userservice = new UserService();
const ResponseUtils = require("../utils/ResponseUtils");

class UserController {

    async addUser(req, res , next) {
        try {
            const response = await userservice.addUser(req.body);
            console.log(response);
            if (!response) {
                //  res.status(400).json({ message: MessageConstant.INVALID_REQUEST });
                 ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
            //  res.status(201).json({ message: response.message, data: response.data });
             ResponseUtils.created(res,response?.data,MessageConstant.USER_CREATED);
        } catch (error) {
            // console.log("error : ", error);
            next(error);
        }

    }
    async getAllUser(req, res , next) {
        try {
            const response = await userservice.getAllUser();
            console.log(response);

            if (!response) {
                //  res.status(400).json({ message: MessageConstant.INVALID_REQUEST});
                  ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
            //  res.status(201).json({ message: response.message, data: response.data });
             ResponseUtils.getOkResponse(res , response?.data , MessageConstant.OK);
        }
        catch (error) {
            // console.log("error : ", error);
            next(error);
        }
    }
    async getUserById(req, res , next) {
        try {
            const response = await userservice.getUserById(req.params.id);
            console.log(response);
            if (!response) {
                //  res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND});
                  ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
             ResponseUtils.getOkResponse(res , response?.data , MessageConstant.OK);
        }
        catch (error) {
            // console.log("error : ", error);
            next(error);
        }
    }
    async updateUserById(req ,res , next)
    {
        try{
            const response = await userservice.updateUserById(req.params.id,req.body);
             console.log(response);
            if (!response) {
                //  res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND});

                  ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
            //  res.status(200).json({ message: response.message, data: response.data });

             ResponseUtils.updated(res,response?.data,MessageConstant.USER_IS_UPDATED);
        }
        catch(error)
        {
            // console.log("error : ",error)
            next(error);
        }
    }
    async deleteUserById(req,res , next)
    {
        try{
            const response = await userservice.deleteUserById(req.params.id);

            if (!response) {
                //  res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND
                //  });

                  ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
            //  res.status(200).json({ message: response.message, data: response.data });

             ResponseUtils.deleted(res,response?.data , MessageConstant.USER_IS_DELETED);

        }catch(error)
        {
            // console.log("error : ",error)
            next(error);
        }
    }
    async login(req,res,next)
    {
         try{
            const response = await userservice.login(req.body);

            if (!response) {
                //  res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND
                //  });
                  ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
              ResponseUtils.getOkResponse(res , response?.data , MessageConstant.OK);
        }catch(error)
        {
            // console.log("error : ",error)

            next(error);
        }
    }

    async getUserByFilter(req , res , next )
    {
        try{
            const {filter = {} , sort = {} , page = {}} = req.body;

            console.log("BODY:", req.body);
            console.log("FILTER:", filter);
            const response = await userservice.getUserByFilter(filter , page , sort);

            if(!response)
            {
                 ResponseUtils.badRequest(res,MessageConstant.INVALID_REQUEST);
            }
            ResponseUtils.getOkResponse(res , response?.data , MessageConstant.OK);
        }catch(error)
        {
            next(error);
        }
    }
}

module.exports = UserController;