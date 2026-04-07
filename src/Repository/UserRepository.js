const User = require("../Model/User");

class UserRepository {
    async addUser(userData) {
        console.log(userData);
        userData.role = "user";
        return await User.create(userData);
    }
    async getAllUser() {
        return await User.findAll({ where: { softDelete: false } });
    }
    async getUserById(id) {

        return await User.findOne({ where: { id } });
    }
    async updateUserById(id, data) {
        return await User.update(data, { where: { id }, returning: true });
    }
    async deleteUserById(id) {
     return await User.update(
            { softDelete: true },   // values
            { where: { id },
            returning:true}   // options
        );
    }

    async getUserByEmail(email)
    {
        return await User.findOne(
            {
                where : {email , softDelete : false}
            }
        );
    }
}

module.exports = UserRepository;