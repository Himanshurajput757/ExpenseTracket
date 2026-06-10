const  User  = require('../models/user.model.js');

class UserRepository {

    async register(data){
        try {
            const user = await User.create(data);
            return user;
        } catch (error) {
            console.log("Something went wrong on User Repository layer");
            throw(error);
            
        }
    }

    async destroy(userId){
        try {
            await User.deleteOne({
                _id: userId
            });

            return true;
        } catch (error) {
            console.log("Something went wrong on repository layer");
            throw error;
            
            
        }
    }

    async getById(userId){
        try {
            const user = await User.findById(userId);
            return user;
        } catch (error) {
            console.log("Something went wrong on repository layer");
            throw error;
            
        }
    }

    async getByEmail(userEmail){
        try {
            const user = await User.findOne({email: userEmail});
            return user;
        } catch (error) {
            console.log("Something went wrong on repository layer");
            throw error;
            
        }
    }

    

}

module.exports = {UserRepository} ;