const express = require('express');

const userController = require('../../controller/user.controller.js');
const AuthRequestValidatorMiddleware = require('../../middleware/auth-request-validators.js');

const expenseController = require('../../controller/expense.controller.js');

const router = express.Router();

router.post('/signup', AuthRequestValidatorMiddleware.validateUserAuth, userController.register);
router.post('/signin', AuthRequestValidatorMiddleware.validateUserAuth, userController.login);
router.get('/logout', userController.logout);

router.post('/add',  expenseController.addExpense);

router.get('/isAuthenticated', userController.isAuthenticated);
router.get('/get', expenseController.getExpense);
router.put('/:id/done',  expenseController.markAsDoneOrUndone);
router.put('/update/:id', expenseController.updateExpense);
router.delete('/remove/:id',expenseController.removeExpense)


module.exports = router;