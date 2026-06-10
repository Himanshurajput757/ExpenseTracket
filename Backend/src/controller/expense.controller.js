const ExpenseService = require('../service/expense.service.js');
const UserService = require('../service/user.service.js');

const expenseService = new ExpenseService();

const userService = new UserService();

const addExpense = async (req,res) =>{
    try {

        const token = req.headers['x-access-token'];

        // 2. STOPS the code execution if the token didn't arrive from frontend
        if (!token || token === "null" || token === "undefined") {
            return res.status(401).json({
                success: false,
                data: {},
                message: "Authentication token is missing. Please log in again.",
                err: { message: "Token not provided in x-access-token header" }
            });
        }

        const userId = await userService.isAuthenticated(token);

        const { description, amount, category, done } = req.body;

    const expense = await expenseService.addExpense(description, amount, category, done,userId);
 
    return res.status(200).json({
        data: expense,
        success: true,
        message: "Expense Create successfully",
        err: {}
    })
    } catch (error) {
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Some thing went wrong on Expense Controller',
            err: error.message || error
        })
    }
}

const getExpense = async (req, res) =>{
    try {
         const token = req.headers["x-access-token"];

        if(!token){
            return res.status(401).json({
                success: false,
                message: 'token is missing'
            });
        }

        const userId = await userService.isAuthenticated(token);
        //const userId = req.id;
        let category = req.query.category || "";
        const done = req.query.done || "";
        
        const response = await expenseService.getExpense(userId, category, done);
        

        if(!response || response.length == 0) {
            return res.status(404).json({
                data: [],
                message: "Expense Detail not found this category",
                success: false,
                err: {}
            })
        }

        return res.status(200).json({
            data: response,
            message: "Expense Details is Found",
            success: true,
            err: {}
        })

    } catch (error) {
        console.log("Something went wrong on Fetch Expense Details",error);
        return res.status(500).json({
            success: false,
            message: "Error fetching expenses",
            err: error.message || error
        });
    }
}

const markAsDoneOrUndone = async (req,res) => {
    try {
        const expenseId = req.params.id;
        const {done} = req.body;

        const expense = await expenseService.markAsDoneOrUndone(expenseId, done);

        if(!expense){
            return res.status(404).json({
                message: "Expense not found",
                success: false
            })
        }

        return res.status(200).json({
            message: `Expense mark as ${expense.done ? 'done' : 'undone'} `,
            success: true
        })

    } catch (error) {
       console.log("Something went wrong on Update Done or Undone",error);
       return res.status(500).json({
            success: false,
            message: "Error updating expense status",
            err: error.message || error
        });
        
    }
}

const removeExpense = async(req,res) =>{
    try {
        const expenseId = req.params.id;
        const response = await expenseService.removeExpense(expenseId);

        return res.status(200).json({
            data:response,
            success: true,
            message:"Delete Expense is Successfully",
            err: {}
        })

    } catch (error) {
        console.log("Something went wrong on Delete Expense",error);
       return res.status(500).json({
            success: false,
            message: "Error deleting expense",
            err: error.message || error
        });
      
    }
}

const updateExpense = async (req,res) =>{
    try {
        const expenseId = req.params.id;
        const {description, amount, category} = req.body;

        const updateData = { description, amount, category };

        const response = await expenseService.updateExpense(expenseId, updateData);

        return res.status(200).json({
            success: true,
            data: response,
            message: "Expense Updated",
            err: {}
        })

    } catch (error) {
         console.log("Something went wrong on Update Expense in Controller",error);
       return res.status(500).json({
            success: false,
            message: "Error updating expense",
            err: error.message || error
        });
      
    }
}

module.exports = { addExpense, getExpense, markAsDoneOrUndone, removeExpense, updateExpense };