const { DataTypes } = require("sequelize");
const {Gender , GenderType} = require("../enum/GenderEnum");
const db = require("../Config/dbConfig");

const User = db.define("User" , {
    id : {
        type : DataTypes.INTEGER,
         primaryKey : true,
        autoIncrement : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false,
    },
    email : {
        type : DataTypes.STRING,
        allowNull : false ,
        unique : true
    },
    phone : {
        type : DataTypes.STRING,
        allowNull : false
    },
    password : {
        type : DataTypes.STRING,
        allowNull:false
    },
    role : {
        type : DataTypes.STRING,
        allowNull : false
    },
    gender : {
        type : DataTypes.ENUM(...GenderType),
        defaultValue : Gender.FEMALE,
        validate: {
        isIn: {
            args: [GenderType],
            msg: "Gender must be MALE, FEMALE or OTHER"
        }
    }
    },
    dateOfBirth : {
        type:DataTypes.DATE,
        allowNull : true
    },
    address : {
        type : DataTypes.STRING,
        allowNull : true
    },
    softDelete : {
        type : DataTypes.BOOLEAN,
        defaultValue : false
    }
},
{
    tableName : "users"
}
);

module.exports = User;