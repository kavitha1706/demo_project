const UserService = require('../service/user');

const createUser = async (req, res) => {
    try {
        const newUser = await UserService.createUser(req.body);
        console.log('newUser :', newUser);

        res.status(200).json({
            message: "create a user successfully",
            result: newUser
        });

    }
    catch (e) {
        console.log('err in controller', e);
    }
}


module.exports = {
    createUser
}