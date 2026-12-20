const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            minLength: 4,
            maxLength: 50
        },
        lastName: {
            type: String
        },
        emailId: {
            type: String,
            lowercase: true,
            required: true,
            unique: true,
            trim: true,
            validate(value){
                if(!validator.isEmail(value)){
                    throw new Error("invalid email address")
                }
            }
        },
        password: {
            type: String,
            required: true,
            validate(value) {
                if (!validator.isStrongPassword(value)) {
                    throw new Error("Enter a strong password " + value)
                }
            }
        },
        age: {
            type: Number,
            min: 18
        },
        gender: {
            type: String,
            enum: {
                values: ["male", "female", "others"],
                message: `{VALUE} is not a valid gender type`
            },
            // validate(value) {
            //     if (!["male", "female", "others"].includes(value)) {
            //         throw new Error("Gender data is not validdd")
            //     }
            // }
        },
        photoUrl: {
            type: String,
            default: "https://kristalle.com/wp-content/uploads/2020/07/dummy-profile-pic-1.jpg",
            validate(value){
                if(!validator.isURL(value)){
                    throw new Error("invalid url"+ value)
                }
            }
        },
        about: {
            type: String,
            default: "This is a default about of the user"
        },
        skills: {
            type: [String]
        }
    },
    {
        timestamps: true
    }
)

userSchema.methods.getJWT = async function(){
    //never use arrow function here

    const user = this; //here this refers to user
    const token = await jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {expiresIn: "7d"});

    return token;
}

userSchema.methods.validatePassword = async function(passwordInputByUser){
    const user = this;
    const passwordHash = user.password;
    const isPasswordValid = await bcrypt.compare(passwordInputByUser, passwordHash);
    
    return isPasswordValid;
}

module.exports = mongoose.model("User", userSchema);

//OR we can export like following way
//const User = mongoose.model("User", userSchema);
//module.exports = User;