const mongoose = require("mongoose") ;
const Chat = require("./models/chat.js") ;

main()
.then(()=>{
    console.log("Connection Sccessful")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chitchat');
}


let chats = [
    {
        from: "Neha",
        to: "Raman",
        msg : "Send me the answer sheets.",
        created_at: new Date()
    },
    {
        from: "Raman",
        to: "Neha",
        msg : "Sure, I will send them by evening.",
        created_at: new Date()
    },
    {
        from: "Aman",
        to: "Rahul",
        msg : "Are you coming to college tomorrow?",
        created_at: new Date()
    },
    {
        from: "Rahul",
        to: "Aman",
        msg : "Yes, I will be there by 9 AM.",
        created_at: new Date()
    },
    {
        from: "Priya",
        to: "Sneha",
        msg : "Have you completed the DBMS assignment?",
        created_at: new Date()
    },
    {
        from: "Sneha",
        to: "Priya",
        msg : "Almost done, just need to solve two questions.",
        created_at: new Date()
    },
    {
        from: "Karan",
        to: "Arjun",
        msg : "Let's meet in the library at 5 PM.",
        created_at: new Date()
    },
    {
        from: "Arjun",
        to: "Karan",
        msg : "Okay, see you there!",
        created_at: new Date()
    },
    {
        from: "Riya",
        to: "Simran",
        msg : "Please share today's lecture notes.",
        created_at: new Date()
    },
    {
        from: "Simran",
        to: "Riya",
        msg : "I will share them in a few minutes.",
        created_at: new Date()
    },
    {
        from: "Vikash",
        to: "Mohit",
        msg : "Did you register for the hackathon?",
        created_at: new Date()
    },
    {
        from: "Mohit",
        to: "Vikash",
        msg : "Yes, our team registration is complete.",
        created_at: new Date()
    },
    {
        from: "Anjali",
        to: "Pooja",
        msg : "What is the deadline for the project submission?",
        created_at: new Date()
    },
    {
        from: "Pooja",
        to: "Anjali",
        msg : "The deadline is next Monday.",
        created_at: new Date()
    },
    {
        from: "Dev",
        to: "Rohan",
        msg : "Let's practice DSA questions together tonight.",
        created_at: new Date()
    }
];

Chat.insertMany(chats) ;

