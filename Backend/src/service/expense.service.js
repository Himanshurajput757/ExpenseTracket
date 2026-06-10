const { ExpenseRepository  } = require('../repository/expense.repository.js')

class ExpenseService {
    constructor(){
      this.expenseRepository = new ExpenseRepository();
    }

    async addExpense(description, amount, category, done,userId){
        try {
            if(!description || !amount || !category  ){
                console.log("All fields Required");
                
            }
            const expense = await this.expenseRepository.addExpense(description, amount, category, done,userId)
            
        } catch (error) {
            console.log("something went wrong on Expense Service");
            throw(error)
            
        }
    }

    async getExpense(userId, category, done) {
        try {
            const query = {
                userId // filter by UserId
            }

           // 🧠 CRITICAL FIX: Safe string handling & filter avoidance for empty strings or "all"
            if (category && typeof category === 'string' && category.trim() !== "" && category.toLowerCase() !== "all") {
                query.category = { $regex: category.trim(), $options: 'i' };
            }
            
            // 🧠 CRITICAL FIX: Prevent toLowerCase runtime crashes on undefined/empty inputs
            if (done && typeof done === 'string') {
                const standardizedDone = done.toLowerCase().trim();
                if (standardizedDone === "done" || standardizedDone === "true") {
                    query.done = true;
                } else if (standardizedDone === "undone" || standardizedDone === "false") {
                    query.done = false;
                }
            }
            const expense = await this.expenseRepository.getAllExpense(query);
            return expense;

        } catch (error) {
            console.log("Something went wrong on getting Expense ");
            throw(error);

            
        }
    }

    async markAsDoneOrUndone (expenseId, done) {
        try {
            const expense = await this.expenseRepository.markAsDoneOrUndone(expenseId, done);
            return expense;
        } catch (error) {
            console.log("Something went wrong on getting Expense");
            throw(error);
            
        }
    }

    async removeExpense (expenseId){
        try {
            const response = await this.expenseRepository.removeExpense(expenseId);
            return response;
        } catch (error) {
            console.log("Something went wrong on Expense Service");
            throw(error);
        }
    }

    async updateExpense (expenseId, updateData){
        try {
            const response = await this.expenseRepository.updateExpense(expenseId,updateData);
            return response;

        } catch (error) {
            console.log("Something went wrong on Expense Service");
            throw(error);
        }
    }

}

module.exports =  ExpenseService ;