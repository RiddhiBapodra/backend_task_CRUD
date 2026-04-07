const db = require("../Config/dbConfig");
const User = require("./User");

db.sync({alter : true})
.then(() => {
    console.log("Database is connected successfully.");
})
.catch((error) => {
    console.error("unable to connect to the database");
});


module.exports = {
    db,
    User ,
}