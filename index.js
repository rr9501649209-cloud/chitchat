const express = require("express") ;
const app = express() ;
const mongoose = require("mongoose") ;
const path = require("path") ;
const Chat = require("./models/chat.js") ;
const methodOverride = require("method-override") ;

app.set("views" , path.join(__dirname , "views")) ;
app.set("view engine" , "ejs") ;

app.use(express.static(path.join(__dirname , "public"))) ;
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

main()
.then(()=>{
    console.log("Connection Sccessful")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chitchat');
}

// let chat1 = new Chat({
//     from : "neha" ,
//     to : "Raman" ,
//     message : "Send me the answer sheets " ,
//     created_at : new Date()
// });

// chat1.save().then((res)=>{
//     console.log(res) ;
// })

app.get("/" , (req,res)=>{
    res.send("Welcome to homepage") ;
});

app.get("/user" , async (req,res)=>{
    let chats = await Chat.find() ;
    res.render("home.ejs" , {chats}) ;
});

app.get("/user/new" , (req,res)=>{
    res.render("new.ejs") ;
});

app.post("/user" , async (req,res)=>{
    try{
    let {from , to , msg } = req.body ;
    let chat = await Chat.insertOne({
        from : from ,
        to : to ,
        msg : msg 
    });

    console.log(chat);
    res.redirect("/user") ;
}
catch(err){
    console.log("Error" , err) ;
    res.status(500).send("Something went wrong") ;
}
});


app.get("/user/:id/edit" , async (req,res)=>{
         
    try{
      let {id} = req.params ;

      let result = await Chat.findById(id) ;

      if(!result){
        return res.status(404).send("Chat not found") ;
      }

      console.log(result) ;

      res.render("edit.ejs",{result}) ;

    }catch(err){
        console.log("Error: ",err) ;
        res.status(500).send("Something went wrong") ;
    }
});

app.patch("/user/:id" , async (req,res)=>{
  try{

    let {id} = req.params ;


    const { msg }  = req.body ;

    
    const result = await Chat.findByIdAndUpdate(id , {msg : msg} , {
        runValidators : true ,
        new: true
    });

    if(!result){
        return res.status(404).send("The message not found") ;
    }
    
    console.log(result) ;

    res.redirect("/user");

  }catch(err){
    console.log("Error- " , err) ;
    res.status(500).send("Message not found") ;
  }
});

app.delete("/user/:id" , async (req,res)=>{

    try{

    let {id } = req.params ;

    let result = await Chat.findByIdAndDelete(id) ;

    if(!result){
       return  res.status(401).send("Data not found") ;  
    }

    console.log(result) ;

    res.redirect("/user") ;

    }
    catch(err){
        console.log("Error: " , err) ;
        res.status(500).send("Something went wrong") ;
    }
});

app.listen(8080 , ()=>{
    console.log("server is listning to port 8080") ;
})