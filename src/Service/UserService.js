const { error } = require("node:console");
const UserRepository = require("../Repository/UserRepository");
const userrepository = new UserRepository();
const MessageConstant = require("../constant/MessageConstant");
const bcrypt = require("bcrypt");

class UserService {

    async addUser(userData) {
        try {
            const { name, email, password, phone } = userData || {};

            if (!name || !email || !password || !phone) {
                // return ({ success: false, message: "All Feids Are Required" });
                throw new Error(MessageConstant.ALL_FIELDS_ARE_REQUIRED);
            }
            const hashPassword = await bcrypt.hash(password, 10)

            const user = await userrepository.addUser({ ...userData, password: hashPassword });

            if (!user) {
                // return ({ success: false, message: "User is not registered." });
                throw new Error(MessageConstant.USER_IS_NOT_CREATEED);
            }

            return ({ success: true, message: MessageConstant.USER_CREATED, data: user });

        }
        catch (error) {
            // return ({ success: false, message: error });
            throw new Error(error);
        }
    }
    async getAllUser() {
        const users = await userrepository.getAllUser();

        return { success: true, data: users };
    }

    async getUserById(id) {
        try {
            const user = await userrepository.getUserById(id);
            if (!user) {
                // return ({ success: false, message: "User is not found." });
                throw new Error(MessageConstant.USER_NOT_FOUND);
            }
            return ({ success: true, message:MessageConstant.USER_IS_FOUND, data: user });

        } catch (error) {
            // return ({ success: false, message: error.message })
            throw new Error(error);
        }
    }
    async updateUserById(id, data) {
        try {

            if (data.password) {
                data.password = await bcrypt.hash(data.password, 10);
            }
            const user = await userrepository.updateUserById(id, data);
            if (!user) {
                // return ({ success: false, message: "User is updated." });
                throw new Error(MessageConstant.USER_IS_NOT_UPDATED);
            }
            return ({ success: true, message: MessageConstant.USER_IS_UPDATED, data: user });
        }
        catch (error) {
            throw new Error(error);
        }
    }
    // async deleteUserById(userId)
    // {
    //     try{
    //         const user = await userrepository.deleteUserById(userId);
    //          if(!user)
    //         {
    //              return ({ success: false, message: "User is deleted." });
    //         }
    //          return ({ success: true, message: "User is not deleted.", data:user });

    //     }catch(error)
    //     {
    //        return ({success : false , message : error.message}) 
    //     }
    // }/
    async deleteUserById(id) {
        try {
            const user = await userrepository.deleteUserById(id);

            if (!user) {
                // return { success: false, message: "User not found" };
                throw new Error(MessageConstant.USER_NOT_FOUND);
            }

            return {
                success: true, message: MessageConstant.USER_IS_DELETED, data: user
            };

        } catch (error) {
            // return { success: false, message: error.message };
            throw new Error(error);
        }
    }

    async login(userData)
    {
        try{

        
        const {email , password }= userData || {} ;
        const user = await userrepository.getUserByEmail(email);

        if(!user)
        {
            //  return { success: false, message: "user not found" };
            throw new Error(MessageConstant.USER_NOT_FOUND);
        }

        const isValidPassword = await bcrypt.compare(password , user.password);

        if(!isValidPassword)
        {
            // return { success: false, message: "user not found" };
            throw new Error(MessageConstant.INVALID_EMAIL_AND_PASSWORD);
        }
         return {
                success: true, message: MessageConstant.LOGIN_SUCCESSFULL, data: user
            };
        }
        catch(error)
        {
            throw new Error(error);
        }

    }
    async getUserByFilter(filter , page , sort)
    {
        try{
            const users = await userrepository.getUserByFilter(filter , page , sort);
            console.log(users);
            
            if(!users)
            {
                 throw new Error(MessageConstant.USER_NOT_FOUND);
            }
             return {
                success: true, message: MessageConstant.OK, data: users
                
            };

        }catch(error)
        {
            throw new Error(error);
        }
    }
}

module.exports = UserService;