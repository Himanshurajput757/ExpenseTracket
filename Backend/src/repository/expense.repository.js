const { response } = require('express');
const Expense = require('../models/expense.model.js');

class ExpenseRepository {

    async addExpense (description, amount, category, done,userId){
        try {
            const result = await Expense.create({description, amount, category, done,userId});
            return result;
        } catch (error) {
            console.log("Something went wrong on Add Expense");
            throw(error)
        }
    }

    async getAllExpense (query){
        try {
            const getResponse = await Expense.find(query);
            
            return getResponse;
        } catch (error) {
            console.log("Something went wrong on get Expense Details");
            throw(error);
        }
    }

    async markAsDoneOrUndone (expenseId, done) {
        try {
            const updatedExpense = await Expense.findByIdAndUpdate(expenseId, {done}, {returnDocument: 'after'});
            return updatedExpense;

        } catch (error) {
           console.log("Sonething went wrong on get Expense Details");
           throw(error);
            
        }
    }

    async removeExpense (expenseId) {
        try {
            await Expense.findByIdAndDelete(expenseId);
            return true; 
        } catch (error) {
            console.log("Something went wrong on Delete Expense in Repository");
            throw(error);
        }
    }

    async updateExpense(expenseId,updateData){
        try {
             const response = await Expense.findByIdAndUpdate(expenseId, updateData, { returnDocument: 'after' });
            return response;
        } catch (error) {
             console.log("Something went wrong on Update Expense in Repository");
            throw(error);
        }
    }

}

module.exports = { ExpenseRepository }