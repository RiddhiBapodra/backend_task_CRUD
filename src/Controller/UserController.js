const MessageConstant = require("../constant/MessageConstant");
const UserService = require("../Service/UserService");
const userservice = new UserService();

class UserController {

    async addUser(req, res , next) {
        try {
            const response = await userservice.addUser(req.body);
            console.log(response);
            if (!response) {
                return res.status(400).json({ message: MessageConstant.INVALID_REQUEST });
            }
            return res.status(201).json({ message: response.message, data: response.data });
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
                return res.status(400).json({ message: MessageConstant.INVALID_REQUEST});
            }
            return res.status(201).json({ message: response.message, data: response.data });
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
                return res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND
                 });
            }
            return res.status(200).json({ message: response.message, data: response.data });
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
                return res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND
                 });
            }
            return res.status(200).json({ message: response.message, data: response.data });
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
                return res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND
                 });
            }
            return res.status(200).json({ message: response.message, data: response.data });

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
                return res.status(400).json({ message: response?.message || MessageConstant.USER_NOT_FOUND
                 });
            }
            return res.status(200).json({ message: response.message, data: response.data });

        }catch(error)
        {
            // console.log("error : ",error)

            next(error);
        }
    }
}

module.exports = UserController;