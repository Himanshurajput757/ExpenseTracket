const UserService  = require('../service/user.service.js');

const userService = new UserService();

const register = async (req,res) => {
    try {
       
    const response = await userService.registerUser({
        fullname : req.body.fullname,
        email: req.body.email,
        password: req.body.password
    });

    return res.status(201).json({
       data:response,
       success: true,
       message: "User register Successfully",
       err: {}
    })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to register user',
            err: error
        })
        
    }
}

const isAuthenticated = async (req,res) => {
    try {
        const token =  req.headers['x-access-token'];
        const response = await userService.isAuthenticated(token);

        
        return res.status(200).json({
            data: response,
            success: true,
            err: {},
            message: 'user is authenticated and token'

        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Authentication Problem',
            err: error
        })
        
    }
    

}

const login = async (req,res) => {
    try {
          const response  = await userService.signIn(req.body.email, req.body.password);
          
          return res.status(201).json({
            success: true,
            data:response,
            message: "User Login Successfully",
            err: {}
          })
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to Login user Email or Password incorrect',
            err: error
        })
    }
}

const logout = async (req, res) =>{
    try {
        return res.status(200).json({
            data:{},
            success:true,
            message:"Logout User Successfully",
            err:{}
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to logout user',
            err: error
        });
    }
}
module.exports = { register, login, isAuthenticated, logout };