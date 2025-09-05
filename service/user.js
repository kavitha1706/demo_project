const { User } = require('../models');
const createUser = async (data) => {
    try {
        const newUser = await User.create({
            name: data?.name,
            email: data?.email,
            password: data?.password,
            isActive: data?.isActive
        });
        return newUser;
    }
    catch (e) {
        console.log('err', e);
    }
}
module.exports = {
    createUser
};