const  { UserRepository } = require('../repository/user.repository.js');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const {JWT_KEY } = require('../config/serverConfig.js')

class UserService {
    constructor(){
        this.userRepository = new UserRepository();
    }

    async registerUser(data){
        try {
            
            const user = await this.userRepository.register(data);
            return user;
        } catch (error) {
         console.log("Something went wrong in the user service layer");
         throw {error}
            
        }
    }

    async signIn(email, plainPassword){
        try {
            // step 1 -> fetch the user using the email
            const user = await this.userRepository.getByEmail(email);
            
            // step 2 -> compare incoming plain password with stores encrypted password
            const passwordMatch = this.checkPassword(plainPassword,user.password);
            
            if(!passwordMatch){
                console.log("Password doesn't match");
                throw {error: 'Incorrect password'}
            }

            // step 3 -> if password match then create a token and send it to the user
            const newJWT = this.createToken({email: user.email, id: user._id.toString()});
            
            return newJWT;



        } catch (error) {
            console.log("Something went wrong in the sign in process");
            throw error;
            
        }
    }

   
    async isAuthenticated(token){
        try {
            const response = this.verifyToken(token);
            if(!response){
                throw {error: 'Invalid Token'}
            }
            const user = await this.userRepository.getById(response.id);
            if(!user){
                throw {error:'No user with the corresponding token exists'}
            }

            return user._id;
            

        } catch (error) {
            console.log("Something went wrong in the Authentication in process");
            console.error(error);
            throw error;
            
        }
    }

    createToken(user){
        try {
            const result =  jwt.sign(user,JWT_KEY, {expiresIn: '2D'})
            return result
        } catch (error) {
            console.log("Something went wrong on token creation");
            throw(error);
            
        }
    }

    verifyToken(token){
        try {
            const response = jwt.verify(token,JWT_KEY);
            return response;
        } catch (error) {
            console.log("Something went wrong on token Validations", error);
            throw(error);
            
        }
    }

    checkPassword(userInputPlainPassword, encryptedPassword) {
        try {
            return bcrypt.compareSync(userInputPlainPassword,encryptedPassword);
            
        } catch (error) {
            console.log("something went wrong on password comparison");
            throw(error)
            
        }
    }

    
}

module.exports = UserService;