const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

userSchema.pre('save', async function() {
    //only hash password if it has been modified (or is new)
    if(!this.isModified('password')) return;

     try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        
     } catch (error) {
        throw error;
     }
})

module.exports =  mongoose.model("User", userSchema);