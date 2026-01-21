const { default: mongoose } = require("mongoose");

mongoose.connect(`mongodb://localhost:27017/penguin`).then(
    console.log("DB connected successfully")
)

const userSchema=mongoose.Schema({
    name:String,
    email:String,
    password:String,
    age:Number
})

module.exports=mongoose.model('users',userSchema);