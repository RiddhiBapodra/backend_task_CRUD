const { Op } = require("sequelize");
const sequelize = require("sequelize");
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
            {
                where: { id },
                returning: true
            }   // options
        );
    }

    async getUserByEmail(email) {
        return await User.findOne(
            {
                where: { email, softDelete: false }
            }
        );
    }

    whereClause(data) {
        const { email, id, role, isActive, month , year , startDate , endDate , softDelete = false, search} = data || {};
        const where = {};

        if (email)
            where.email = email
        if (id) {
            if (Array.isArray(id)) {
                where.id = { [Op.in]: id };
            } else {
                where.id = id;
            }
        }
        if (role)
            where.role = role;
        if (isActive !== undefined && isActive !== null) {
            where.isActive = isActive;
        }
        if(month && year)
            where[Op.and] = [
                 sequelize.where(sequelize.fn('EXTRACT', sequelize.literal('MONTH FROM "createdAt"')), month),
                 sequelize.where(sequelize.fn('EXTRACT', sequelize.literal('YEAR FROM "createdAt"')), year)
            ];

        if(startDate && endDate)
            where.createdAt = {

                [Op.between] : [new Date(startDate) , new Date(endDate)]
        }
            
        where.softDelete =
            softDelete === undefined || softDelete === null ? false : softDelete;

        if(search)
        {
            where[Op.or] = [
                {name : {[Op.iLike] : `%${search}%`}},
                {email : {[Op.iLike] : `%${search}%`}}
            ];
        }

        return where;

    }

   
    // // async getUserByFilter(filter , page , sort)
    // {
    //     const {sortBy = "createdAt" , orderBy = "DESC"} = sort || {};
    //     const whereOptions = this.whereClause(filter);
    //     const {pageNumber = 1 , pageLimit = 5} = page || {};

    //     return await User.findAndCountAll({
    //         where : whereOptions,
    //         order : [[sortBy , orderBy]],
    //         offset : (pageNumber-1)*pageLimit,
    //         limit : pageLimit
    //     })



    // }

    async getUserByFilter(filter, page, sort) {
        const { sortBy = "createdAt", orderBy = "DESC" } = sort || {};
        const whereOptions = this.whereClause(filter);
        const { pageNumber = 0, pageLimit = 5 } = page || {};
        console.log("where options",whereOptions);


        const result = User.findAndCountAll({
            where: whereOptions,
            order: [[sortBy, orderBy]],
            offset: pageNumber * pageLimit,
            limit: pageLimit,
            logging: console.log

        });

        const totalPages = Math.ceil((await result).count / pageLimit);

        return {
            count : (await result).count,
            rows: (await result).rows,
            totalPages
        }


    }
}

module.exports = UserRepository;