const mongoose = require("mongoose") ;

const chatSchema =  new mongoose.Schema({
    from :{
        type : String  ,
        required : true 
    },
    to : {
        type : String ,
        required : true 
    },
    msg : {
        type : String ,
        maxLength : 50 
    },
    created_at :{
        type : Date ,
        default : Date.now 
    },
});

// "Chat" is the model name (a variable) used to access and export the model in our application.
// "chats" is the collection name under which MongoDB automatically stores the documents (Mongoose pluralizes the model name).

const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat ;
